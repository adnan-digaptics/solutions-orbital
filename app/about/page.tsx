import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Code2, Smartphone, BrainCircuit, Cloud, Quote } from 'lucide-react';
import { services, industries } from '@/lib/content';
import { CTA } from '@/components/ui';
import { Photo } from '@/components/photo';
import { CompanyHero, CompanyNav, PrincipleGrid, CompanyExplore } from '@/components/company';

export const metadata = {
  title: 'About Us',
  description:
    'Solutions Orbital is a software development company in Pakistan building custom software, web and mobile apps, AI and automation for growing businesses.',
};

const pillars = [
  { icon: Code2, t: 'Custom software', d: 'Business systems, portals and SaaS built around your workflow.', href: '/services/custom-software-development' },
  { icon: Smartphone, t: 'Web & mobile', d: 'Fast websites, web apps and iOS and Android applications.', href: '/services/web-development' },
  { icon: BrainCircuit, t: 'AI & automation', d: 'Assistants, workflows and integrations that remove repetitive work.', href: '/services/ai-machine-learning' },
  { icon: Cloud, t: 'Cloud & support', d: 'Secure hosting, monitoring and ongoing maintenance after launch.', href: '/services/cloud-devops' },
];

export default function Page() {
  return (
    <>
      <CompanyHero
        crumb="About"
        kicker="ABOUT US"
        title="A software company built around"
        accent="clear scope and honest delivery."
        description="Solutions Orbital designs and builds custom software, digital products and business automation for companies across Pakistan."
        photo="aboutHero"
        cardLabel="What we stand for"
        cardItems={['Written scope before any build', 'Code and data you fully own', 'Direct access to engineers']}
      >
        <div className="hero-actions">
          <Link href="/get-a-consultation" className="button primary">
            Work With Us <ArrowUpRight size={16} />
          </Link>
          <Link href="/our-team" className="button secondary">
            Meet the team <ArrowRight size={16} />
          </Link>
        </div>
      </CompanyHero>

      <CompanyNav active="/about" />

      {/* WHO WE ARE */}
      <section className="section-light">
        <div className="wrap co-split">
          <div className="co-mosaic" data-reveal>
            <div className="co-mosaic-a">
              <Photo name="aboutMosaicA" ratio="4 / 5" sizes="(max-width: 960px) 60vw, 28vw" />
            </div>
            <div className="co-mosaic-b">
              <Photo name="aboutMosaicB" ratio="1 / 1" sizes="(max-width: 960px) 50vw, 22vw" />
            </div>
            <div className="co-mosaic-badge">
              <strong>{services.length}</strong>
              <span>services across {industries.length} industries</span>
            </div>
          </div>
          <div className="co-copy" data-reveal>
            <span className="eyebrow eyebrow-dark">WHO WE ARE</span>
            <h2>Engineers, designers and problem-solvers working as one team.</h2>
            <p className="co-lead">
              We started with a simple idea: businesses in Pakistan deserve software that is
              as well made as what international companies use, delivered with the clarity
              and responsiveness of a local partner.
            </p>
            <p>
              Our core business is software development. Around it we offer the supporting
              capabilities that make software work in practice: AI, process automation, CRM,
              cloud and digital marketing. We take on projects for startups, SMEs and
              established organisations.
            </p>
            <Link href="/our-approach" className="rs-all">
              How we work <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section-dark">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">WHAT WE DO</span>
              <h2>
                Software first, <span className="gradient-text">everything it needs around it.</span>
              </h2>
            </div>
            <Link href="/services" className="text-link">
              All {services.length} services <ArrowRight size={16} />
            </Link>
          </div>
          <div className="co-pillars">
            {pillars.map(({ icon: Icon, t, d, href }) => (
              <Link key={t} href={href} className="co-pillar" data-reveal>
                <span className="in-solution-icon">
                  <Icon size={20} />
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span className="co-pillar-more">
                  Learn more <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section-light">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">HOW WE WORK</span>
              <h2>Principles we hold ourselves to.</h2>
            </div>
            <p>These guide how we scope, build and support every project.</p>
          </div>
          <PrincipleGrid />
        </div>
      </section>

      {/* MISSION */}
      <section className="section-dark-alt">
        <div className="wrap">
          <div className="co-mission" data-reveal>
            <div className="co-mission-photo">
              <Photo name="aboutMission" ratio="4 / 3" sizes="(max-width: 960px) 100vw, 40vw" />
            </div>
            <div className="co-mission-copy">
              <span className="eyebrow">OUR MISSION</span>
              <Quote size={36} className="co-quote-icon" aria-hidden="true" />
              <h2>Help Pakistani businesses run on better software.</h2>
              <p>
                We want every client to finish a project with a system they understand, own
                and can grow, not a black box that depends on us. That is why we document our
                work, hand over our code and explain our decisions in plain language.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE */}
      <section className="section-light">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">EXPLORE</span>
              <h2>Get to know us better.</h2>
            </div>
          </div>
          <CompanyExplore exclude="/about" />
        </div>
      </section>

      <CTA />
    </>
  );
}
