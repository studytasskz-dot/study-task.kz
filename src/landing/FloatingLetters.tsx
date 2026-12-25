import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLYPHS } from './glyphs';

/* Объёмная буква S или T (настоящая 3D-геометрия по контурам логотипа). Каждая буква — маленький холст внутри страницы,
   привязанный к своему элементу (за текстом или перед ним), поэтому прокручивается вместе со страницей без задержки.
   Рендер идёт только пока буква рядом с экраном, подгружается отдельным чанком (React.lazy). */

export function buildGeometry(ch: 'S' | 'T') {
  const g = GLYPHS[ch];
  const F = 1 / 600; /* высота логотипа ≈ 600 px → 1 */
  const shape = new THREE.Shape();
  for (let i = 0; i < g.pts.length; i += 2) {
    const x = g.pts[i] * F, y = -g.pts[i + 1] * F;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  shape.closePath();
  /* «надутая» форма как на логотипе: большая фаска внутрь контура, контур остаётся прежним */
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.12, curveSegments: 1,
    bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.13, bevelOffset: -0.13, bevelSegments: 18,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

export type FloatLetterProps = {
  ch: 'S' | 'T';
  size: number; /* высота буквы, px */
  className?: string; /* позиция относительно родителя, слой (z-…) */
  spin?: [number, number, number];
  phase?: number;
};

export default function FloatLetter({ ch, size, className = '', spin = [0.31, 0.43, 0.17], phase = 0 }: FloatLetterProps) {
  const host = useRef<HTMLDivElement>(null);
  const box = Math.round(size * 1.7); /* запас под вращение */

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let live: { stop: () => void } | null = null;

    const start = () => {
      if (live) return;
      let renderer: THREE.WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(box, box, false);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(16, 1, 0.1, 100);
      camera.position.z = 34;
      scene.add(new THREE.AmbientLight(0xffffff, 1.5));
      const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 8); scene.add(key);
      const rim = new THREE.DirectionalLight(0x7dd3fc, 1.8); rim.position.set(-6, -3, 4); scene.add(rim);
      const geo = buildGeometry(ch);
      const mat = new THREE.MeshPhysicalMaterial({ color: 0x3390ff, roughness: 0.42, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.3 });
      const mesh = new THREE.Mesh(geo, mat);
      const visH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      mesh.scale.setScalar((size / box) * visH);
      scene.add(mesh);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let raf = 0, acc = phase, last = performance.now();
      const draw = () => {
        mesh.rotation.set(0.35 + acc * spin[0], acc * spin[1], acc * spin[2] * 0.6);
        mesh.position.y = Math.sin(acc * 0.6 + phase) * 0.06 * visH;
        renderer.render(scene, camera);
      };
      const loop = (now: number) => {
        raf = 0;
        if (document.hidden) { last = now; return; }
        acc += (now - last) / 1000; last = now;
        draw();
        raf = requestAnimationFrame(loop);
      };
      draw();
      const kick = () => { if (!reduce && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
      document.addEventListener('visibilitychange', kick);
      kick();
      live = {
        stop: () => {
          cancelAnimationFrame(raf);
          document.removeEventListener('visibilitychange', kick);
          geo.dispose(); mat.dispose(); renderer.dispose(); renderer.forceContextLoss();
          renderer.domElement.remove();
          live = null;
        },
      };
    };

    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) start(); else live?.stop(); }, { rootMargin: '200px' });
    io.observe(el);
    return () => { io.disconnect(); live?.stop(); };
  }, [ch, size, box, phase, spin[0], spin[1], spin[2]]);

  return (
    <div
      ref={host}
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      style={{ width: box, height: box }}
    />
  );
}
