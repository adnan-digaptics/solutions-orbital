import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  PenTool,
  BrainCircuit,
  ClipboardCheck,
  UserRound,
  MessagesSquare,
  CalendarCheck,
  Link2,
} from 'lucide-react';
import { teamDisciplines } from '@/lib/content';
import { CTA } from '@/components/ui';
import { Photo } from '@/components/photo';
import { CompanyHero, CompanyNav, CompanyExplore } from '@/components/company';

export const metadata = {
  title: 'Our Team',
  description: 'The engineering, product, AI and delivery disciplines behind Solutions Orbital.',
};

const disciplineIcons = [Code2, PenTool, BrainCircuit, ClipboardCheck];

const roles = [
  { t: 'Engineers', d: 'Build and test the product' },
  { t: 'Designer', d: 'Shapes flows and interfaces' },
  { t: 'Tester', d: 'Checks every milestone' },
  { t: 'You', d: 'Review on staging links' },
];

const workingWith = [
  { icon: UserRound, t: 'One point of contact', d: 'A project lead owns scope, schedule and communication from start to finish.' },
  { icon: MessagesSquare, t: 'Direct access', d: 'Talk to the engineers and designer building your product, not a middleman.' },
  { icon: CalendarCheck, t: 'Weekly check-ins', d: 'Short reviews of progress, priorities and decisions every week.' },
];

export default function Page() {
  return (
    <>
      <CompanyHero
        crumb="Our Team"
        kicker="OUR TEAM"
        title="Cross-functional teams"
        accent="that own the outcome."
        description="Every project is staffed with the mix of engineering, design and delivery skills it needs, working together from day one."
        photo="teamHero"
        cardLabel="Every project team includes"
        cardItems={['A project lead as your contact', 'Engineers and a designer', 'A tester on every milestone']}
      >
        <div className="hero-actions">
          <Link href="/get-a-consultation" className="button primary">
            Talk to the Team <ArrowUpRight size={16} />
          </Link>
          <Link href="/careers" className="button secondary">
            Join us <ArrowRight size={16} />
          </Link>
        </div>
      </CompanyHero>

      <CompanyNav active="/our-team" />

      {/* STRUCTURE */}
      <section className="section-light">
        <div className="wrap co-split co-split-rev">
          <div className="co-copy" data-reveal>
            <span className="eyebrow eyebrow-dark">HOW WE ARE ORGANISED</span>
            <h2>Small, senior-led teams.</h2>
            <p className="co-lead">
              You work directly with the people building your product. A project lead is
              your single point of contact, supported by engineers, a designer and a tester.
            </p>
            <div className="co-mini-list">
              {workingWith.map(({ icon: Icon, t, d }) => (
                <div key={t} className="co-mini">
                  <span className="in-challenge-icon">
                    <Icon size={18} />
                  </span>
                  <div>
                    <strong>{t}</strong>
                    <span>{d}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="co-org" data-reveal aria-label="Project team structure">
            <div className="co-org-lead">
              <span className="co-org-avatar">
                <Link2 size={20} />
              </span>
              <strong>Project lead</strong>
              <span>Your single point of contact</span>
            </div>
            <div className="co-org-lines" aria-hidden="true" />
            <div className="co-org-roles">
              {roles.map((r) => (
                <div key={r.t} className={`co-org-role${r.t === 'You' ? ' is-you' : ''}`}>
                  <strong>{r.t}</strong>
                  <span>{r.d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DISCIPLINES */}
      <section className="section-dark">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">DISCIPLINES</span>
              <h2>
                What the team <span className="gradient-text">covers.</span>
              </h2>
            </div>
            <p>Four disciplines that work together on every project, sized to the work.</p>
          </div>
          <div className="co-disciplines">
            {teamDisciplines.map((t, i) => {
              const Icon = disciplineIcons[i % disciplineIcons.length];
              return (
                <article key={t.title} className="co-discipline" data-reveal>
                  <div className="co-discipline-top">
                    <span className="in-solution-icon">
                      <Icon size={20} />
                    </span>
                    <span className="in-solution-num">0{i + 1}</span>
                  </div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <ul className="pf-features">
                    {t.tags.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHOTO BAND */}
      <section className="section-light">
        <div className="wrap co-photo-row" data-reveal>
          <Photo name="teamRowA" ratio="4 / 3" sizes="(max-width: 640px) 100vw, 33vw" />
          <Photo name="teamRowB" ratio="4 / 3" sizes="(max-width: 640px) 100vw, 33vw" />
          <Photo name="teamRowC" ratio="4 / 3" sizes="(max-width: 640px) 100vw, 33vw" />
        </div>
        <div className="wrap">
          <div className="so-custom co-join" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">CAREERS</span>
              <h2>Want to build with us?</h2>
              <p>
                We are always interested in engineers, designers and delivery professionals
                who care about craft and clear communication.
              </p>
            </div>
            <div className="so-custom-actions">
              <Link href="/careers" className="button primary">
                See Careers <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-light co-tight">
        <div className="wrap">
          <CompanyExplore exclude="/our-team" />
        </div>
      </section>

      <CTA />
    </>
  );
}
