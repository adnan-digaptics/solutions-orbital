import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { ServiceIcon } from './icons';

export function SectionHeading({
  kicker,
  title,
  description,
  light = false,
}: {
  kicker: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="section-head" data-reveal>
      <div>
        <span className={`eyebrow ${light ? 'eyebrow-dark' : ''}`}>{kicker}</span>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

export function ServiceCard({
  s,
}: {
  s: { slug: string; icon: string; title: string; tag: string; description: string };
}) {
  return (
    <Link className="service-card" href={`/services/${s.slug}`} data-reveal>
      <div className="service-top">
        <span className="service-icon">
          <ServiceIcon name={s.icon} size={22} />
        </span>
        <ArrowUpRight size={19} />
      </div>
      <span className="micro">{s.tag}</span>
      <h3>{s.title}</h3>
      <p>{s.description}</p>
      <span className="text-link">
        Explore solution <ArrowRight size={14} />
      </span>
    </Link>
  );
}

export function IndustryCard({
  s,
  light = false,
}: {
  s: { slug: string; icon: string; title: string; sectorCode?: string; description: string };
  light?: boolean;
}) {
  return (
    <Link
      className={light ? 'industry-card' : 'industry-card-dark'}
      href={`/industries/${s.slug}`}
      data-reveal
    >
      <div className="industry-card-top">
        <span className={light ? 'industry-icon-light' : 'service-icon'}>
          <ServiceIcon name={s.icon} size={22} />
        </span>
        <ArrowUpRight size={18} style={{ color: light ? '#5c5446' : '#b8b1a5' }} />
      </div>
      <div>
        {s.sectorCode && (
          <span
            className="micro"
            style={{ color: light ? 'var(--accent-primary)' : '#ffc247', marginBottom: 6 }}
          >
            {s.sectorCode}
          </span>
        )}
        <h3>{s.title}</h3>
        <p style={{ marginTop: 8 }}>{s.description}</p>
      </div>
    </Link>
  );
}

export function CTA() {
  return (
    <section className="section-dark cta-section" data-reveal>
      <div className="wrap">
        <div className="cta-panel">
          <div className="cta-copy">
            <span className="eyebrow">FREE CONSULTATION</span>
            <h2>
              Have a product or process in mind?
              <br />
              <span className="gradient-text">Let&apos;s scope it together.</span>
            </h2>
            <p>
              Tell us what you want to build or fix. We will reply within one working
              day with questions, a suggested approach and the next step.
            </p>
            <div className="cta-actions">
              <Link href="/get-a-consultation" className="button primary">
                Book a Consultation <ArrowUpRight size={17} />
              </Link>
              <Link href="/services" className="button secondary">
                Explore Our Services <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="cta-brief" aria-label="Engagement overview">
            <div className="cta-brief-head">
              <span className="micro">HOW WE START</span>
            </div>
            <div className="cta-brief-rows">
              <div className="cta-brief-row">
                <span>01</span>
                <div>
                  <strong>Discovery call</strong>
                  <p>We learn your goals, current tools and constraints.</p>
                </div>
              </div>
              <div className="cta-brief-row">
                <span>02</span>
                <div>
                  <strong>Written proposal</strong>
                  <p>Scope, milestones, timeline and price in PKR.</p>
                </div>
              </div>
              <div className="cta-brief-row">
                <span>03</span>
                <div>
                  <strong>Delivery &amp; support</strong>
                  <p>Sprints, testing, launch and ongoing care.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  kicker,
  title,
  description,
  children,
  visual,
  crumbs,
}: {
  kicker: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  visual?: React.ReactNode;
  crumbs?: readonly { label: string; href?: string }[];
}) {
  return (
    <section className="page-hero">
      <div className={`wrap ${visual ? 'page-hero-split' : ''}`}>
        <div className="page-hero-copy">
          {crumbs && (
            <nav className="crumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={c.label}>
                  {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
                  {i < crumbs.length - 1 && ' / '}
                </span>
              ))}
            </nav>
          )}
          <span className="eyebrow">{kicker}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </div>
        {visual && <div className="page-hero-visual">{visual}</div>}
      </div>
    </section>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="check-list">
      {items.map((i) => (
        <li key={i}>
          <Check size={17} />
          {i}
        </li>
      ))}
    </ul>
  );
}
