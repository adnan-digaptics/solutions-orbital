'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { industries, serviceCategories, services } from '@/lib/content';
import { ServiceIcon } from './icons';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Solutions Orbital home">
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          fill="#171410"
          stroke="rgba(255, 194, 71, 0.32)"
        />
        <ellipse cx="20" cy="20" rx="13" ry="6" transform="rotate(-28 20 20)" stroke="#ffc247" strokeWidth="1.5" />
        <ellipse cx="20" cy="20" rx="13" ry="6" transform="rotate(32 20 20)" stroke="#ffb400" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="4.2" fill="url(#orbitalCore)" />
        <circle cx="29.5" cy="14.5" r="1.8" fill="#FFFFFF" />
        <defs>
          <linearGradient id="orbitalCore" x1="15.8" y1="15.8" x2="24.2" y2="24.2" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffc247" />
            <stop offset="0.55" stopColor="#f26a1b" />
            <stop offset="1" stopColor="#ffb400" />
          </linearGradient>
        </defs>
      </svg>
      <span className="logo-wordmark">
        <span className="logo-title">
          solutions<span className="logo-accent">orbital</span>
        </span>
        <span className="logo-sub">SOFTWARE ENGINEERING</span>
      </span>
    </Link>
  );
}

const companyLinks = [
  { href: '/about', label: 'About Us', text: 'Who we are and what we stand for.' },
  { href: '/our-team', label: 'Our Team', text: 'The disciplines behind every project.' },
  { href: '/our-approach', label: 'Our Approach', text: 'Process, engagement models and principles.' },
  { href: '/technologies', label: 'Technologies', text: 'The stack we build and support.' },
  { href: '/case-studies', label: 'Case Studies', text: 'How we document and share results.' },
  { href: '/careers', label: 'Careers', text: 'Join the team.' },
] as const;

type MegaKey = 'services' | 'industries' | 'company';

export function Header() {
  const path = usePathname();
  const [mega, setMega] = useState<MegaKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MegaKey | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMega(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [path]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMega(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMega(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isActive = (href: string) => path === href || path.startsWith(href + '/');
  const toggle = (k: MegaKey) => setMega(mega === k ? null : k);
  const coreServices = services.filter((s) => s.category === 'Core Services');
  const specialServices = services.filter((s) => s.category === 'Specialized Services');

  return (
    <header ref={headerRef} className="header" onMouseLeave={() => setMega(null)}>
      <div className="wrap nav-wrap">
        <Logo />

        <nav className="desktop-nav" aria-label="Main navigation">
          <button
            type="button"
            className="nav-item-btn"
            aria-expanded={mega === 'services'}
            onMouseEnter={() => setMega('services')}
            onClick={() => toggle('services')}
          >
            Services <ChevronDown size={14} />
          </button>
          <button
            type="button"
            className="nav-item-btn"
            aria-expanded={mega === 'industries'}
            onMouseEnter={() => setMega('industries')}
            onClick={() => toggle('industries')}
          >
            Industries <ChevronDown size={14} />
          </button>
          <Link href="/solutions" className={`nav-link ${isActive('/solutions') ? 'active' : ''}`}>
            Solutions
          </Link>
          <Link href="/portfolio" className={`nav-link ${isActive('/portfolio') ? 'active' : ''}`}>
            Portfolio
          </Link>
          <button
            type="button"
            className="nav-item-btn"
            aria-expanded={mega === 'company'}
            onMouseEnter={() => setMega('company')}
            onClick={() => toggle('company')}
          >
            Company <ChevronDown size={14} />
          </button>
          <Link href="/blog" className={`nav-link ${isActive('/blog') ? 'active' : ''}`}>
            Blog
          </Link>
          <Link href="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>
            Contact
          </Link>
          <Link href="/get-a-consultation" className="button primary nav-cta">
            Get a Consultation <ArrowUpRight size={15} />
          </Link>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {mega === 'services' && (
          <div className="mega-menu" role="region" aria-label="Services menu">
            <div className="mega-grid-services">
              <div className="mega-wide">
                <div className="mega-col-title">{serviceCategories[0].name}</div>
                <p className="mega-col-summary">{serviceCategories[0].summary}</p>
                <div className="mega-links two-col">
                  {coreServices.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="mega-link compact">
                      <span className="mega-icon">
                        <ServiceIcon name={s.icon} size={16} />
                      </span>
                      <strong>{s.title}</strong>
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <div className="mega-col-title">{serviceCategories[1].name}</div>
                <p className="mega-col-summary">{serviceCategories[1].summary}</p>
                <div className="mega-links">
                  {specialServices.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="mega-link compact">
                      <span className="mega-icon">
                        <ServiceIcon name={s.icon} size={16} />
                      </span>
                      <strong>{s.title}</strong>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mega-featured">
                <div>
                  <span className="eyebrow">NOT SURE WHERE TO START?</span>
                  <h4>Talk to an engineer</h4>
                  <p>Describe your goal and we will suggest the right scope and a sensible first release.</p>
                </div>
                <Link href="/get-a-consultation" className="button primary">
                  Get a Consultation <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        )}

        {mega === 'industries' && (
          <div className="mega-menu" role="region" aria-label="Industries menu">
            <div className="mega-grid-industries">
              {industries.map((ind) => (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} className="mega-link">
                  <span className="mega-icon">
                    <ServiceIcon name={ind.icon} size={17} />
                  </span>
                  <div>
                    <strong>{ind.title}</strong>
                    <span>{ind.description}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {mega === 'company' && (
          <div className="mega-menu" role="region" aria-label="Company menu">
            <div className="mega-grid-industries">
              {companyLinks.map((c) => (
                <Link key={c.href} href={c.href} className="mega-link">
                  <div>
                    <strong>{c.label}</strong>
                    <span>{c.text}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <button
            type="button"
            className="mobile-link mobile-btn"
            onClick={() => setMobileSection(mobileSection === 'services' ? null : 'services')}
          >
            Services <ChevronDown size={18} />
          </button>
          {mobileSection === 'services' && (
            <div className="mobile-sublinks">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </Link>
              ))}
            </div>
          )}

          <button
            type="button"
            className="mobile-link mobile-btn"
            onClick={() => setMobileSection(mobileSection === 'industries' ? null : 'industries')}
          >
            Industries <ChevronDown size={18} />
          </button>
          {mobileSection === 'industries' && (
            <div className="mobile-sublinks">
              {industries.map((ind) => (
                <Link key={ind.slug} href={`/industries/${ind.slug}`}>
                  {ind.title}
                </Link>
              ))}
            </div>
          )}

          <Link href="/solutions" className="mobile-link">
            Solutions <ArrowRight size={16} />
          </Link>
          <Link href="/portfolio" className="mobile-link">
            Portfolio <ArrowRight size={16} />
          </Link>

          <button
            type="button"
            className="mobile-link mobile-btn"
            onClick={() => setMobileSection(mobileSection === 'company' ? null : 'company')}
          >
            Company <ChevronDown size={18} />
          </button>
          {mobileSection === 'company' && (
            <div className="mobile-sublinks">
              {companyLinks.map((c) => (
                <Link key={c.href} href={c.href}>
                  {c.label}
                </Link>
              ))}
            </div>
          )}

          <Link href="/blog" className="mobile-link">
            Blog <ArrowRight size={16} />
          </Link>
          <Link href="/contact" className="mobile-link">
            Contact <ArrowRight size={16} />
          </Link>

          <Link href="/get-a-consultation" className="button primary" style={{ marginTop: 20, width: '100%' }}>
            Get a Consultation <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>
              Solutions Orbital is a software development company in Pakistan. We build custom software,
              web and mobile apps, and intelligent business systems.
            </p>
            <Link href="/get-a-consultation" className="text-link">
              Get a Consultation <ArrowRight size={15} />
            </Link>
          </div>

          <div>
            <h3>Services</h3>
            {services.slice(0, 8).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                {s.title}
              </Link>
            ))}
            <Link href="/services">All services →</Link>
          </div>

          <div>
            <h3>Industries</h3>
            {industries.slice(0, 7).map((s) => (
              <Link key={s.slug} href={`/industries/${s.slug}`}>
                {s.title}
              </Link>
            ))}
            <Link href="/industries">All industries →</Link>
          </div>

          <div>
            <h3>Company</h3>
            <Link href="/about">About Us</Link>
            <Link href="/our-team">Our Team</Link>
            <Link href="/our-approach">Our Approach</Link>
            <Link href="/technologies">Technologies</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/case-studies">Case Studies</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div>
            <h3>Get in touch</h3>
            {email && <a href={`mailto:${email}`}>{email}</a>}
            {wa && (
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            )}
            <span>Serving businesses across Pakistan</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Solutions Orbital. All rights reserved.</span>
          <div>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

const staggeredSelectors = [
  '.about-spec-list',
  '.cap-list',
  '.arch-stack',
  '.services-grid',
  '.industry-editorial-grid',
  '.industry-grid',
  '.process-grid',
  '.principle-grid',
  '.model-grid',
  '.roadmap',
  '.tech-groups',
  '.portfolio-grid',
  '.team-grid',
  '.career-grid',
  '.framework-grid',
  '.challenge-grid',
  '.challenge-list',
  '.cap-cards',
  '.cap-rows',
  '.blueprint-grid',
  '.insight-grid',
  '.faq-list',
  '.detail-grid',
  '.footer-grid',
];

/**
 * Global motion controller.
 *  - Smooth scrolling (Lenis) is created once and lives for the whole session.
 *  - Reveal animations are (re)built on every route change inside a gsap.context,
 *    so they are fully reverted before the next page mounts.
 *  - Reduced-motion users keep smooth scrolling and fade-only reveals (no travel).
 *  - A safety net guarantees nothing stays hidden if a trigger never fires.
 */
export function Motion() {
  const path = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // One Lenis instance, one ticker callback.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load' });

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Per-route animations. Layout effect so initial states apply before paint after hydration.
  useIsoLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dy = (n: number) => (reduced ? 0 : n);

    // New page always starts at the top (unless navigating to a hash).
    if (!window.location.hash) {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    }

    const ctx = gsap.context(() => {
      // 1. Home hero choreography
      if (document.querySelector('.hero-section')) {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo(
          '.hero-content .eyebrow, .hero-content h1, .hero-content .hero-desc, .hero-content .hero-actions',
          { opacity: 0, y: dy(26) },
          { opacity: 1, y: 0, duration: reduced ? 0.3 : 0.78, stagger: 0.09, clearProps: 'opacity,transform' }
        )
          .fromTo(
            '.hero-visual-open',
            { opacity: 0, scale: reduced ? 1 : 0.94 },
            { opacity: 1, scale: 1, duration: reduced ? 0.3 : 0.95, clearProps: 'opacity,transform' },
            '-=0.58'
          )
          .fromTo(
            '.hero-hud-item',
            { opacity: 0, y: dy(18) },
            { opacity: 1, y: 0, duration: reduced ? 0.3 : 0.55, stagger: 0.07, clearProps: 'opacity,transform' },
            '-=0.5'
          );

        if (!reduced) {
          gsap.to('.hero-visual-open', {
            y: -36,
            ease: 'none',
            scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true },
          });
        }
      }

      // 2. Inner page hero
      if (document.querySelector('.page-hero')) {
        gsap.fromTo(
          '.page-hero .crumbs, .page-hero .eyebrow, .page-hero h1, .page-hero-copy > p, .page-hero .hero-actions, .page-hero-visual',
          { opacity: 0, y: dy(22) },
          {
            opacity: 1,
            y: 0,
            duration: reduced ? 0.3 : 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
          }
        );
      }

      // 3. Grouped staggered reveals
      const handled = new Set<Element>();
      staggeredSelectors.forEach((selector) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((container) => {
          const children = Array.from(container.children) as HTMLElement[];
          if (!children.length) return;
          children.forEach((child) => handled.add(child));
          gsap.fromTo(
            children,
            { opacity: 0, y: dy(26) },
            {
              opacity: 1,
              y: 0,
              duration: reduced ? 0.3 : 0.65,
              stagger: reduced ? 0.03 : 0.08,
              ease: 'power3.out',
              scrollTrigger: { trigger: container, start: 'top 88%', once: true },
              clearProps: 'opacity,transform',
            }
          );
        });
      });

      // 4. Individual [data-reveal] blocks
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        if (handled.has(el) || el.closest('.page-hero')) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: dy(24) },
          {
            opacity: 1,
            y: 0,
            duration: reduced ? 0.3 : 0.72,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            clearProps: 'opacity,transform',
          }
        );
      });

      // 5. Gentle image parallax
      if (!reduced) {
        gsap.utils.toArray<HTMLElement>('.about-image-frame img').forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.08, yPercent: -4 },
            {
              scale: 1.08,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement ?? img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      }
    });

    // Refresh once layout has settled: fonts, images, window load, resize.
    const refresh = () => window.requestAnimationFrame(() => ScrollTrigger.refresh());
    const refreshId = window.setTimeout(refresh, 150);
    document.fonts?.ready.then(refresh).catch(() => undefined);

    const images = Array.from(document.images).filter((img) => !img.complete);
    images.forEach((img) => {
      img.addEventListener('load', refresh, { once: true });
      img.addEventListener('error', refresh, { once: true });
    });
    window.addEventListener('load', refresh);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(refresh, 200);
    };
    window.addEventListener('resize', onResize);

    // Safety net: anything already on screen must end up visible.
    const rescueId = window.setTimeout(() => {
      const nodes = gsap.utils.toArray<HTMLElement>(
        `[data-reveal], ${staggeredSelectors.map((s) => `${s} > *`).join(', ')}`
      );
      nodes.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && Number.parseFloat(getComputedStyle(el).opacity) < 0.05) {
          gsap.to(el, { opacity: 1, y: 0, duration: reduced ? 0.2 : 0.45, overwrite: true, clearProps: 'opacity,transform' });
        }
      });
    }, 2200);

    return () => {
      window.clearTimeout(refreshId);
      window.clearTimeout(rescueId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('load', refresh);
      window.removeEventListener('resize', onResize);
      images.forEach((img) => {
        img.removeEventListener('load', refresh);
        img.removeEventListener('error', refresh);
      });
      ctx.revert();
    };
  }, [path]);

  return null;
}

export function WhatsApp() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  if (!number) return null;
  return (
    <a
      className="whatsapp"
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Contact Solutions Orbital on WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
}

export function FAQ({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((f, idx) => (
        <details key={f.q} open={idx === 0}>
          <summary>
            <span className="faq-q-wrap">
              <span className="faq-num">0{idx + 1}</span>
              <span>{f.q}</span>
            </span>
            <span className="faq-toggle-icon" aria-hidden="true">
              <ChevronDown size={16} />
            </span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
