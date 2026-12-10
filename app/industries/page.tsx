import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { industries } from '@/lib/content';
import { CTA } from '@/components/ui';
import { Photo } from '@/components/photo';
import { ServiceIcon } from '@/components/icons';
import { industryPhoto } from '@/lib/photos';

export const metadata = {
  title: 'Industries We Serve',
  description:
    'Software, automation and AI for healthcare, real estate, education, manufacturing, retail, logistics, finance, hospitality, professional services and startups in Pakistan.',
};

const principles = [
  'We learn your workflow before proposing software',
  'Local channels built in: WhatsApp, SMS, COD and couriers',
  'A focused first release, then measured improvements',
];

export default function Page() {
  return (
    <>
      <section className="sv-hero">
        <div className="wrap sv-hero-grid">
          <div className="sv-hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / Industries
            </nav>
            <span className="eyebrow">INDUSTRIES · {industries.length} SECTORS</span>
            <h1>
              Software shaped by <span className="gradient-text">the sector you work in.</span>
            </h1>
            <p>
              Every industry has its own workflows, customers and regulations. We start from
              yours and build only what helps.
            </p>
            <ul className="in-principles">
              {principles.map((p) => (
                <li key={p}>
                  <Check size={14} strokeWidth={2.6} /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="in-hero-visual">
            <div className="in-hero-photo">
              <Photo name="office" ratio="4 / 3" priority sizes="(max-width: 960px) 100vw, 46vw" />
            </div>
            <div className="in-hero-card in-hero-card-sectors">
              <span className="in-hero-card-label">Sectors we serve</span>
              <div className="in-hero-icons">
                {industries.map((i) => (
                  <span key={i.slug} title={i.title}>
                    <ServiceIcon name={i.icon} size={16} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">CHOOSE YOUR SECTOR</span>
              <h2>Industries we build for.</h2>
            </div>
            <p>
              Open a sector to see the challenges we solve, the systems we build and the
              services involved.
            </p>
          </div>

          <div className="in-grid">
            {industries.map((s) => (
              <Link key={s.slug} href={`/industries/${s.slug}`} className="in-card" data-reveal>
                <div className="in-card-media">
                  <Photo
                    name={industryPhoto[s.slug] ?? 'office'}
                    ratio="16 / 9"
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                  <span className="in-card-icon">
                    <ServiceIcon name={s.icon} size={20} />
                  </span>
                </div>
                <div className="in-card-body">
                  <span className="in-card-code">{s.sectorCode}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <ul className="in-card-tags">
                    {s.solutions.slice(0, 2).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <span className="in-card-more">
                    Explore {s.title} <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}

            <div className="in-card in-card-custom" data-reveal>
              <span className="eyebrow">NOT LISTED?</span>
              <h3>Your industry has its own workflow. We will learn it.</h3>
              <p>
                Most of what we build, such as CRMs, portals, automation and dashboards,
                adapts to any sector. Tell us how your business runs.
              </p>
              <Link href="/get-a-consultation" className="button primary">
                Book a Discovery Call <ArrowUpRight size={16} />
              </Link>
              <Link href="/services" className="text-link">
                Browse all services <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
