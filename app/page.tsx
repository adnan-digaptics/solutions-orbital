import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  FileCheck2,
  Check,
  X,
  ScanSearch,
  Cable,
  Workflow,
  BarChart3,
} from 'lucide-react';
import {
  faqs,
  industries,
  principles,
  process,
  solutionBundles,
  techGroups,
  technologies,
} from '@/lib/content';
import { CTA, IndustryCard, SectionHeading } from '@/components/ui';
import { FAQ } from '@/components/site';
import { OrbitalHero } from '@/components/orbital-hero-lazy';
import { ArchitectureStack, CapabilitiesExplorer } from '@/components/home-interactive';
import { TechIcon } from '@/components/icons';
import { Visual } from '@/components/visuals';
import { Photo } from '@/components/photo';
import { withBase } from '@/lib/base-path';
import { EngagementCards } from '@/components/company';

const roadmap = [
  {
    n: '01',
    t: 'Assess',
    icon: ScanSearch,
    d: 'Map your processes, tools and data to find where time and money are lost.',
    out: 'Process map and priority list',
  },
  {
    n: '02',
    t: 'Connect',
    icon: Cable,
    d: 'Link web, CRM, accounting and messaging so information flows once, not five times.',
    out: 'Integrated CRM, web and finance',
  },
  {
    n: '03',
    t: 'Automate',
    icon: Workflow,
    d: 'Remove repetitive steps with workflows, approvals and alerts.',
    out: 'Workflows, approvals and alerts',
  },
  {
    n: '04',
    t: 'Measure',
    icon: BarChart3,
    d: 'Track results with dashboards and improve in short, planned cycles.',
    out: 'Live dashboards and review cycle',
  },
];

const transformBefore = [
  'Spreadsheets emailed between teams',
  'Enquiries lost across WhatsApp and email',
  'Orders re-typed into accounting',
  'Reports built by hand at month-end',
];

const transformAfter = [
  'One shared source of customer data',
  'Every enquiry routed into the CRM',
  'Invoices and stock synced automatically',
  'Live dashboards for daily decisions',
];

export default function Home() {
  const marqueeList = [...technologies, ...technologies];

  return (
    <>
      {/* HERO */}
      <section className="hero-section">
        <div className="hero-bg-grid" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="pulse-dot" />
              SOFTWARE DEVELOPMENT COMPANY · PAKISTAN
            </span>
            <h1>
              We Engineer Software.{' '}
              <span className="gradient-text">You Build the Future.</span>
            </h1>
            <p className="hero-desc">
              Solutions Orbital designs, develops, and scales custom software, digital
              products, and intelligent business solutions for ambitious companies
              across Pakistan.
            </p>
            <div className="hero-actions">
              <Link className="button primary" href="/get-a-consultation">
                Get a Consultation <ArrowUpRight size={18} />
              </Link>
              <Link className="button secondary" href="/services">
                Explore Services <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="hero-visual-open">
            <OrbitalHero />
          </div>
        </div>

        <div className="wrap hero-hud-bar">
          <div className="hero-hud-item">
            <strong>Custom Software</strong>
            <span>Web, mobile, SaaS &amp; enterprise systems</span>
          </div>
          <div className="hero-hud-item">
            <strong>AI &amp; Automation</strong>
            <span>Assistants, workflows &amp; integrations</span>
          </div>
          <div className="hero-hud-item">
            <strong>CRM &amp; ERP</strong>
            <span>Sales, inventory, billing &amp; reporting</span>
          </div>
          <div className="hero-hud-item">
            <strong>Cloud &amp; Support</strong>
            <span>Deployment, monitoring &amp; maintenance</span>
          </div>
        </div>
      </section>

      {/* TECH MARQUEE */}
      <section className="tech-ecosystem" aria-label="Technologies we build with">
        <div className="wrap tech-eco-top">
          <span className="eyebrow">BUILT WITH</span>
          <p>Frameworks, platforms and cloud services our engineers use every day.</p>
        </div>
        <div className="wrap tech-marquee-wrap">
          <div className="tech-marquee-track">
            {marqueeList.map((tech, idx) => (
              <div key={`${tech.name}-${idx}`} className="tech-wordmark" aria-hidden={idx >= technologies.length}>
                <span className="tech-icon-box">
                  <TechIcon name={tech.name} size={17} />
                </span>
                <div>
                  <strong>{tech.name}</strong>
                  <span>{tech.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="section-light">
        <div className="wrap about-spread">
          <div className="about-copy" data-reveal>
            <span className="eyebrow eyebrow-dark">01 / ABOUT SOLUTIONS ORBITAL</span>
            <h2>A software partner for businesses that want to grow without chaos.</h2>
            <p className="about-lead">
              We build the software that runs your business: websites, apps, internal
              systems and the integrations between them.
            </p>
            <p className="about-body">
              Before writing code we learn how your business works. Then we design and
              deliver software that your team actually likes using, and that you fully
              own once it ships.
            </p>

            <div className="about-spec-list">
              <div className="about-spec-item">
                <span className="about-spec-icon">
                  <Compass size={17} />
                </span>
                <strong>Plan first</strong>
                <span>Clear scope and architecture before development starts.</span>
              </div>
              <div className="about-spec-item">
                <span className="about-spec-icon">
                  <Code2 size={17} />
                </span>
                <strong>Full-stack team</strong>
                <span>Design, engineering, cloud and support under one roof.</span>
              </div>
              <div className="about-spec-item">
                <span className="about-spec-icon">
                  <FileCheck2 size={17} />
                </span>
                <strong>Written scope</strong>
                <span>Milestones and prices in PKR agreed upfront.</span>
              </div>
            </div>

            <Link href="/about" className="button light-outline">
              About Our Company <ArrowRight size={16} />
            </Link>
          </div>

          <div className="about-photo-wrap" data-reveal>
            <div className="about-image-frame">
              <Image
                src={withBase('/images/engineering-team.jpg')}
                alt="A software team reviewing system architecture on a wall display in a modern office"
                width={1280}
                height={720}
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="about-caption">
              <strong>Product and engineering sessions</strong>
              <span>Every project starts with the whole team in the room</span>
            </div>
          </div>
        </div>
      </section>

      {/* CORE SERVICES */}
      <section className="section-dark" id="services">
        <div className="wrap">
          <SectionHeading
            kicker="02 / SERVICES"
            title="Software development, and everything around it."
            description="Browse our core services and specialist practices. Select one to see what you receive and the outcome it aims for."
          />
          <CapabilitiesExplorer />
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="section-light" id="technologies">
        <div className="wrap">
          <SectionHeading
            light
            kicker="03 / TECHNOLOGIES"
            title="A modern stack, chosen for maintainability."
            description="We recommend the smallest set of tools that does the job well, so your system stays easy to support."
          />
          <div className="tech-groups compact">
            {techGroups.slice(0, 6).map((g) => (
              <section key={g.name} className="tech-group" data-reveal>
                <h3>{g.name}</h3>
                <ul>
                  {g.items.slice(0, 5).map((i) => (
                    <li key={i}>
                      <TechIcon name={i} size={15} /> {i}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link href="/technologies" className="text-link text-link-dark">
              See the full technology stack <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* AI & AUTOMATION */}
      <section className="section-dark-alt">
        <div className="wrap solution-row">
          <div className="solution-copy" data-reveal>
            <span className="eyebrow">04 / AI &amp; AUTOMATION</span>
            <h2>
              Let software handle the repetitive work.{' '}
              <span className="gradient-text">Keep people for the rest.</span>
            </h2>
            <p>
              We use AI and automation where they clearly help: answering routine
              questions, routing leads, processing documents and keeping systems in
              sync. Every project starts with one measurable task.
            </p>
            <ul className="check-list">
              <li><Check size={17} /> Assistants that answer from your own documents</li>
              <li><Check size={17} /> WhatsApp, CRM and email workflows with alerts</li>
              <li><Check size={17} /> Human review wherever the stakes are high</li>
            </ul>
            <div className="solution-links">
              <Link href="/services/ai-machine-learning" className="text-link">
                AI &amp; Machine Learning <ArrowRight size={14} />
              </Link>
              <Link href="/services/business-process-automation" className="text-link">
                Process Automation <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div data-reveal>
            <Visual kind="chat" />
          </div>
        </div>
      </section>

      {/* DIGITAL TRANSFORMATION */}
      <section className="section-light dx-section">
        <div className="wrap">
          <div className="dx-top">
            <div className="dx-intro" data-reveal>
              <span className="eyebrow eyebrow-dark">05 / DIGITAL TRANSFORMATION</span>
              <h2>
                A practical path from scattered tools to{' '}
                <span className="dx-highlight">one connected system.</span>
              </h2>
              <p>
                Transformation does not need a huge programme. It works best in small,
                measured steps that each pay for themselves before the next begins.
              </p>

              <div className="dx-compare">
                <div className="dx-col dx-before">
                  <span className="dx-col-label">Before</span>
                  <ul>
                    {transformBefore.map((t) => (
                      <li key={t}>
                        <X size={14} strokeWidth={2.4} /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="dx-col dx-after">
                  <span className="dx-col-label">After</span>
                  <ul>
                    {transformAfter.map((t) => (
                      <li key={t}>
                        <Check size={14} strokeWidth={2.6} /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link href="/get-a-consultation" className="button primary dx-cta">
                Plan Your Roadmap <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="dx-media" data-reveal>
              <Photo
                name="planning"
                ratio="4 / 5"
                sizes="(max-width: 960px) 100vw, 46vw"
              />
              <div className="dx-float">
                <span className="dx-float-label">Engagement shape</span>
                <strong>Start small, prove value, then scale</strong>
                <div className="dx-float-steps">
                  {roadmap.map((r) => (
                    <span key={r.n}>{r.t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <ol className="dx-roadmap">
            {roadmap.map((r) => {
              const Icon = r.icon;
              return (
                <li key={r.n} className="dx-step" data-reveal>
                  <div className="dx-step-head">
                    <span className="dx-step-icon">
                      <Icon size={22} strokeWidth={1.7} />
                    </span>
                    <span className="dx-step-num">STEP {r.n}</span>
                  </div>
                  <h3>{r.t}</h3>
                  <p>{r.d}</p>
                  <div className="dx-step-out">
                    <span>Deliverable</span>
                    {r.out}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section-dark">
        <div className="wrap">
          <SectionHeading
            kicker="06 / INDUSTRIES"
            title="Experience across the sectors that drive Pakistan’s economy."
            description="Software that respects how each industry actually operates."
          />
          <div className="industry-grid dark-grid">
            {industries.map((ind) => (
              <IndustryCard key={ind.slug} s={ind} />
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM BUSINESS SOFTWARE */}
      <section className="section-dark-alt">
        <div className="wrap advantage-split">
          <div className="feature-copy" data-reveal>
            <span className="eyebrow">07 / CUSTOM BUSINESS SOFTWARE</span>
            <h2>
              Four layers, one{' '}
              <span className="gradient-text">connected system.</span>
            </h2>
            <p>
              Most companies run channels, workflows, core data and infrastructure as
              separate islands. We design them as one architecture so information
              flows, and problems are easy to find.
            </p>
            <div className="feature-list">
              <span><CheckCircle2 size={18} /> Lead capture and CRM routing that never drops an enquiry</span>
              <span><CheckCircle2 size={18} /> ERP, POS and e-commerce kept in sync</span>
              <span><CheckCircle2 size={18} /> Secure access, backups and monitoring built in</span>
            </div>
            <Link href="/services/custom-software-development" className="text-link">
              Custom Software Development <ArrowRight size={16} />
            </Link>
          </div>
          <div data-reveal>
            <ArchitectureStack />
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section-light sw-section">
        <div className="wrap">
          <div className="sw-head" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">08 / FEATURED WORK</span>
              <h2>
                Representative solutions <span className="dx-highlight">we build.</span>
              </h2>
            </div>
            <div className="sw-head-side">
              <p>
                Proven system patterns we design, build and support, each combining web,
                data, automation and AI to fix a specific business problem.
              </p>
              <Link href="/solutions" className="button primary">
                Explore All Solutions <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="sw-grid">
            {solutionBundles.slice(0, 6).map((b, i) => (
              <article key={b.slug} className={`sw-card ${i === 0 ? 'sw-feature' : ''}`} data-reveal>
                <Link href={`/solutions#${b.slug}`} className="sw-link" aria-label={`${b.title}: view solution`} />
                <div className="sw-visual">
                  <div className="sw-chrome" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{b.slug.replace(/-/g, ' ')}</span>
                  </div>
                  <div className="sw-visual-body">
                    <Visual kind={b.visual} />
                  </div>
                </div>
                <div className="sw-body">
                  <div className="sw-meta">
                    <span className="sw-tag">{b.tag}</span>
                    <span className="sw-index">0{i + 1}</span>
                  </div>
                  <h3>{b.title}</h3>
                  <p>{b.summary}</p>
                  {i === 0 && (
                    <ul className="sw-outcomes">
                      {b.outcomes.map((o) => (
                        <li key={o}>
                          <Check size={14} strokeWidth={2.6} /> {o}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="sw-foot">
                    <div className="sw-stack" aria-label="Technology stack">
                      {b.stack.map((t) => (
                        <span key={t} className="sw-chip" title={t}>
                          <TechIcon name={t} size={14} />
                          {i === 0 && <em>{t}</em>}
                        </span>
                      ))}
                    </div>
                    <span className="sw-arrow" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="sw-note">
            Interfaces shown are illustrative and use placeholder data. Client work is
            published only with written permission.{' '}
            <Link href="/portfolio">View portfolio</Link>
          </p>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section-dark">
        <div className="wrap">
          <SectionHeading
            kicker="09 / WHY SOLUTIONS ORBITAL"
            title="Why companies choose to build with us."
          />
          <div className="photo-pair" style={{ marginBottom: 'clamp(32px, 4vw, 56px)' }} data-reveal>
            <Photo name="team" ratio="16 / 10" sizes="(max-width: 900px) 100vw, 50vw" caption="Engineers and designers build together from day one" />
            <Photo name="code" ratio="16 / 10" sizes="(max-width: 900px) 100vw, 50vw" caption="Clean, reviewed, documented code you own" />
          </div>
          <div className="principle-grid">
            {principles.map((p, i) => (
              <article key={p.title} className="principle" data-reveal>
                <span className="principle-num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section className="section-dark-alt">
        <div className="wrap">
          <SectionHeading
            kicker="10 / METHODOLOGY"
            title="From first call to launch, in four clear phases."
            description="You see progress every sprint and approve each milestone."
          />
          <div className="photo-band" style={{ marginTop: 0, marginBottom: 'clamp(28px, 3.5vw, 44px)' }} data-reveal>
            <Photo name="workspace" ratio="21 / 7" caption="Short sprints, weekly check-ins, a staging link you can open" />
          </div>
          <div className="process-grid">
            {process.map((p) => (
              <article className="process-card" key={p.title} data-reveal>
                <span className="process-num">{p.phase}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="section-light em-section">
        <div className="wrap">
          <div className="em-head" data-reveal>
            <span className="eyebrow eyebrow-dark">11 / ENGAGEMENT MODELS</span>
            <h2>
              Work with us the way <span className="dx-highlight">that suits you.</span>
            </h2>
            <p>
              Three clear ways to engage, each with written terms, direct access to the
              engineers doing the work and no lock-in on your code.
            </p>
          </div>

          <EngagementCards />

          <div className="em-help" data-reveal>
            <div className="em-help-photo">
              <Photo name="meeting" ratio="16 / 10" sizes="(max-width: 960px) 100vw, 40vw" />
            </div>
            <div className="em-help-copy">
              <span className="eyebrow">NOT SURE WHICH FITS?</span>
              <h3>Start with a free discovery call.</h3>
              <p>
                Tell us about the project and your constraints. We will recommend the model
                that keeps cost predictable and delivery on track, and you can switch as
                your needs change.
              </p>
              <div className="em-help-actions">
                <Link href="/get-a-consultation" className="button primary">
                  Book a Discovery Call <ArrowUpRight size={16} />
                </Link>
                <Link href="/our-approach" className="text-link">
                  How we work <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-dark-alt">
        <div className="wrap faq-section">
          <div className="faq-intro" data-reveal>
            <span className="eyebrow">12 / FAQ</span>
            <h2>Good to know.</h2>
            <p>Straight answers on scope, pricing, ownership and support.</p>
            <Link href="/contact" className="text-link">
              Ask us a question <ArrowRight size={15} />
            </Link>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <CTA />
    </>
  );
}
