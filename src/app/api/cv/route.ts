import { PutObjectCommand } from '@aws-sdk/client-s3';
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { s3Client } from '@/lib/s3';
import dbConnect from '@/lib/mongodb';
import CV from '@/models/CV';
import { deleteS3Object } from '@/lib/s3';
import { getErrorMessage } from '@/types/cv';
import { revalidatePath } from 'next/cache';

export async function GET() {
  await dbConnect();
  try {
    const cv = await CV.findOne().sort({ createdAt: -1 }).lean();
    return NextResponse.json(cv || null);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch CV' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await dbConnect();

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validasi tipe file (hanya PDF)
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'pdf') {
      return NextResponse.json({ error: 'Only PDF files are allowed' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `cv/${Date.now()}-${Math.random().toString(36).substring(7)}.pdf`;

    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME!,
      Key: fileName,
      Body: buffer,
      ContentType: 'application/pdf',
    });

    await s3Client.send(command);

    const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${fileName}`;

    // Hapus CV lama jika ada
    const existingCV = await CV.findOne().sort({ createdAt: -1 });
    if (existingCV?.url) {
      await deleteS3Object(existingCV.url);
      await CV.deleteOne({ _id: existingCV._id });
    }

    // Simpan CV baru
    const newCV = await CV.create({
      url: publicUrl,
      fileName: file.name,
      fileSize: file.size,
    });

    // Landing page & halaman lain di-prerender saat build, jadi harus
    // di-revalidate agar tombol Preview CV langsung memakai file terbaru.
    revalidatePath('/', 'layout');

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName: file.name,
      cv: newCV,
    });
  } catch (error: unknown) {
    console.error('CV Upload Error:', error);
    return NextResponse.json({ error: 'Failed to upload CV', details: getErrorMessage(error) }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await dbConnect();

  try {
    const cv = await CV.findOne().sort({ createdAt: -1 });
    if (cv?.url) {
      await deleteS3Object(cv.url);
    }
    await CV.deleteOne({ _id: cv?._id });

    // Pastikan tombol Preview CV hilang dari landing page & halaman lain.
    revalidatePath('/', 'layout');

    return NextResponse.json({ success: true, message: 'CV deleted successfully' });
  } catch (error: unknown) {
    return NextResponse.json({ error: 'Failed to delete CV', details: getErrorMessage(error) }, { status: 500 });
  }
}
