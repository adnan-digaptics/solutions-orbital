import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Hammer,
  ChartLine,
  BadgeCheck,
  EyeOff,
  Scale,
  PhoneCall,
} from 'lucide-react';
import { caseStudyFramework } from '@/lib/content';
import { CTA } from '@/components/ui';
import { CompanyNav } from '@/components/company';

export const metadata = {
  title: 'Case Studies',
  description:
    'How Solutions Orbital documents client projects: context, approach, delivery and measured results, published with client consent.',
};

const stepIcons = [Building2, Compass, Hammer, ChartLine];

const commitments = [
  { icon: BadgeCheck, t: 'Consent first', d: 'No client names, screenshots or numbers without written permission.' },
  { icon: Scale, t: 'Verifiable claims', d: 'Results are specific and measured against a baseline the client agrees with.' },
  { icon: EyeOff, t: 'Privacy protected', d: 'Sensitive data is removed or anonymised before anything is published.' },
];

export default function Page() {
  return (
    <>
      <section className="sv-hero">
        <div className="wrap sv-hero-grid">
          <div className="sv-hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / Case Studies
            </nav>
            <span className="eyebrow">CASE STUDIES</span>
            <h1>
              Results, published <span className="gradient-text">with the client’s consent.</span>
            </h1>
            <p>
              We do not publish client names, screenshots or numbers without written
              permission. Full case studies will appear here as clients approve them.
            </p>
            <div className="hero-actions">
              <Link href="/get-a-consultation" className="button primary">
                Request a Reference Call <ArrowUpRight size={16} />
              </Link>
              <Link href="/portfolio" className="button secondary">
                View project types <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="cs-doc" aria-hidden="true">
            <div className="sw-chrome">
              <i />
              <i />
              <i />
              <span>case study template</span>
            </div>
            <div className="cs-doc-body">
              <span className="cs-doc-tag">Awaiting client approval</span>
              <div className="cs-doc-title" />
              <div className="cs-doc-line w80" />
              <div className="cs-doc-line w60" />
              <div className="cs-doc-sections">
                {caseStudyFramework.map((f) => (
                  <div key={f.step} className="cs-doc-section">
                    <span>{f.step}</span>
                    <strong>{f.title}</strong>
                    <div className="cs-doc-line w90" />
                    <div className="cs-doc-line w70" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CompanyNav active="/case-studies" />

      {/* FORMAT */}
      <section className="section-light">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">OUR FORMAT</span>
              <h2>What every case study will cover.</h2>
            </div>
            <p>A consistent structure keeps claims specific, verifiable and honest.</p>
          </div>
          <div className="cs-steps">
            {caseStudyFramework.map((f, i) => {
              const Icon = stepIcons[i % stepIcons.length];
              return (
                <article key={f.step} className="sv-cap cs-step" data-reveal>
                  <div className="sv-cap-top">
                    <span className="sd-card-icon">
                      <Icon size={20} />
                    </span>
                    <span className="sv-cap-num">{f.step}</span>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMITMENTS */}
      <section className="section-dark">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">OUR COMMITMENT</span>
              <h2>
                No borrowed logos. <span className="gradient-text">No invented numbers.</span>
              </h2>
            </div>
            <p>Trust is earned with evidence you can check, so we hold our own claims to that standard.</p>
          </div>
          <div className="cs-commit">
            {commitments.map(({ icon: Icon, t, d }) => (
              <div key={t} className="co-pillar" data-reveal>
                <span className="in-solution-icon">
                  <Icon size={20} />
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>

          <div className="em-help cs-ref" data-reveal>
            <div className="cs-ref-icon">
              <PhoneCall size={34} />
            </div>
            <div className="em-help-copy">
              <span className="eyebrow">EVALUATING US?</span>
              <h3>Ask for references or a walkthrough.</h3>
              <p>
                We are happy to discuss relevant experience and, where a client agrees,
                arrange a reference call during your evaluation.
              </p>
              <div className="em-help-actions">
                <Link href="/get-a-consultation" className="button primary">
                  Talk to Us <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
