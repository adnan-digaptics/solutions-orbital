import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Wrench, Puzzle, ShieldCheck, Users } from 'lucide-react';
import { techGroups } from '@/lib/content';
import { TechIcon } from '@/components/icons';
import { CTA } from '@/components/ui';
import { CompanyNav } from '@/components/company';

export const metadata = {
  title: 'Technologies',
  description:
    'The languages, frameworks, cloud platforms and automation tools Solutions Orbital uses to build software.',
};

const criteria = [
  { icon: Wrench, t: 'Maintainability', d: 'Mature tools with long-term support and clear upgrade paths.' },
  { icon: Puzzle, t: 'Fit for the job', d: 'The smallest stack that meets your needs, nothing for fashion.' },
  { icon: ShieldCheck, t: 'Security', d: 'Well-audited frameworks, managed services and sensible defaults.' },
  { icon: Users, t: 'Easy hand-over', d: 'Popular technologies any future developer can pick up.' },
];

export default function Page() {
  const total = techGroups.reduce((n, g) => n + g.items.length, 0);
  const cloud = techGroups.flatMap((g) => g.items).slice(0, 24);

  return (
    <>
      <section className="sv-hero">
        <div className="wrap sv-hero-grid">
          <div className="sv-hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / Technologies
            </nav>
            <span className="eyebrow">
              TECHNOLOGIES · {total} TOOLS · {techGroups.length} DISCIPLINES
            </span>
            <h1>
              Proven tools, <span className="gradient-text">chosen for the job.</span>
            </h1>
            <p>
              We pick technology for maintainability and fit, not fashion. These are the
              stacks we build and support.
            </p>
            <div className="hero-actions">
              <a href="#stack" className="button primary">
                Explore the Stack <ArrowRight size={16} />
              </a>
              <Link href="/get-a-consultation" className="button secondary">
                Discuss Your Project <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <div className="tc-cloud" aria-hidden="true">
            {cloud.map((t, i) => (
              <span key={t} className="tc-cloud-item" style={{ animationDelay: `${(i % 6) * 0.5}s` }}>
                <TechIcon name={t} size={26} />
              </span>
            ))}
          </div>
        </div>
      </section>

      <CompanyNav active="/technologies" />

      {/* STACK */}
      <section className="section-light sv-anchor" id="stack">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">OUR STACK</span>
              <h2>Technology by discipline.</h2>
            </div>
            <p>Not every project uses all of these. We recommend the smallest stack that meets your needs.</p>
          </div>
          <div className="tc-groups">
            {techGroups.map((g, i) => (
              <section key={g.name} className="tc-group" data-reveal>
                <div className="tc-group-head">
                  <span className="tc-group-num">0{i + 1}</span>
                  <h3>{g.name}</h3>
                  <span className="tc-group-count">{g.items.length} tools</span>
                </div>
                <ul className="tc-items">
                  {g.items.map((t) => (
                    <li key={t}>
                      <span className="tc-logo">
                        <TechIcon name={t} size={22} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE CHOOSE */}
      <section className="section-dark">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">HOW WE CHOOSE</span>
              <h2>
                Four questions <span className="gradient-text">before any tool.</span>
              </h2>
            </div>
            <Link href="/our-approach" className="text-link">
              Our approach <ArrowRight size={16} />
            </Link>
          </div>
          <div className="co-pillars">
            {criteria.map(({ icon: Icon, t, d }) => (
              <div key={t} className="co-pillar" data-reveal>
                <span className="in-solution-icon">
                  <Icon size={20} />
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
