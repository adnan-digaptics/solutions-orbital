import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleAlert,
  KeyRound,
  CalendarCheck,
  MessagesSquare,
  ShieldCheck,
} from 'lucide-react';
import { industries, services, process } from '@/lib/content';
import { CTA } from '@/components/ui';
import { RelatedServices } from '@/components/related-services';
import { ServiceIcon } from '@/components/icons';
import { Photo } from '@/components/photo';
import { industryPhoto } from '@/lib/photos';

export function generateStaticParams() {
  return industries.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = industries.find((x) => x.slug === slug);
  return { title: s ? `${s.title} Software Solutions` : 'Industry', description: s?.description };
}

const sections = [
  { id: 'context', label: 'Challenges' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'approach', label: 'Approach' },
  { id: 'services', label: 'Services' },
];

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = industries.find((x) => x.slug === slug);
  if (!s) notFound();
  const related = s.relatedServices
    .map((r) => services.find((x) => x.slug === r))
    .filter((x): x is (typeof services)[number] => Boolean(x));
  const others = industries.filter((x) => x.slug !== s.slug);
  const consultHref = '/get-a-consultation';

  return (
    <>
      {/* HERO */}
      <section className="sv-hero">
        <div className="wrap sv-hero-grid">
          <div className="sv-hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <Link href="/industries">Industries</Link> / {s.title}
            </nav>
            <div className="sv-hero-kicker">
              <span className="sv-hero-icon">
                <ServiceIcon name={s.icon} size={20} />
              </span>
              <span className="eyebrow">INDUSTRIES · {s.sectorCode}</span>
            </div>
            <h1>
              {s.title} <span className="gradient-text">software solutions.</span>
            </h1>
            <p>{s.description}</p>
            <div className="hero-actions">
              <Link href={consultHref} className="button primary">
                Discuss Your Project <ArrowUpRight size={16} />
              </Link>
              <a href="#solutions" className="button secondary">
                What we build <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="in-hero-visual">
            <div className="in-hero-photo">
              <Photo
                name={industryPhoto[s.slug] ?? 'office'}
                ratio="4 / 3"
                priority
                sizes="(max-width: 960px) 100vw, 46vw"
              />
            </div>
            <div className="in-hero-card">
              <span className="in-hero-card-label">Typical systems we build</span>
              <ul>
                {s.solutions.slice(0, 3).map((x) => (
                  <li key={x}>
                    <Check size={13} strokeWidth={2.8} /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="wrap">
          <dl className="sv-facts">
            <div>
              <dt>
                <KeyRound size={16} /> Ownership
              </dt>
              <dd>Full code and data handover</dd>
            </div>
            <div>
              <dt>
                <CalendarCheck size={16} /> Delivery
              </dt>
              <dd>Focused first release</dd>
            </div>
            <div>
              <dt>
                <MessagesSquare size={16} /> Channels
              </dt>
              <dd>Web, mobile and WhatsApp</dd>
            </div>
            <div>
              <dt>
                <ShieldCheck size={16} /> After launch
              </dt>
              <dd>Support and maintenance plans</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* STICKY SUB-NAV */}
      <nav className="sv-subnav" aria-label="On this page">
        <div className="wrap sv-subnav-inner">
          <span className="sv-subnav-title">{s.title}</span>
          <div className="sv-subnav-links">
            {sections.map((x) => (
              <a key={x.id} href={`#${x.id}`}>
                {x.label}
              </a>
            ))}
          </div>
          <Link href={consultHref} className="sv-subnav-cta">
            Get a quote <ArrowUpRight size={14} />
          </Link>
        </div>
      </nav>

      {/* CONTEXT + CHALLENGES */}
      <section className="section-light sv-anchor" id="context">
        <div className="wrap sv-overview">
          <div className="sv-overview-copy" data-reveal>
            <span className="eyebrow eyebrow-dark">THE CONTEXT</span>
            <h2>What {s.title.toLowerCase()} teams run into.</h2>
            <p>{s.intro}</p>
            <Link href={consultHref} className="text-link text-link-dark in-context-link">
              Talk through your situation <ArrowRight size={16} />
            </Link>
          </div>
          <div className="in-challenges" data-reveal>
            {s.challenges.map((c, i) => (
              <div key={c} className="in-challenge">
                <span className="in-challenge-icon">
                  <CircleAlert size={18} />
                </span>
                <div>
                  <span className="in-challenge-num">Challenge 0{i + 1}</span>
                  <p>{c}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="section-dark sv-anchor" id="solutions">
        <div className="wrap">
          <div className="sv-head" data-reveal>
            <span className="eyebrow">HOW WE HELP</span>
            <h2>
              Systems built for <span className="gradient-text">{s.title.toLowerCase()}.</span>
            </h2>
          </div>
          <div className="in-solutions">
            {s.solutions.map((x, i) => (
              <article key={x} className="in-solution" data-reveal>
                <span className="in-solution-num">0{i + 1}</span>
                <span className="in-solution-icon">
                  <ServiceIcon name={s.icon} size={20} />
                </span>
                <h3>{x}</h3>
                <span className="in-solution-line" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section-dark-alt sv-anchor" id="approach">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">OUR APPROACH</span>
              <h2>Start with your workflow, not a template.</h2>
            </div>
            <p>
              We review how your teams work today, including branches, WhatsApp and phone
              channels, and reporting. Then we propose a focused first release that
              delivers value quickly and can grow.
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

      {/* RELATED SERVICES */}
      <section className="section-light sv-anchor" id="services">
        <div className="wrap">
          <RelatedServices
            items={related}
            kicker="RELEVANT SERVICES"
            title={`Services for ${s.title.toLowerCase()}.`}
            description="The services we most often combine to build systems for this sector."
          />

          <div className="in-others" data-reveal>
            <span className="in-others-label">Other industries</span>
            <div className="in-others-list">
              {others.map((o) => (
                <Link key={o.slug} href={`/industries/${o.slug}`}>
                  <ServiceIcon name={o.icon} size={15} /> {o.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
