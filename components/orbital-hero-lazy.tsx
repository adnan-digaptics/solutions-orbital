'use client';

import dynamic from 'next/dynamic';

/*
 * Three.js is large (~560 KB). Loading it in its own chunk, after the page
 * has rendered, keeps the hero text and buttons interactive straight away.
 */
const OrbitalHeroCanvas = dynamic(
  () => import('./orbital-hero').then((m) => m.OrbitalHeroCanvas),
  {
    ssr: false,
    loading: () => <div className="orbital-canvas-wrap orbital-canvas-placeholder" aria-hidden="true" />,
  },
);

export function OrbitalHero() {
  return <OrbitalHeroCanvas />;
}
