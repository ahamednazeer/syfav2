import type { Metadata } from 'next';
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getSiteUrl } from '@/lib/site';
import '@/styles/globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SYFA Studio — Final-Year Software Projects, Hands-On Courses & Internships',
    template: '%s | SYFA Studio',
  },
  description:
    'SYFA is a hands-on software project and IT training studio where B.E./B.Tech, MCA, BCA, and Diploma students build real final-year projects, master modern stacks, and complete practical internships.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'SYFA Studio',
    title: 'SYFA Studio — Final-Year Software Projects, Hands-On Courses & Internships',
    description:
      'Build real final-year software projects, learn practical coding stacks, and complete hands-on internships and in-plant training with mentor walkthroughs.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SYFA Studio — Final-Year Software Projects & Practical IT Training',
    description:
      'Hands-on software project mentorship, practical technical courses, internships, in-plant training, and campus workshops.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'SYFA Studio',
  url: SITE_URL,
  description:
    'Hands-on software project mentorship, practical technical courses, internships, in-plant training, and campus workshops for CS, IT, MCA, BCA, and Diploma students.',
  knowsAbout: [
    'Final-Year Software Projects',
    'Full-Stack Web Development',
    'Python & Django',
    'Java & Spring Boot',
    'Applied AI & Machine Learning',
    'Cybersecurity',
    'IoT & Cloud Engineering',
    'In-Plant Training',
    'Technical Internships',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Header />

        <main id="main-content">{children}</main>

        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
