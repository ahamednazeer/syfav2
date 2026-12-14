import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS, getProjectBySlug } from '@/data/projects';
import { ProjectDetailClient } from '@/components/projects/ProjectDetailClient';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — ${project.shortTag} Final-Year Project`,
    description: project.hook,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const sameDomain = PROJECTS.filter(
    (item) =>
      item.slug !== project.slug &&
      (item.domain === project.domain ||
        item.categories.some((cat) => project.categories.includes(cat)))
  );

  const fallback = PROJECTS.filter(
    (item) =>
      item.slug !== project.slug &&
      !sameDomain.some((relatedItem) => relatedItem.slug === item.slug)
  );

  const related = [...sameDomain, ...fallback].slice(0, 3);

  return <ProjectDetailClient project={project} related={related} />;
}
