import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  KeyRound,
  CalendarCheck,
  MessagesSquare,
  Sparkles,
} from 'lucide-react';
import { services, process } from '@/lib/content';
import { CTA } from '@/components/ui';
import { RelatedServices } from '@/components/related-services';
import { FAQ } from '@/components/site';
import { Visual } from '@/components/visuals';
import { Photo } from '@/components/photo';
import { servicePhoto } from '@/lib/photos';
import { ServiceIcon, TechIcon } from '@/components/icons';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s?.title ?? 'Service', description: s?.description };
}

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'technology', label: 'Technology' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
];

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = services.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const s = services[idx];
  const related = s.related
    .map((r) => services.find((x) => x.slug === r))
    .filter((x): x is (typeof services)[number] => Boolean(x));
  const consultHref = `/get-a-consultation?service=${s.slug}`;
  const num = String(idx + 1).padStart(2, '0');

  return (
    <>
      {/* HERO */}
      <section className="sv-hero">
        <div className="wrap sv-hero-grid">
          <div className="sv-hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {s.title}
            </nav>
            <div className="sv-hero-kicker">
              <span className="sv-hero-icon">
                <ServiceIcon name={s.icon} size={20} />
              </span>
              <span className="eyebrow">
                SERVICE {num} · {s.category.toUpperCase()}
              </span>
            </div>
            <h1>{s.title}</h1>
            <p>{s.description}</p>
            <div className="hero-actions">
              <Link href={consultHref} className="button primary">
                Discuss Your Project <ArrowUpRight size={16} />
              </Link>
              <a href="#process" className="button secondary">
                How we work <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="sv-hero-visual">
            <div className="sv-hero-frame">
              <Visual kind={s.visual} />
            </div>
            <div className="sv-hero-stack" aria-label="Core technologies">
              {s.technologies.slice(0, 4).map((t) => (
                <span key={t} title={t}>
                  <TechIcon name={t} size={18} />
                </span>
              ))}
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
              <dd>Milestones with staging links</dd>
            </div>
            <div>
              <dt>
                <MessagesSquare size={16} /> Communication
              </dt>
              <dd>Direct access to engineers</dd>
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

      {/* OVERVIEW */}
      <section className="section-light sv-anchor" id="overview">
        <div className="wrap sv-overview">
          <div className="sv-overview-copy" data-reveal>
            <span className="eyebrow eyebrow-dark">OVERVIEW</span>
            <h2>{s.outcome}</h2>
            <p>{s.intro}</p>
            <ul className="sv-benefits">
              {s.benefits.map((b) => (
                <li key={b}>
                  <Check size={14} strokeWidth={2.6} /> {b}
                </li>
              ))}
            </ul>
          </div>
          <aside className="sv-deliver" data-reveal>
            <div className="sv-deliver-head">
              <span className="eyebrow">WHAT YOU RECEIVE</span>
              <Sparkles size={18} />
            </div>
            <ol>
              {s.deliverables.map((d, i) => (
                <li key={d}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {d}
                </li>
              ))}
            </ol>
            <Link href={consultHref} className="button primary sv-deliver-btn">
              Request a Proposal <ArrowUpRight size={16} />
            </Link>
          </aside>
        </div>
        <div className="wrap sv-photo" data-reveal>
          <Photo
            name={servicePhoto[s.slug] ?? 'team'}
            ratio="21 / 8"
            sizes="(max-width: 900px) 100vw, 1400px"
          />
        </div>
      </section>

      {/* CHALLENGES -> SOLUTION */}
      <section className="section-dark sv-anchor" id="challenges">
        <div className="wrap">
          <div className="sv-head" data-reveal>
            <span className="eyebrow">THE PROBLEM</span>
            <h2>
              Where businesses get stuck, <span className="gradient-text">and how we fix it.</span>
            </h2>
          </div>
          <div className="sv-problems">
            {s.challenges.map((c, i) => {
              const fix = s.capabilities[i % s.capabilities.length];
              return (
                <article key={c.t} className="sv-problem" data-reveal>
                  <div className="sv-problem-side">
                    <span className="sv-chip sv-chip-muted">Challenge 0{i + 1}</span>
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                  <span className="sv-problem-arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                  <div className="sv-problem-side sv-problem-fix">
                    <span className="sv-chip">Our approach</span>
                    <h3>{fix.t}</h3>
                    <p>{fix.d}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="section-light sv-anchor" id="capabilities">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">WHAT WE DO</span>
              <h2>Capabilities.</h2>
            </div>
            <p>The work we typically cover in {s.title.toLowerCase()}, scoped to what your project needs.</p>
          </div>
          <div className="sv-caps">
            {s.capabilities.map((c, i) => (
              <article key={c.t} className="sv-cap" data-reveal>
                <div className="sv-cap-top">
                  <span className="sv-cap-icon">
                    <ServiceIcon name={s.icon} size={20} />
                  </span>
                  <span className="sv-cap-num">0{i + 1}</span>
                </div>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="section-dark-alt sv-anchor" id="technology">
        <div className="wrap sv-tech">
          <div data-reveal>
            <span className="eyebrow">TECHNOLOGY</span>
            <h2>The stack we use for this work.</h2>
            <p>
              Proven, well-supported tools chosen for performance, security and easy
              hand-over to any future developer.
            </p>
            <Link href="/technologies" className="text-link">
              Full technology stack <ArrowRight size={16} />
            </Link>
          </div>
          <div className="sv-tech-grid" data-reveal>
            {s.technologies.map((t) => (
              <div key={t} className="sv-tech-tile">
                <span className="sv-tech-logo">
                  <TechIcon name={t} size={28} />
                </span>
                <strong>{t}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-dark sv-anchor" id="process">
        <div className="wrap">
          <div className="sv-head" data-reveal>
            <span className="eyebrow">DEVELOPMENT PROCESS</span>
            <h2>From first call to launch.</h2>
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

      {/* FAQ */}
      <section className="section-dark-alt sv-anchor" id="faq">
        <div className="wrap sv-faq">
          <div className="sv-faq-side" data-reveal>
            <span className="eyebrow">FAQ</span>
            <h2>Common questions.</h2>
            <p>Short answers about {s.title.toLowerCase()}. For anything else, just ask.</p>
            <div className="sv-ask">
              <strong>Have a specific question?</strong>
              <span>Talk to an engineer, not a salesperson.</span>
              <Link href={consultHref} className="button primary">
                Book a Free Call <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <FAQ items={s.faqs} />
        </div>
      </section>

      {/* RELATED */}
      <section className="section-light">
        <div className="wrap">
          <RelatedServices items={related} />
        </div>
      </section>

      <CTA />
    </>
  );
}
