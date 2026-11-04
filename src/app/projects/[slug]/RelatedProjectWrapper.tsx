'use client';

import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { Project } from '@/types/project';

interface RelatedProjectWrapperProps {
  projects: Project[];
}

export default function RelatedProjectWrapper({ projects }: RelatedProjectWrapperProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="related-projects-grid" style={{ marginTop: '0' }}>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          isActive={activeId === project.id}
          onToggle={() => setActiveId(activeId === project.id ? null : (project.id ?? null))}
          showDescription={false}
          showTags={false}
        />
      ))}
    </div>
  );
}
