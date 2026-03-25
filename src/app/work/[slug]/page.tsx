import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';
import { WorkDetailContent } from './WorkDetailContent';

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function WorkDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === resolvedParams.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <WorkDetailContent 
      project={project} 
      nextProject={nextProject} 
    />
  );
}
