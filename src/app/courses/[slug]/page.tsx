import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COURSES, getCourseBySlug } from '@/data/courses';
import CourseDetailClient from '@/components/courses/CourseDetailClient';

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return COURSES.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    return {
      title: 'Course Not Found',
    };
  }

  return {
    title: course.title,
    description: `${course.headline} ${course.summary}`,
    openGraph: {
      title: `${course.title} | SYFA Studio`,
      description: course.headline,
      type: 'website',
      url: `https://syfa-studio.example/courses/${course.slug}`,
    },
  };
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const currentIndex = COURSES.findIndex((item) => item.slug === course.slug);
  const otherCourses = [1, 2, 3]
    .map((offset) => COURSES[(currentIndex + offset) % COURSES.length])
    .filter((item) => item && item.slug !== course.slug);

  const courseJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.summary,
    url: `https://syfa-studio.example/courses/${course.slug}`,
    educationalLevel: course.difficulty,
    teaches: course.skills,
    coursePrerequisites: course.prerequisites,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'SYFA Studio',
      url: 'https://syfa-studio.example',
    },
    syllabusSections: course.sprints.map((sprint) => ({
      '@type': 'Syllabus',
      name: `${sprint.number}: ${sprint.title}`,
      description: `${sprint.focus} Artifact: ${sprint.artifact}`,
    })),
  };

  return (
    <>
      <CourseDetailClient course={course} otherCourses={otherCourses} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
    </>
  );
}
