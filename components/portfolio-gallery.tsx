'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Visual } from '@/components/visuals';
import { TechIcon } from '@/components/icons';

export type PortfolioItem = {
  kind: string;
  type: string;
  title: string;
  text: string;
  stack: readonly string[];
  features: readonly string[];
  service: { slug: string; title: string };
};

export function PortfolioGallery({ items }: { items: readonly PortfolioItem[] }) {
  const types = ['All', ...Array.from(new Set(items.map((w) => w.type)))];
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? items : items.filter((w) => w.type === active);

  return (
    <>
      <div className="pf-filters" role="tablist" aria-label="Filter by project type">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={active === t}
            className={`sd-tab${active === t ? ' is-active' : ''}`}
            onClick={() => setActive(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className={`pf-grid${active === 'All' ? ' pf-grid-all' : ''}`}>
        {shown.map((w, i) => (
          <article key={w.title} className={`pf-card pf-${w.kind}`} style={{ animationDelay: `${i * 60}ms` }}>
            <div className="pf-stage">
              <div className="pf-glow" aria-hidden="true" />
              <div className="pf-frame">
                <div className="sw-chrome" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>{w.type.toLowerCase()}</span>
                </div>
                <div className="pf-frame-body">
                  <Visual kind={w.kind} />
                </div>
              </div>
              <span className="pf-type">{w.type}</span>
            </div>

            <div className="pf-body">
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <ul className="pf-features">
                {w.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="pf-foot">
                <div className="sd-card-stack">
                  {w.stack.map((t) => (
                    <span key={t} title={t}>
                      <TechIcon name={t} size={15} />
                    </span>
                  ))}
                </div>
                <Link href={`/services/${w.service.slug}`} className="pf-link">
                  {w.service.title} <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
