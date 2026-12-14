import type { Metadata } from 'next';
import { ProjectsCatalogueClient } from '@/components/projects/ProjectsCatalogueClient';

export const metadata: Metadata = {
  title: 'Final-Year CS & IT Projects',
  description:
    'Browse 10 representative final-year CS & IT project blueprints across AI & ML, Full-Stack, Python, Java, Cybersecurity, and IoT & Cloud—built for college reviews and viva defense.',
};

export default function ProjectsCataloguePage() {
  return <ProjectsCatalogueClient />;
}
