'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Check, Cpu, Database, Globe, Server } from 'lucide-react';
import { services, serviceCategories } from '@/lib/content';
import { ServiceIcon } from './icons';

const filterTabs = ['All', ...serviceCategories.map((c) => c.name)] as const;

export function CapabilitiesExplorer() {
  const [filter, setFilter] = useState<(typeof filterTabs)[number]>('All');
  const visible =
    filter === 'All' ? services : services.filter((s) => s.category === filter);
  const [activeSlug, setActiveSlug] = useState<string>(services[0].slug);
  const detailRef = useRef<HTMLDivElement | null>(null);

  const active =
    visible.find((s) => s.slug === activeSlug) ?? visible[0] ?? services[0];

  useEffect(() => {
    if (!detailRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    gsap.fromTo(
      detailRef.current,
      { opacity: prefersReducedMotion ? 0.7 : 0.45, y: prefersReducedMotion ? 0 : 10 },
      {
        opacity: 1,
        y: 0,
        duration: prefersReducedMotion ? 0.2 : 0.32,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      }
    );
  }, [active.slug]);

  return (
    <div className="cap-explorer">
      <div className="cap-tabs" role="tablist" aria-label="Service categories">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={filter === tab}
            className={`cap-tab ${filter === tab ? 'is-active' : ''}`}
            onClick={() => {
              setFilter(tab);
              const nextList =
                tab === 'All' ? services : services.filter((s) => s.category === tab);
              if (nextList.length && !nextList.some((x) => x.slug === activeSlug)) {
                setActiveSlug(nextList[0].slug);
              }
            }}
          >
            {tab === 'All' ? `All Services (${services.length})` : tab}
          </button>
        ))}
      </div>

      <div className="cap-split">
        <div className="cap-list" role="list">
          {visible.map((s) => {
            const selected = s.slug === active.slug;
            return (
              <button
                key={s.slug}
                type="button"
                className={`cap-row ${selected ? 'is-selected' : ''}`}
                onMouseEnter={() => setActiveSlug(s.slug)}
                onClick={() => setActiveSlug(s.slug)}
              >
                <span className="cap-row-icon">
                  <ServiceIcon name={s.icon} size={18} />
                </span>
                <span className="cap-row-num">{s.tag.split('/')[0].trim()}</span>
                <span className="cap-row-title">{s.title}</span>
                <span className="cap-row-cat">{s.category}</span>
                <ArrowRight size={16} className="cap-row-arrow" />
              </button>
            );
          })}
        </div>

        <div ref={detailRef} className="cap-detail" aria-live="polite">
          <div className="cap-detail-top">
            <span className="service-icon">
              <ServiceIcon name={active.icon} size={22} />
            </span>
            <span className="micro">{active.tag}</span>
          </div>

          <h3>{active.title}</h3>
          <p className="cap-detail-desc">{active.description}</p>

          <div className="cap-detail-block">
            <span className="cap-detail-label">KEY DELIVERABLES</span>
            <ul className="cap-deliverables">
              {active.deliverables.map((item) => (
                <li key={item}>
                  <Check size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cap-outcome">
            <span className="cap-detail-label">BUSINESS IMPACT</span>
            <p>{active.outcome}</p>
          </div>

          <div className="cap-detail-actions">
            <Link href={`/services/${active.slug}`} className="button primary">
              Explore {active.title} <ArrowUpRight size={16} />
            </Link>
            <Link
              href={`/contact?service=${active.slug}`}
              className="button secondary"
            >
              Scope This Solution
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const architectureLayers = [
  {
    id: '01',
    name: 'Customer & Digital Channels',
    role: 'Web platforms, e-commerce storefronts, WhatsApp Business & client portals.',
    nodes: ['Next.js Web', 'Shopify / Commerce', 'WhatsApp API', 'Mobile Apps'],
    icon: Globe,
  },
  {
    id: '02',
    name: 'AI & Workflow Orchestration',
    role: 'Automated lead routing, LLM knowledge agents, approvals & event webhooks.',
    nodes: ['OpenAI Agents', 'n8n Orchestrator', 'Document Parsing', 'CRM Sync'],
    icon: Cpu,
  },
  {
    id: '03',
    name: 'Core Business & ERP Layer',
    role: 'Unified inventory, POS billing, HR, finance ledgers & real-time reporting.',
    nodes: ['Custom ERP', 'PostgreSQL / MongoDB', 'Inventory & POS', 'BI Dashboards'],
    icon: Database,
  },
  {
    id: '04',
    name: 'Cloud & Security Foundation',
    role: 'Containerized deployments, CI/CD pipelines, backups & 24/7 observability.',
    nodes: ['AWS & Azure', 'Docker Containers', 'Role-Based Access', 'Automated Backups'],
    icon: Server,
  },
] as const;

export function ArchitectureStack() {
  const [selectedId, setSelectedId] = useState<string>('02');

  return (
    <div className="arch-stack">
      {architectureLayers.map((layer) => {
        const Icon = layer.icon;
        const isOpen = layer.id === selectedId;
        return (
          <button
            key={layer.id}
            type="button"
            className={`arch-layer ${isOpen ? 'is-open' : ''}`}
            onClick={() => setSelectedId(layer.id)}
          >
            <div className="arch-layer-head">
              <span className="arch-layer-id">LAYER {layer.id}</span>
              <div className="arch-layer-title">
                <span className="arch-icon-box">
                  <Icon size={17} />
                </span>
                <strong>{layer.name}</strong>
              </div>
              <span className="arch-layer-status">
                {isOpen ? 'ACTIVE VIEW' : 'INSPECT'}
              </span>
            </div>
            <p className="arch-layer-role">{layer.role}</p>
            <div className="arch-layer-nodes">
              {layer.nodes.map((node) => (
                <span key={node} className="arch-node-pill">
                  {node}
                </span>
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}
