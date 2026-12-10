import {
  BrainCircuit,
  Workflow,
  Code2,
  Layers3,
  TrendingUp,
  Cloud,
  PenTool,
  BarChart3,
  ShoppingBag,
  Factory,
  Building2,
  HeartPulse,
  GraduationCap,
  BriefcaseBusiness,
  Orbit,
  Atom,
  Server,
  Terminal,
  Database,
  Container,
  Globe,
  Smartphone,
  Truck,
  Landmark,
  BedDouble,
  Rocket,
  Bell,
  Search,
  ArrowLeftRight,
  LayoutTemplate,
} from 'lucide-react';
import { brandLogos, brandMonograms } from '@/lib/brand-logos';
import { withBase } from '@/lib/base-path';

const icons = {
  brain: BrainCircuit,
  workflow: Workflow,
  code: Code2,
  layers: Layers3,
  growth: TrendingUp,
  cloud: Cloud,
  design: PenTool,
  data: BarChart3,
  shop: ShoppingBag,
  factory: Factory,
  building: Building2,
  health: HeartPulse,
  education: GraduationCap,
  briefcase: BriefcaseBusiness,
  globe: Globe,
  mobile: Smartphone,
  server: Server,
  truck: Truck,
  bank: Landmark,
  hotel: BedDouble,
  rocket: Rocket,
};

export function ServiceIcon({ name, size = 25 }: { name: string; size?: number }) {
  const Icon = icons[name as keyof typeof icons] || Orbit;
  return <Icon size={size} strokeWidth={1.65} />;
}

const genericTechIcons = {
  REST: ArrowLeftRight,
  'Push notifications': Bell,
  'Vector search': Search,
  'Headless CMS': LayoutTemplate,
  Python: Terminal,
  Docker: Container,
  PostgreSQL: Database,
  Server,
  Atom,
  Cloud,
  BrainCircuit,
  Workflow,
  Layers3,
  Globe,
  ShoppingBag,
} as const;

export function TechIcon({ name, size = 18 }: { name: string; size?: number }) {
  const logo = brandLogos[name];
  if (logo) {
    /* Static, browser-cached SVG files keep page HTML small. Very dark marks
       (Next.js, Vercel) get the brand-dark class so dark sections can invert them. */
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={logo.dark ? 'brand-logo brand-dark' : 'brand-logo'}
        src={withBase('/logos/' + logo.file + '.svg')}
        width={size}
        height={size}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
    );
  }
  const mono = brandMonograms[name];
  if (mono) {
    return (
      <span
        className="brand-mono"
        aria-hidden="true"
        style={{ minWidth: size, height: size, background: '#' + mono.hex, fontSize: Math.max(9, Math.round(size * 0.56)) }}
      >
        {mono.label}
      </span>
    );
  }
  const Icon = genericTechIcons[name as keyof typeof genericTechIcons] || Code2;
  return <Icon size={size} strokeWidth={1.7} />;
}
