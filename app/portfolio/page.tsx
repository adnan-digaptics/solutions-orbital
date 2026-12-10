import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  FileCode2,
  BookOpenCheck,
  MonitorCheck,
  Activity,
  Info,
} from 'lucide-react';
import { Visual } from '@/components/visuals';
import { CTA } from '@/components/ui';
import { caseStudyFramework } from '@/lib/content';
import { PortfolioGallery, type PortfolioItem } from '@/components/portfolio-gallery';

export const metadata = {
  title: 'Portfolio',
  description:
    'The kinds of products Solutions Orbital designs and builds: web platforms, mobile apps, dashboards, e-commerce, AI assistants and cloud systems.',
};

const work: PortfolioItem[] = [
  {
    kind: 'dashboard',
    type: 'Web platform',
    title: 'Operations and reporting dashboards',
    text: 'Role-based dashboards that bring sales, stock and finance into one view for management.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    features: ['Role-based access', 'Branch-level views', 'Scheduled reports'],
    service: { slug: 'enterprise-software-development', title: 'Enterprise Software' },
  },
  {
    kind: 'mobile',
    type: 'Mobile app',
    title: 'Customer and field-team apps',
    text: 'Cross-platform apps with sign-in, notifications, offline support and an admin panel.',
    stack: ['React Native', 'Firebase', 'Node.js'],
    features: ['iOS and Android', 'Push notifications', 'Offline mode'],
    service: { slug: 'mobile-app-development', title: 'Mobile Apps' },
  },
  {
    kind: 'commerce',
    type: 'E-commerce',
    title: 'Stores connected to stock and couriers',
    text: 'Storefronts with local payment options, COD flows and automated dispatch updates.',
    stack: ['Shopify', 'WooCommerce', 'Node.js'],
    features: ['Local payments and COD', 'Courier integration', 'Stock sync'],
    service: { slug: 'ecommerce-development', title: 'E-commerce' },
  },
  {
    kind: 'chat',
    type: 'AI assistant',
    title: 'Knowledge assistants with human handover',
    text: 'Assistants answering from company documents, qualifying leads and escalating when unsure.',
    stack: ['Python', 'OpenAI', 'LangChain'],
    features: ['Source-cited answers', 'Lead qualification', 'Human escalation'],
    service: { slug: 'ai-agents-chatbots', title: 'AI Agents' },
  },
  {
    kind: 'workflow',
    type: 'Automation',
    title: 'Lead routing and follow-up workflows',
    text: 'Forms, CRM and WhatsApp steps connected, with alerts and run history.',
    stack: ['n8n', 'WhatsApp Business API', 'PostgreSQL'],
    features: ['Instant routing', 'WhatsApp follow-ups', 'Run history'],
    service: { slug: 'business-process-automation', title: 'Automation' },
  },
  {
    kind: 'cloud',
    type: 'Cloud',
    title: 'Containerised, monitored hosting',
    text: 'Automated deployment pipelines, observability and recoverable backups.',
    stack: ['Docker', 'AWS', 'GitHub Actions'],
    features: ['CI/CD pipelines', 'Monitoring and alerts', 'Tested backups'],
    service: { slug: 'cloud-devops', title: 'Cloud & DevOps' },
  },
];

const shipsWith = [
  { icon: FileCode2, t: 'Full source code', d: 'Repository access and full ownership on delivery.' },
  { icon: MonitorCheck, t: 'Staging environment', d: 'Review every milestone on a live link.' },
  { icon: BookOpenCheck, t: 'Documentation', d: 'Setup, architecture and hand-over notes.' },
  { icon: Activity, t: 'Monitoring', d: 'Uptime and error alerts configured at launch.' },
];

export default function Page() {
  return (
    <>
      {/* HERO */}
      <section className="sv-hero pf-hero">
        <div className="wrap sv-hero-grid">
          <div className="sv-hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / Portfolio
            </nav>
            <span className="eyebrow">PORTFOLIO</span>
            <h1>
              The kinds of products <span className="gradient-text">we design and build.</span>
            </h1>
            <p>
              Dashboards, mobile apps, stores, AI assistants, automations and cloud
              platforms. Explore the project types we deliver for businesses across Pakistan.
            </p>
            <div className="hero-actions">
              <a href="#work" className="button primary">
                View Project Types <ArrowRight size={16} />
              </a>
              <Link href="/get-a-consultation" className="button secondary">
                Start a Project <ArrowUpRight size={16} />
              </Link>
            </div>
            <p className="pf-disclaimer">
              <Info size={15} /> Interfaces are original illustrations with placeholder data.
              Client work is published only with written consent.
            </p>
          </div>

          <div className="pf-collage" aria-hidden="true">
            <div className="pf-collage-main">
              <div className="sw-chrome">
                <i />
                <i />
                <i />
                <span>operations dashboard</span>
              </div>
              <div className="pf-collage-body">
                <Visual kind="dashboard" />
              </div>
            </div>
            <div className="pf-collage-chat">
              <Visual kind="chat" />
            </div>
            <div className="pf-collage-badge">
              <strong>6</strong>
              <span>project types</span>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section-dark sv-anchor" id="work">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">PROJECT TYPES</span>
              <h2>
                Representative <span className="gradient-text">work.</span>
              </h2>
            </div>
            <p>Filter by project type. Each one links to the service that delivers it.</p>
          </div>
          <PortfolioGallery items={work} />
        </div>
      </section>

      {/* SHIPS WITH */}
      <section className="section-light">
        <div className="wrap">
          <div className="sv-head sv-head-split" data-reveal>
            <div>
              <span className="eyebrow eyebrow-dark">EVERY PROJECT SHIPS WITH</span>
              <h2>More than screens.</h2>
            </div>
            <p>Whatever we build, you receive the pieces that keep it running after launch.</p>
          </div>
          <div className="pf-ships">
            {shipsWith.map(({ icon: Icon, t, d }) => (
              <div key={t} className="pf-ship" data-reveal>
                <span className="pf-ship-icon">
                  <Icon size={22} strokeWidth={1.7} />
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY FRAMEWORK */}
      <section className="section-dark-alt">
        <div className="wrap">
          <div className="sv-head sv-head-split in-head-dark" data-reveal>
            <div>
              <span className="eyebrow">CASE STUDIES</span>
              <h2>How we document client work.</h2>
            </div>
            <Link href="/case-studies" className="text-link">
              Case study approach <ArrowRight size={16} />
            </Link>
          </div>
          <ol className="sv-timeline">
            {caseStudyFramework.map((f, i) => (
              <li key={f.step} className="sv-step" data-reveal>
                <span className="sv-step-dot">{i + 1}</span>
                <span className="sv-step-phase">STEP {f.step}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTA />
    </>
  );
}
