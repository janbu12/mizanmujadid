import dbConnect from '@/lib/mongodb';
import Project from '@/models/Project';
import CV from '@/models/CV';
import { Navbar } from '@/components/Navbar';
import { WorksSection } from '@/components/WorksSection';
import { Footer } from '@/components/Footer';

// Bagian teks homepage dipindah ke HomeSections (client) agar bisa switch bahasa EN/ID
import { Hero, AboutSection, ServicesSection, WhyWorkSection, CTASection } from '@/components/HomeSections';
import { PROJECT_SORT } from '@/lib/constants';
import { Project as ProjectType } from '@/types/project';
import { CV as CVType } from '@/types/cv';

// Tombol CTA "See More Work" juga ikut diterjemahkan
import SeeMoreWork from '@/components/SeeMoreWork';

export default async function Home() {
  await dbConnect();
  const projects = await Project.find({}).sort(PROJECT_SORT).limit(3).lean();
  let cv: CVType | null = null;
  try {
    cv = (await CV.findOne().sort({ createdAt: -1 }).lean()) as unknown as CVType | null;
  } catch (err) {
    console.error('Home CV fetch error:', err);
  }

  const portfolioData: ProjectType[] = projects.map(p => ({
    id: p._id.toString(),
    title: p.title,
    description: p.description,
    tags: p.tags,
    startDate: p.startDate ? p.startDate.toISOString() : undefined,
    endDate: p.endDate ? p.endDate.toISOString() : undefined,
    isOngoing: p.isOngoing,
    image: p.image,
    slug: p.slug
  }));

  return (
    <>
      <Navbar />
      <Hero cv={cv} />
      <AboutSection cv={cv} />
      <WorksSection portfolioData={portfolioData} />
      <SeeMoreWork />
      <ServicesSection />
      <WhyWorkSection />
      <CTASection cv={cv} />
      <Footer cv={cv} />
    </>
  );
}
