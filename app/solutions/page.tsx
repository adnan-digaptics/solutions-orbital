import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { solutionBundles, services, process } from '@/lib/content';
import { Visual } from '@/components/visuals';
import { CTA } from '@/components/ui';
import { ServiceIcon, TechIcon } from '@/components/icons';

export const metadata = {
  title: 'Business Solutions',
  description:
    'Ready-to-scope solution patterns from Solutions Orbital: lead-to-revenue pipelines, retail systems, AI assistants, dashboards, mobile apps and secure cloud platforms.',
};

export default function Page() {
  return (
    <>
      {/* HERO */}
      <section className="sv-hero">
        <div className="wrap sv-hero-grid">
          <div className="sv-hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / Solutions
            </nav>
            <span className="eyebrow">SOLUTIONS · {solutionBundles.length} PATTERNS</span>
            <h1>
              Proven solution patterns, <span className="gradient-text">shaped to your business.</span>
            </h1>
            <p>
              Many business problems share the same shape. These are the combined solutions we
              scope most often: services, stack and outcomes already worked out, adapted to
              each client.
            </p>
            <div className="hero-actions">
              <Link href="/get-a-consultation" className="button primary">
                Scope a Solution <ArrowUpRight size={16} />
              </Link>
              <a href={`#${solutionBundles[0].slug}`} className="button secondary">
                Explore patterns <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="so-index">
            <span className="so-index-label">Solution index</span>
            <ol>
              {solutionBundles.map((b, i) => (
                <li key={b.slug}>
                  <a href={`#${b.slug}`}>
                    <span className="so-index-num">0{i + 1}</span>
                    <span className="so-index-text">
                      <strong>{b.title}</strong>
                      <em>{b.tag}</em>
                    </span>
                    <ArrowRight size={16} />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* STICKY SUB-NAV */}
      <nav className="sv-subnav" aria-label="Solutions on this page">
        <div className="wrap sv-subnav-inner">
          <span className="sv-subnav-title">Solutions</span>
          <div className="sv-subnav-links">
            {solutionBundles.map((b) => (
              <a key={b.slug} href={`#${b.slug}`}>
                {b.title}
              </a>
            ))}
          </div>
          <Link href="/get-a-consultation" className="sv-subnav-cta">
            Get a quote <ArrowUpRight size={14} />
          </Link>
        </div>
      </nav>

      {/* SOLUTION SHOWCASES */}
      <section className="section-dark so-list">
        <div className="wrap">
          {solutionBundles.map((b, i) => {
            const linked = b.services
              .map((slug) => services.find((x) => x.slug === slug))
              .filter((x): x is (typeof services)[number] => Boolean(x));
            return (
              <article
                key={b.slug}
                id={b.slug}
                className={`so-item sv-anchor${i % 2 ? ' so-flip' : ''}`}
                data-reveal
              >
                <div className="so-copy">
                  <div className="so-meta">
                    <span className="so-num">0{i + 1}</span>
                    <span className="sv-chip">{b.tag}</span>
                  </div>
                  <h2>{b.title}</h2>
                  <p className="so-summary">{b.summary}</p>

                  <div className="so-outcomes">
                    <span className="so-label">Outcomes</span>
                    <ul>
                      {b.outcomes.map((o) => (
                        <li key={o}>
                          <Check size={13} strokeWidth={2.8} /> {o}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="so-flow">
                    <span className="so-label">Services involved</span>
                    <div className="so-flow-row">
                      {linked.map((s, k) => (
                        <span key={s.slug} className="so-flow-item">
                          <Link href={`/services/${s.slug}`} className="so-service">
                            <ServiceIcon name={s.icon} size={15} /> {s.title}
                          </Link>
                          {k < linked.length - 1 && <ArrowRight size={14} className="so-flow-arrow" />}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/get-a-consultation?solution=${b.slug}`}
                    className="button primary so-cta"
                  >
                    Scope This Solution <ArrowUpRight size={16} />
                  </Link>
                </div>

                <div className="so-media">
                  <div className="sw-visual so-visual">
                    <div className="sw-chrome" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span>{b.slug.replace(/-/g, ' ')}</span>
                    </div>
                    <div className="so-visual-body">
                      <Visual kind={b.visual} />
                    </div>
                  </div>
                  <div className="so-stack">
                    <span className="so-label">Built with</span>
                    <div className="so-stack-row">
                      {b.stack.map((t) => (
                        <span key={t} className="so-stack-item">
                          <span className="so-stack-logo">
                            <TechIcon name={t} size={18} />
                          </span>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
          <p className="so-note">
            Interfaces shown are illustrative and use placeholder data.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-dark-alt">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">HOW A SOLUTION IS DELIVERED</span>
              <h2>A pattern to start from, never a template.</h2>
            </div>
            <p>
              Each pattern gives us a tested starting point. Discovery decides what to keep,
              what to change and what to leave out for your business.
            </p>
          </div>
          <ol className="sv-timeline">
            {process.map((p, i) => (
              <li key={p.title} className="sv-step" data-reveal>
                <span className="sv-step-dot">{i + 1}</span>
                <span className="sv-step-phase">{p.phase}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CUSTOM BAND */}
      <section className="section-light">
        <div className="wrap">
          <div className="so-custom" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">NEED SOMETHING DIFFERENT?</span>
              <h2>Your problem does not fit a pattern? Good.</h2>
              <p>
                We combine any of our 22 services into a solution built around your workflow.
                Tell us what is slowing your team down.
              </p>
            </div>
            <div className="so-custom-actions">
              <Link href="/get-a-consultation" className="button primary">
                Book a Discovery Call <ArrowUpRight size={16} />
              </Link>
              <Link href="/services" className="rs-all">
                Browse services <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
