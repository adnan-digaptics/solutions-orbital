import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Search, PenTool, Code2, Rocket } from 'lucide-react';
import { process } from '@/lib/content';
import { CTA } from '@/components/ui';
import { CompanyHero, CompanyNav, PrincipleGrid, EngagementCards } from '@/components/company';

export const metadata = {
  title: 'Our Approach',
  description:
    'How Solutions Orbital plans, designs, builds and supports software: discovery, design, build and launch, with clear engagement models.',
};

const phaseMeta = [
  { icon: Search, out: ['Agreed scope and priorities', 'Success measures', 'Written proposal'] },
  { icon: PenTool, out: ['Wireframes and prototypes', 'Architecture and data model', 'Approved designs'] },
  { icon: Code2, out: ['Sprint releases on staging', 'Weekly check-ins', 'Tested milestones'] },
  { icon: Rocket, out: ['Production deployment', 'Documentation and training', 'Support plan'] },
];

export default function Page() {
  return (
    <>
      <CompanyHero
        crumb="Our Approach"
        kicker="OUR APPROACH"
        title="A predictable way"
        accent="to build software."
        description="A clear process, visible progress and written scope, so you always know what is being built, why and when."
        photo="approachHero"
        cardLabel="You always have"
        cardItems={['Written scope and milestones', 'A staging link to review', 'Weekly progress check-ins']}
      >
        <div className="hero-actions">
          <Link href="/get-a-consultation" className="button primary">
            Start With Discovery <ArrowUpRight size={16} />
          </Link>
          <a href="#models" className="button secondary">
            Engagement models <ArrowRight size={16} />
          </a>
        </div>
      </CompanyHero>

      <CompanyNav active="/our-approach" />

      {/* PHASES */}
      <section className="section-dark">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">DEVELOPMENT METHODOLOGY</span>
              <h2>
                Four phases, <span className="gradient-text">no surprises.</span>
              </h2>
            </div>
            <p>Each phase ends with something concrete you can review before the next begins.</p>
          </div>
          <ol className="ap-phases">
            {process.map((p, i) => {
              const meta = phaseMeta[i];
              const Icon = meta.icon;
              return (
                <li key={p.title} className="ap-phase" data-reveal>
                  <div className="ap-phase-rail" aria-hidden="true">
                    <span className="sv-step-dot">{i + 1}</span>
                  </div>
                  <div className="ap-phase-card">
                    <div className="ap-phase-main">
                      <div className="ap-phase-head">
                        <span className="in-solution-icon">
                          <Icon size={20} />
                        </span>
                        <span className="sv-step-phase">{p.phase}</span>
                      </div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                    <div className="ap-phase-out">
                      <span className="so-label">You receive</span>
                      <ul>
                        {meta.out.map((o) => (
                          <li key={o}>{o}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="section-light em-section sv-anchor" id="models">
        <div className="wrap">
          <div className="em-head" data-reveal>
            <span className="eyebrow eyebrow-dark">ENGAGEMENT MODELS</span>
            <h2>
              Choose the way of working <span className="dx-highlight">that fits.</span>
            </h2>
            <p>
              Most clients start with a fixed-scope project and move to a support retainer
              after launch.
            </p>
          </div>
          <EngagementCards />
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section-dark-alt">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">PRINCIPLES</span>
              <h2>What you can expect from us.</h2>
            </div>
          </div>
          <div className="co-on-dark">
            <PrincipleGrid />
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
