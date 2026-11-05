import { notFound } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import Project from '@/models/Project';
import { Project as ProjectType } from '@/types/project';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PROJECT_SORT } from '@/lib/constants';
import ProjectDetailBody, { ProjectDetailData } from './ProjectDetailBody';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

import { Metadata } from 'next';

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  await dbConnect();

  const project = await Project.findOne({ slug }).lean();

  if (!project) {
    return {
      title: 'Project Not Found | Mizan Mujadid',
    };
  }

  const title = `${project.title} | Curated Works - Mizan Mujadid`;
  const description = project.description.substring(0, 160);
  const ogImage = project.image;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://mizanmujadid.com/projects/${slug}`,
      siteName: 'Mizan Mujadid Portfolio',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  await dbConnect();

  // 1. Fetch current project
  let project;
  try {
    project = await Project.findOne({ slug }).lean();
  } catch {
    return notFound();
  }

  if (!project) return notFound();

  // 2. Fetch all projects for "Continue Exploring" logic
  const allProjects = await Project.find({}).sort(PROJECT_SORT).lean();

  // Find current project index
  const currentIndex = allProjects.findIndex(p => p._id.toString() === project._id.toString());

  // Calculate 4 projects to recommend (wrap around logic)
  const toProjectType = (p: typeof allProjects[number]): ProjectType => ({
    id: p._id.toString(),
    title: p.title,
    description: p.description,
    titleId: p.titleId,
    descriptionId: p.descriptionId,
    tags: p.tags,
    startDate: p.startDate ? p.startDate.toISOString() : undefined,
    endDate: p.endDate ? p.endDate.toISOString() : undefined,
    isOngoing: p.isOngoing,
    image: p.image,
    slug: p.slug,
  });

  const recommendedProjects: ProjectType[] = [];
  if (allProjects.length > 1) {
    for (let i = 1; i <= 4; i++) {
      if (recommendedProjects.length >= allProjects.length - 1) break; // Don't include current or repeat
      const nextIndex = (currentIndex + i) % allProjects.length;
      if (nextIndex !== currentIndex) {
        recommendedProjects.push(toProjectType(allProjects[nextIndex]));
      }
    }
  }

  const projectData: ProjectDetailData = {
    title: project.title,
    description: project.description,
    titleId: project.titleId,
    descriptionId: project.descriptionId,
    contentId: project.contentId,
    tags: project.tags,
    image: project.image,
    gallery: project.gallery,
    content: project.content,
    role: project.role,
    client: project.client,
    demoUrl: project.demoUrl,
    githubUrl: project.githubUrl,
    startDate: project.startDate?.toISOString(),
    endDate: project.endDate?.toISOString(),
    isOngoing: project.isOngoing,
  };

  return (
    <main className="project-page" style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh' }}>
      <Navbar />
      <ProjectDetailBody project={projectData} recommendedProjects={recommendedProjects} />
      <Footer />
    </main>
  );
}
