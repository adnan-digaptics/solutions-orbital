'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ServiceIcon, TechIcon } from '@/components/icons';

export type DirectoryService = {
  slug: string;
  icon: string;
  title: string;
  tag: string;
  category: string;
  description: string;
  technologies: readonly string[];
};

export function ServicesDirectory({
  items,
  categories,
}: {
  items: DirectoryService[];
  categories: readonly string[];
}) {
  const [cat, setCat] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((s) => {
      if (cat !== 'All' && s.category !== cat) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, cat, query]);

  const tabs = ['All', ...categories];

  return (
    <div className="sd">
      <div className="sd-toolbar">
        <div className="sd-tabs" role="tablist" aria-label="Filter services by category">
          {tabs.map((t) => {
            const count = t === 'All' ? items.length : items.filter((s) => s.category === t).length;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={cat === t}
                className={`sd-tab${cat === t ? ' is-active' : ''}`}
                onClick={() => setCat(t)}
              >
                {t} <span>{count}</span>
              </button>
            );
          })}
        </div>
        <label className="sd-search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services or technologies"
            aria-label="Search services or technologies"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={15} />
            </button>
          )}
        </label>
      </div>

      <p className="sd-count" aria-live="polite">
        Showing {filtered.length} of {items.length} services
      </p>

      {filtered.length > 0 ? (
        <div className="sd-grid">
          {filtered.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="sd-card">
              <div className="sd-card-top">
                <span className="sd-card-icon">
                  <ServiceIcon name={s.icon} size={22} />
                </span>
                <span className="sd-card-tag">{s.tag}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <div className="sd-card-foot">
                <div className="sd-card-stack">
                  {s.technologies.slice(0, 4).map((t) => (
                    <span key={t} title={t}>
                      <TechIcon name={t} size={15} />
                    </span>
                  ))}
                </div>
                <span className="sd-card-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="sd-empty">
          <strong>No services match “{query}”.</strong>
          <span>Try another term, or tell us what you need and we will point you in the right direction.</span>
          <Link href="/get-a-consultation" className="button primary">
            Ask Our Team <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
