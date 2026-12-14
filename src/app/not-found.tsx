import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section" aria-labelledby="not-found-heading">
      <div className="container">
        <div className="page-hero page-hero--marigold" style={{ textAlign: 'left' }}>
          <span className="pill-badge pill-badge--dark">404 · Page Not Found</span>
          <h1 id="not-found-heading" className="page-hero-title">
            That blueprint isn&apos;t on the workbench.
          </h1>
          <p className="page-hero-lead">
            The page you&apos;re looking for may have moved or doesn&apos;t exist yet. Explore our
            final-year software projects, hands-on technical courses, or head back to the studio.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
            <Link href="/" className="btn btn-jet">
              Back to Homepage
            </Link>
            <Link href="/projects" className="btn btn-chalk">
              Explore Projects
            </Link>
            <Link href="/courses" className="btn btn-chalk">
              Browse Courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
