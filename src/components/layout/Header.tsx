'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const DESKTOP_NAV_ITEMS = [
  { label: 'Projects', href: '/projects', matchPrefixes: ['/projects'] },
  { label: 'Courses', href: '/courses', matchPrefixes: ['/courses'] },
  { label: 'Internships', href: '/internships', matchPrefixes: ['/internships'] },
  {
    label: 'Training',
    href: '/in-plant-training',
    matchPrefixes: ['/in-plant-training', '/industrial-training'],
  },
  { label: 'Workshops', href: '/workshops', matchPrefixes: ['/workshops'] },
  { label: 'About', href: '/about', matchPrefixes: ['/about'] },
] as const;

const MOBILE_NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Courses', href: '/courses' },
  { label: 'Internships', href: '/internships' },
  { label: 'Industrial Training', href: '/industrial-training' },
  { label: 'In-Plant Training', href: '/in-plant-training' },
  { label: 'Workshops', href: '/workshops' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

function isRouteActive(pathname: string, prefixes: readonly string[]): boolean {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function Header() {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Body scroll lock, Escape-key close, and focus management
  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      document.body.classList.add('is-menu-open');
      closeBtnRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setMenuOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.classList.remove('is-menu-open');
      };
    }

    document.body.classList.remove('is-menu-open');
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
    return undefined;
  }, [menuOpen]);

  return (
    <>
      <header className="site-header" id="top">
        <div className="container header-islands">
          {/* Left Island: Bold Jet Brand Pill */}
          <Link className="island brand-island" href="/" aria-label="SYFA Studio Home">
            <span className="brand-emblem" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="9" height="9" rx="3" fill="#2451FF" />
                <circle cx="17.5" cy="6.5" r="4.5" fill="#00C882" />
                <path
                  d="M2 15.5C2 13.567 3.567 12 5.5 12H11V21H5.5C3.567 21 2 19.433 2 17.5V15.5Z"
                  fill="#FFBA08"
                />
                <rect x="13" y="13" width="9" height="9" rx="4.5" fill="#FF4D5E" />
              </svg>
            </span>
            <span className="brand-wordmark">SYFA</span>
          </Link>

          {/* Center Island: Soft Alabaster Navigation Pill */}
          <nav className="island nav-island" aria-label="Primary navigation">
            {DESKTOP_NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.matchPrefixes);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? 'nav-link is-active' : 'nav-link'}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Island: Vibrant Ultramarine CTA Pill */}
          <Link className="island cta-island" href="/contact">
            <span>Talk to a Mentor</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          {/* Mobile Menu Trigger (< 960px) */}
          <button
            ref={triggerRef}
            type="button"
            className="island menu-island"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <span>Menu</span>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M3 6H15M3 12H15"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Pop-Modernist Navigation Drawer */}
      <div
        className={menuOpen ? 'mobile-drawer is-open' : 'mobile-drawer'}
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-top">
          <Link
            href="/"
            className="brand-wordmark"
            style={{ fontSize: '1.5rem', textDecoration: 'none', color: 'inherit' }}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            SYFA
          </Link>
          <button
            ref={closeBtnRef}
            type="button"
            className="mobile-close-btn"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span>Close</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
          {MOBILE_NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? 'mobile-drawer-link is-active' : 'mobile-drawer-link'}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mobile-drawer-footer">
          <Link
            className="mobile-drawer-cta"
            href="/contact"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            Talk to a Mentor
          </Link>
          <p style={{ fontSize: '0.9rem', opacity: 0.88 }}>
            Final-year software builds, practical coding tracks &amp; campus training.
          </p>
        </div>
      </div>
    </>
  );
}

export default Header;
