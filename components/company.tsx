import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  Target,
  UsersRound,
  LifeBuoy,
  Search,
  Eye,
  FileText,
  KeyRound,
  ShieldCheck,
  MapPin,
  Building,
  Route,
  Briefcase,
} from 'lucide-react';
import { engagementModels, principles } from '@/lib/content';
import { Photo } from '@/components/photo';
import type { PhotoKey } from '@/lib/photos';

/* ------------------------------------------------------------ Company hero */

export function CompanyHero({
  kicker,
  title,
  accent,
  description,
  crumb,
  photo,
  cardLabel,
  cardItems,
  children,
}: {
  kicker: string;
  title: string;
  accent: string;
  description: string;
  crumb: string;
  photo: PhotoKey;
  cardLabel: string;
  cardItems: readonly string[];
  children?: React.ReactNode;
}) {
  return (
    <section className="sv-hero">
      <div className="wrap sv-hero-grid">
        <div className="sv-hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / {crumb}
          </nav>
          <span className="eyebrow">{kicker}</span>
          <h1>
            {title} <span className="gradient-text">{accent}</span>
          </h1>
          <p>{description}</p>
          {children}
        </div>
        <div className="in-hero-visual">
          <div className="in-hero-photo">
            <Photo name={photo} ratio="4 / 3" priority sizes="(max-width: 960px) 100vw, 46vw" />
          </div>
          <div className="in-hero-card">
            <span className="in-hero-card-label">{cardLabel}</span>
            <ul>
              {cardItems.map((x) => (
                <li key={x}>
                  <Check size={13} strokeWidth={2.8} /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Company tabs */

const companyPages = [
  { href: '/about', label: 'About Us' },
  { href: '/our-team', label: 'Our Team' },
  { href: '/our-approach', label: 'Our Approach' },
  { href: '/technologies', label: 'Technologies' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/careers', label: 'Careers' },
];

export function CompanyNav({ active }: { active: string }) {
  return (
    <nav className="sv-subnav co-nav" aria-label="Company pages">
      <div className="wrap sv-subnav-inner">
        <span className="sv-subnav-title">Company</span>
        <div className="sv-subnav-links">
          {companyPages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className={p.href === active ? 'is-current' : undefined}
              aria-current={p.href === active ? 'page' : undefined}
            >
              {p.label}
            </Link>
          ))}
        </div>
        <Link href="/get-a-consultation" className="sv-subnav-cta">
          Get a quote <ArrowUpRight size={14} />
        </Link>
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------ Principles */

const principleIcons = [Search, Eye, FileText, KeyRound, ShieldCheck, MapPin];

export function PrincipleGrid() {
  return (
    <div className="co-principles">
      {principles.map((p, i) => {
        const Icon = principleIcons[i % principleIcons.length];
        return (
          <article key={p.title} className="co-principle" data-reveal>
            <div className="co-principle-top">
              <span className="co-principle-icon">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <span className="co-principle-num">0{i + 1}</span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------ Engagement models */

const modelMeta = [
  {
    icon: Target,
    bestFor: 'Defined products and websites',
    specs: [
      ['Scope', 'Fixed and written'],
      ['Billing', 'Per milestone'],
      ['Ownership', 'Full handover'],
    ],
  },
  {
    icon: UsersRound,
    bestFor: 'Growing products and roadmaps',
    specs: [
      ['Scope', 'Flexible backlog'],
      ['Billing', 'Monthly'],
      ['Team', 'Engineers and designer'],
    ],
  },
  {
    icon: LifeBuoy,
    bestFor: 'Systems already in production',
    specs: [
      ['Scope', 'Maintain and improve'],
      ['Billing', 'Monthly retainer'],
      ['Reporting', 'Monthly summary'],
    ],
  },
] as const;

export function EngagementCards() {
  return (
    <div className="em-grid">
      {engagementModels.map((m, i) => {
        const meta = modelMeta[i];
        const Icon = meta.icon;
        const featured = i === 1;
        return (
          <article key={m.title} className={`em-card${featured ? ' em-featured' : ''}`} data-reveal>
            {featured && <span className="em-badge">Long-term partnership</span>}
            <div className="em-top">
              <span className="em-icon">
                <Icon size={24} strokeWidth={1.7} />
              </span>
              <span className="em-num">MODEL 0{i + 1}</span>
            </div>
            <span className="em-best">Best for: {meta.bestFor}</span>
            <h3>{m.title}</h3>
            <p>{m.text}</p>

            <dl className="em-specs">
              {meta.specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            <span className="em-label">What is included</span>
            <ul className="em-list">
              {m.points.map((pt) => (
                <li key={pt}>
                  <Check size={14} strokeWidth={2.6} /> {pt}
                </li>
              ))}
            </ul>

            <Link
              href="/get-a-consultation"
              className={`button ${featured ? 'primary' : 'em-ghost'} em-btn`}
            >
              Discuss this model <ArrowUpRight size={16} />
            </Link>
          </article>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------ Explore links */

export function CompanyExplore({ exclude }: { exclude: string }) {
  const cards = [
    { href: '/about', label: 'About Us', text: 'Who we are and what we stand for.', icon: Building },
    { href: '/our-team', label: 'Our Team', text: 'The disciplines behind every project.', icon: UsersRound },
    { href: '/our-approach', label: 'Our Approach', text: 'How we plan, build and support.', icon: Route },
    { href: '/careers', label: 'Careers', text: 'Build software businesses depend on.', icon: Briefcase },
  ].filter((c) => c.href !== exclude).slice(0, 3);

  return (
    <div className="co-explore">
      {cards.map(({ href, label, text, icon: Icon }) => (
        <Link key={href} href={href} className="co-explore-card co-explore-icon" data-reveal>
          <div className="co-explore-art" aria-hidden="true">
            <span className="co-explore-badge">
              <Icon size={30} strokeWidth={1.6} />
            </span>
          </div>
          <div className="co-explore-body">
            <div>
              <h3>{label}</h3>
              <p>{text}</p>
            </div>
            <span className="sd-card-arrow" aria-hidden="true">
              <ArrowUpRight size={17} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
