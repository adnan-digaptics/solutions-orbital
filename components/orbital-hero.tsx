'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function OrbitalHeroCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: window.devicePixelRatio < 1.5,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;

    const isSmall = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.25 : 1.5));
    renderer.setSize(width, height, false);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio IBL environment so iridescent metallic surfaces reflect crisp highlights
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 6.8);

    // Sculpted cinematic colored rim lights
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const violetLight = new THREE.PointLight(0xf26a1b, 14, 18);
    violetLight.position.set(-3.5, 2.5, 3.2);
    scene.add(violetLight);

    const blueLight = new THREE.PointLight(0xffb400, 16, 18);
    blueLight.position.set(3.8, -2.6, 3.5);
    scene.add(blueLight);

    const lavenderBackLight = new THREE.PointLight(0xffc247, 10, 16);
    lavenderBackLight.position.set(0, 3.5, -4);
    scene.add(lavenderBackLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Central fluid iridescent TorusKnot sculpture
    const knotGeo = new THREE.TorusKnotGeometry(1.08, 0.31, isSmall ? 140 : 200, isSmall ? 24 : 32, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#8a4a14'),
      emissive: new THREE.Color('#3a1604'),
      emissiveIntensity: 0.45,
      metalness: 0.94,
      roughness: 0.09,
      iridescence: 0.25,
      iridescenceIOR: 1.3,
      iridescenceThicknessMinimum: 100,
      iridescenceThicknessMaximum: 260,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.8,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);

    // Inner luminous precision core
    const coreGeo = new THREE.SphereGeometry(0.42, 32, 32);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffb400'),
      emissive: new THREE.Color('#f26a1b'),
      emissiveIntensity: 1.1,
      metalness: 0.35,
      roughness: 0.08,
      transmission: 0.25,
      clearcoat: 1.0,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Precision architectural gimbal rings
    const ringMatA = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffd27a'),
      metalness: 0.98,
      roughness: 0.1,
      iridescence: 0.8,
      envMapIntensity: 2.0,
    });

    const ring1Geo = new THREE.TorusGeometry(2.05, 0.018, 24, 160);
    const ring1 = new THREE.Mesh(ring1Geo, ringMatA);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    rootGroup.add(ring1);

    const ringMatB = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffb400'),
      metalness: 0.96,
      roughness: 0.12,
      envMapIntensity: 1.8,
    });
    const ring2Geo = new THREE.TorusGeometry(2.38, 0.012, 20, 160);
    const ring2 = new THREE.Mesh(ring2Geo, ringMatB);
    ring2.rotation.set(-Math.PI * 0.3, Math.PI * 0.38, 0.24);
    rootGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.7, 0.006, 12, 160);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0xffc247,
      transparent: true,
      opacity: 0.32,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.48, -Math.PI * 0.18, 0.1);
    rootGroup.add(ring3);

    // Orbiting telemetry nodes
    const nodeGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffc247,
      emissiveIntensity: 2.2,
      roughness: 0.1,
    });
    const node1 = new THREE.Mesh(nodeGeo, nodeMat);
    const node2 = new THREE.Mesh(nodeGeo, nodeMat);
    node1.position.set(2.05, 0, 0);
    node2.position.set(-2.38, 0, 0);
    ring1.add(node1);
    ring2.add(node2);

    // Subtle spatial starfield
    const count = 72;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.9 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xffc247,
      size: 0.028,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Smooth mouse parallax
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX = nx * 0.34;
      targetY = -ny * 0.24;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let running = false;
    let onScreen = true;
    const startTime = performance.now();
    // Reduced-motion users still get a very slow, gentle drift so the scene isn't frozen.
    const speed = prefersReducedMotion ? 0.3 : 1;

    const animate = () => {
      const t = ((performance.now() - startTime) / 1000) * speed;
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      knotMesh.rotation.y = t * 0.18;
      knotMesh.rotation.x = Math.sin(t * 0.25) * 0.18;
      ring1.rotation.z = t * 0.24;
      ring2.rotation.z = -t * 0.19;
      ring3.rotation.z = t * 0.1;
      particles.rotation.y = t * 0.03;

      rootGroup.rotation.y = currentX;
      rootGroup.rotation.x = currentY;

      renderer.render(scene, camera);
      rafId = running ? window.requestAnimationFrame(animate) : 0;
    };

    // Only render while the hero is visible and the tab is in front.
    const sync = () => {
      const shouldRun = onScreen && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        rafId = window.requestAnimationFrame(animate);
      } else if (!shouldRun && running) {
        running = false;
        window.cancelAnimationFrame(rafId);
      }
    };
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { rootMargin: '100px' },
    );
    visibilityObserver.observe(container);
    document.addEventListener('visibilitychange', sync);
    renderer.render(scene, camera);
    sync();

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      resizeObserver.disconnect();
      envTexture.dispose();
      pmrem.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ringMatA.dispose();
      ring2Geo.dispose();
      ringMatB.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="system-visual" aria-hidden="true">
        <div className="system-core">
          <span>ORBITAL</span>
        </div>
        <div className="system-ring" />
        <div className="system-ring outer" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="orbital-canvas-wrap"
      aria-label="Interactive 3D orbital engineering sculpture"
    />
  );
}
