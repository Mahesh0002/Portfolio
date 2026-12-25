import { useEffect, useRef } from "react";
import * as THREE from "three";

const ACCENT = 0x86a8c4;

export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const aspect = container.clientWidth / container.clientHeight || 1;
    const camera = new THREE.PerspectiveCamera(50, aspect, 0.1, 100);
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x0a0d11, 0);
    container.appendChild(renderer.domElement);

    /* Density field: particles ramp up left-to-right, peak ~72% across,
       then dip toward the right edge — a subtle background art form. */
    const count = 7000;
    const sceneW = 14;
    const sceneH = 10;

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    let emitted = 0;
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * sceneW;
      const nx = (x + sceneW / 2) / sceneW; // 0 = left edge, 1 = right edge

      // Density: ramps up to a peak around 72% across, then dips to 0 at the right edge.
      let density = nx < 0.72 ? nx / 0.72 : 1 - (nx - 0.72) / 0.28;
      if (density < 0) density = 0;
      if (density > 1) density = 1;
      density = Math.pow(density, 1.4);

      if (Math.random() > density) continue;

      positions[emitted * 3] = x;
      positions[emitted * 3 + 1] = (Math.random() - 0.5) * sceneH;
      positions[emitted * 3 + 2] = (Math.random() - 0.5) * 3;

      const c = new THREE.Color(ACCENT);
      c.lerp(new THREE.Color(0x0a0d11), 0.78); // mute toward canvas colour
      colors[emitted * 3] = c.r;
      colors[emitted * 3 + 1] = c.g;
      colors[emitted * 3 + 2] = c.b;

      sizes[emitted] = 0.04 + Math.random() * 0.07;
      emitted++;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions.slice(0, emitted * 3), 3)
    );
    geometry.setAttribute(
      "color",
      new THREE.BufferAttribute(colors.slice(0, emitted * 3), 3)
    );
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes.slice(0, emitted), 1));

    const material = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.3,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let targetX = 0;
    const onPointerMove = (event: PointerEvent) => {
      const cx = container.clientWidth / 2;
      targetX = ((event.clientX - cx) / cx) * 1.2;
    };
    window.addEventListener("pointermove", onPointerMove);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    const animate = () => {
      if (!reduced) {
        const drift = Math.sin(performance.now() * 0.0015) * 0.5 + targetX * 0.4;
        points.rotation.y = drift * 0.04;
        points.rotation.x = Math.cos(performance.now() * 0.002) * 0.3 * 0.04;
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h || 1;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafId);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="w-full h-full" ref={ref} />;
}
