import dbConnect from '@/lib/mongodb';
import Project from '@/models/Project';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Project as ProjectType } from '@/types/project';
import ProjectGallery from '@/components/ProjectGallery';
import ProjectsHero from './ProjectsHero';

export default async function ProjectsPage() {
  await dbConnect();

  // Fetch all projects
  const projects = await Project.find({}).sort({ startDate: -1 }).lean();

  const portfolioData: ProjectType[] = projects.map(p => ({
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
    slug: p.slug
  }));

  const allTags = portfolioData.flatMap(p => p.tags);
  const uniqueTags = [...new Set(allTags)].slice(0, 5);

  return (
    <main style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh' }}>
      <Navbar />

      <ProjectsHero count={portfolioData.length} tags={uniqueTags} />

      <section className="section" style={{ paddingTop: '0' }}>
        <div className="container">
          <div style={{
            height: '1px',
            width: '100%',
            background: 'linear-gradient(90deg, var(--card-border) 0%, transparent 100%)',
            marginBottom: '60px'
          }} />
          <ProjectGallery projects={portfolioData} />
        </div>
      </section>

      <Footer />
    </main>
  );
}
