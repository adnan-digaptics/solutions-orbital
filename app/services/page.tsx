import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { services, serviceCategories, industries, process } from '@/lib/content';
import { CTA } from '@/components/ui';
import { Visual } from '@/components/visuals';
import { ServiceIcon, TechIcon } from '@/components/icons';
import { ServicesDirectory } from '@/components/services-directory';

export const metadata = {
  title: 'Software Development Services',
  description:
    'Custom software, web and mobile apps, SaaS, AI, automation, CRM and ERP, cloud and design services from Solutions Orbital, serving businesses across Pakistan.',
};

const flagshipSlugs = ['custom-software-development', 'web-development', 'mobile-app-development'];

export default function Page() {
  const core = services.filter((s) => s.category === 'Core Services').length;
  const specialized = services.length - core;
  const flagship = flagshipSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  const directory = services.map((s) => ({
    slug: s.slug,
    icon: s.icon,
    title: s.title,
    tag: s.tag,
    category: s.category,
    description: s.description,
    technologies: s.technologies,
  }));

  return (
    <>
      {/* HERO */}
      <section className="sv-hero">
        <div className="wrap sv-hero-grid">
          <div className="sv-hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / Services
            </nav>
            <span className="eyebrow">SERVICES</span>
            <h1>
              Software development <span className="gradient-text">and everything around it.</span>
            </h1>
            <p>
              From custom software and mobile apps to AI, automation, CRM and cloud. One
              accountable team for design, engineering, launch and support.
            </p>
            <div className="hero-actions">
              <Link href="/get-a-consultation" className="button primary">
                Get a Consultation <ArrowUpRight size={16} />
              </Link>
              <a href="#directory" className="button secondary">
                Browse all services <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="ss-hero-panel">
            <div className="ss-stats">
              <div>
                <strong>{services.length}</strong>
                <span>Services</span>
              </div>
              <div>
                <strong>{core}</strong>
                <span>Core</span>
              </div>
              <div>
                <strong>{specialized}</strong>
                <span>Specialized</span>
              </div>
              <div>
                <strong>{industries.length}</strong>
                <span>Industries</span>
              </div>
            </div>
            <div className="ss-hero-list">
              {services.slice(0, 6).map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  <span className="ss-hero-list-icon">
                    <ServiceIcon name={s.icon} size={16} />
                  </span>
                  {s.title}
                  <ArrowUpRight size={15} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FLAGSHIP */}
      <section className="section-light">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">FLAGSHIP SERVICES</span>
              <h2>Where most projects begin.</h2>
            </div>
            <p>
              Our three foundation services. Most engagements start with one of these and
              add specialist work as the product grows.
            </p>
          </div>
          <div className="ss-flagship">
            {flagship.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className={`ss-flag${i === 0 ? ' ss-flag-main' : ''}`}
                data-reveal
              >
                <div className="ss-flag-visual">
                  <Visual kind={s.visual} />
                </div>
                <div className="ss-flag-body">
                  <div className="ss-flag-meta">
                    <span className="sd-card-icon">
                      <ServiceIcon name={s.icon} size={22} />
                    </span>
                    <span className="sd-card-tag">{s.tag}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  {i === 0 && (
                    <ul className="ss-flag-points">
                      {s.deliverables.slice(0, 3).map((d) => (
                        <li key={d}>
                          <Check size={13} strokeWidth={2.8} /> {d}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="sd-card-foot">
                    <div className="sd-card-stack">
                      {s.technologies.slice(0, 4).map((t) => (
                        <span key={t} title={t}>
                          <TechIcon name={t} size={15} />
                        </span>
                      ))}
                    </div>
                    <span className="sd-card-arrow" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECTORY */}
      <section className="section-dark sv-anchor" id="directory">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">ALL SERVICES</span>
              <h2>
                Find the right service, <span className="gradient-text">fast.</span>
              </h2>
            </div>
            <p>Filter by category or search by what you need, such as “WhatsApp”, “Shopify” or “React”.</p>
          </div>
          <ServicesDirectory items={directory} categories={serviceCategories.map((c) => c.name)} />
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-dark-alt">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">HOW WE DELIVER</span>
              <h2>One process for every service.</h2>
            </div>
            <Link href="/our-approach" className="text-link">
              Our approach <ArrowRight size={16} />
            </Link>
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

      <CTA />
    </>
  );
}
