import { CV as CVType } from '@/types/cv';
import dbConnect from '@/lib/mongodb';
import CVModel from '@/models/CV';
import FooterContent from './FooterContent';

export async function Footer({ cv: passedCv }: { cv?: CVType | null }) {
  let cv: CVType | null | undefined = passedCv;
  if (!cv) {
    try {
      await dbConnect();
      cv = (await CVModel.findOne().sort({ createdAt: -1 }).lean()) as unknown as CVType | null;
    } catch (err) {
      console.error('Footer CV fetch error:', err);
    }
  }

  return <FooterContent cvUrl={cv?.url ?? null} />;
}
