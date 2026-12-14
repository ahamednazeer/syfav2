import Link from 'next/link';

const EXPLORE_LINKS = [
  { label: 'Projects', href: '/projects' },
  { label: 'Courses', href: '/courses' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

const TRAINING_LINKS = [
  { label: 'Internships', href: '/internships' },
  { label: 'Industrial Training', href: '/industrial-training' },
  { label: 'In-Plant Training', href: '/in-plant-training' },
  { label: 'Campus Workshops', href: '/workshops' },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <p className="footer-tagline">
              A hands-on software project &amp; IT training collective built for curious
              students who want to ship real work and explain every line with confidence.
            </p>
            <div className="footer-desk-note">
              <strong>Provisional Studio Desk</strong>
              <span>Email: hello@syfa-studio.example</span>
              <span>Phone / WhatsApp: +91 00000 00000</span>
              <span>Hours: Mon–Sat, 9:30 AM – 6:30 PM</span>
              <span className="footer-desk-disclaimer">
                Demonstration catalog &amp; provisional contact placeholders shown pending official
                studio launch.
              </span>
            </div>
          </div>

          <div className="footer-nav-columns">
            <nav className="footer-col" aria-label="Explore SYFA">
              <h2 className="footer-col-title">Explore</h2>
              <ul className="footer-col-list">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link className="footer-link" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="footer-col" aria-label="Training programs">
              <h2 className="footer-col-title">Training</h2>
              <ul className="footer-col-list">
                {TRAINING_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link className="footer-link" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="footer-wordmark-wrap" aria-hidden="true">
          <div className="footer-giant">
            <span>SYFA</span>
            <span className="footer-giant-dot" />
          </div>
        </div>

        <div className="footer-bottom">
          <span>SYFA Engineering Studio</span>
          <span>
            Sample student builds &amp; provisional studio contact details shown for preview.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
