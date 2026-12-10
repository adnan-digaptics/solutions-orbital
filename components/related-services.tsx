import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ServiceIcon, TechIcon } from '@/components/icons';

type RelatedItem = {
  slug: string;
  icon: string;
  title: string;
  tag: string;
  category: string;
  description: string;
  deliverables: readonly string[];
  technologies: readonly string[];
};

/** "Often combined with" block: full-width row of rich service cards. */
export function RelatedServices({
  items,
  kicker = 'RELATED SERVICES',
  title = 'Often combined with.',
  description = 'Services that pair naturally with this one, so a single team can cover the whole project.',
}: {
  items: readonly RelatedItem[];
  kicker?: string;
  title?: string;
  description?: string;
}) {
  return (
    <div className="rs">
      <div className="rs-head" data-reveal>
        <div>
          <span className="eyebrow eyebrow-dark">{kicker}</span>
          <h2>{title}</h2>
        </div>
        <div className="rs-head-side">
          <p>{description}</p>
          <Link href="/services" className="rs-all">
            View all services <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="rs-grid">
        {items.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="rs-card" data-reveal>
            <div className="rs-card-top">
              <span className="sd-card-icon">
                <ServiceIcon name={s.icon} size={22} />
              </span>
              <span className="sd-card-tag">{s.category === 'Core Services' ? 'CORE' : 'SPECIALIZED'}</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            {s.deliverables[0] && (
              <div className="rs-includes">
                <span>Includes</span>
                {s.deliverables[0]}
              </div>
            )}
            <div className="sd-card-foot">
              <div className="sd-card-stack">
                {s.technologies.slice(0, 4).map((t) => (
                  <span key={t} title={t}>
                    <TechIcon name={t} size={15} />
                  </span>
                ))}
              </div>
              <span className="rs-cta">
                Explore <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
