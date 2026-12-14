import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/projects';
import { COURSES } from '@/data/courses';
import { getSiteUrl } from '@/lib/site';

const BASE_URL = getSiteUrl();

const STATIC_ROUTES = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
  { path: '/projects', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/courses', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/internships', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/industrial-training', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/in-plant-training', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/workshops', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/about', priority: 0.75, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const courseEntries: MetadataRoute.Sitemap = COURSES.map((course) => ({
    url: `${BASE_URL}/courses/${course.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticEntries, ...projectEntries, ...courseEntries];
}
