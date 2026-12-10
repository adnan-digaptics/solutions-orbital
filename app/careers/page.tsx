import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Server,
  Smartphone,
  PenTool,
  Cloud,
  ClipboardCheck,
  Briefcase,
  GraduationCap,
  MessageSquareText,
  Laptop,
  Send,
  FileSearch,
  MessagesSquare,
} from 'lucide-react';
import { careerAreas, careerValues } from '@/lib/content';
import { Photo } from '@/components/photo';
import { CompanyHero, CompanyNav, CompanyExplore } from '@/components/company';

export const metadata = {
  title: 'Careers',
  description:
    'Join Solutions Orbital. We are always interested in engineers, designers and delivery professionals in Pakistan.',
};

const areaIcons = [Monitor, Server, Smartphone, PenTool, Cloud, ClipboardCheck];
const valueIcons = [Briefcase, GraduationCap, MessageSquareText, Laptop];

const steps = [
  { icon: Send, t: 'Introduce yourself', d: 'Send your profile, portfolio or GitHub and the area you are interested in.' },
  { icon: FileSearch, t: 'We review', d: 'We read every introduction and reply when there is a relevant fit.' },
  { icon: MessagesSquare, t: 'Conversation', d: 'A friendly talk with the team about your work and how we build.' },
];

export default function Page() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const applyHref = email ? `mailto:${email}?subject=${encodeURIComponent('Career enquiry')}` : '/contact';

  return (
    <>
      <CompanyHero
        crumb="Careers"
        kicker="CAREERS"
        title="Build software"
        accent="that businesses depend on."
        description="We hire carefully and grow steadily. If you care about craft and clear communication, we would like to hear from you."
        photo="careersHero"
        cardLabel={`We hire across ${careerAreas.length} areas`}
        cardItems={['Engineering: web, backend and mobile', 'Design, DevOps and delivery', 'Introductions welcome any time']}
      >
        <div className="hero-actions">
          <a href={applyHref} className="button primary">
            Send Your Profile <ArrowUpRight size={16} />
          </a>
          <a href="#areas" className="button secondary">
            Where you could fit <ArrowRight size={16} />
          </a>
        </div>
      </CompanyHero>

      <CompanyNav active="/careers" />

      {/* AREAS */}
      <section className="section-light sv-anchor" id="areas">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">AREAS WE HIRE IN</span>
              <h2>Where you could fit.</h2>
            </div>
            <p>
              There may not be an open position at this moment. Introduce yourself and we
              will keep you in mind.
            </p>
          </div>
          <div className="cr-areas">
            {careerAreas.map((a, i) => {
              const Icon = areaIcons[i % areaIcons.length];
              return (
                <article key={a.title} className="sv-cap" data-reveal>
                  <div className="sv-cap-top">
                    <span className="sd-card-icon">
                      <Icon size={20} />
                    </span>
                    <span className="sv-cap-num">0{i + 1}</span>
                  </div>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="section-dark">
        <div className="wrap co-split">
          <div className="co-mosaic co-mosaic-dark" data-reveal>
            <div className="co-mosaic-a">
              <Photo name="careersMosaicA" ratio="4 / 5" sizes="(max-width: 960px) 60vw, 28vw" />
            </div>
            <div className="co-mosaic-b">
              <Photo name="careersMosaicB" ratio="1 / 1" sizes="(max-width: 960px) 50vw, 22vw" />
            </div>
          </div>
          <div data-reveal>
            <span className="eyebrow">WORKING HERE</span>
            <h2 className="cr-title">
              What we <span className="gradient-text">offer.</span>
            </h2>
            <div className="cr-values">
              {careerValues.map((v, i) => {
                const Icon = valueIcons[i % valueIcons.length];
                return (
                  <div key={v} className="cr-value">
                    <span className="in-solution-icon">
                      <Icon size={18} />
                    </span>
                    <span>{v}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO APPLY */}
      <section className="section-dark-alt">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">HOW TO APPLY</span>
              <h2>Three simple steps.</h2>
            </div>
          </div>
          <ol className="sv-timeline cr-steps">
            {steps.map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="sv-step" data-reveal>
                <span className="sv-step-dot">
                  <Icon size={18} />
                </span>
                <span className="sv-step-phase">STEP 0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <div className="em-help cs-ref" data-reveal>
            <div className="cs-ref-icon">
              <Send size={32} />
            </div>
            <div className="em-help-copy">
              <span className="eyebrow">READY?</span>
              <h3>Tell us what you build best.</h3>
              <p>Share your profile and the kind of work you want to do. We read every message.</p>
              <div className="em-help-actions">
                <a href={applyHref} className="button primary">
                  Send Your Profile <ArrowUpRight size={16} />
                </a>
                <Link href="/our-team" className="text-link">
                  Meet the team <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">EXPLORE</span>
              <h2>Get to know us.</h2>
            </div>
          </div>
          <CompanyExplore exclude="/careers" />
        </div>
      </section>
    </>
  );
}
