import type { Metadata } from 'next';
import { HomeClient } from '@/components/home/HomeClient';

export const metadata: Metadata = {
  title: 'SYFA — Final-Year CS/IT Projects, Practical Courses & Student Internships',
  description:
    'Hands-on engineering studio for CS & IT students. Build review-ready final-year projects, master practical tech stacks, and complete internships, IPT & campus workshops.',
};

export default function HomePage() {
  return <HomeClient />;
}
