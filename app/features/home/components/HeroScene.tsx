
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* ============================================================
   PALETTE
   ============================================================ */

function readAccent(): THREE.Color {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--color-accent")
    .trim();

  if (!value) return new THREE.Color("#A99AFF");

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) return new THREE.Color("#A99AFF");

  context.fillStyle = "#A99AFF";
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);

  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;

  return new THREE.Color(`rgb(${r}, ${g}, ${b})`);
}

function createPalette() {
  const accent = readAccent();

  return {
    accent,
    blue: new THREE.Color("#8EB8FF"),
    cyan: new THREE.Color("#82DDD4"),
    violet: accent.clone().lerp(new THREE.Color("#C1A8FF"), 0.5),
    bright: new THREE.Color("#D4DEFF"),
    dim: new THREE.Color("#647696"),
  };
}

type Palette = ReturnType<typeof createPalette>;


/* ============================================================
   UTILITIES
   ============================================================ */

function randomGaussian(): number {
  const u = Math.max(Math.random(), 0.0001);
  const v = Math.random();

  return Math.sqrt(-2 * Math.log(u)) *
    Math.cos(2 * Math.PI * v);
}

function createPointsMaterial(
  size: number,
  opacity: number
): THREE.PointsMaterial {
  return new THREE.PointsMaterial({
    size,
    sizeAttenuation: false,
    vertexColors: true,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
}


/* ============================================================
   BACKGROUND PARTICLE FIELD
   ============================================================ */

/**
 * Covers the complete hero.
 *
 * Density is deliberately asymmetric:
 * - Sparse on the left.
 * - Gradually increases towards the model.
 * - Peaks around the model.
 * - Gradually decreases on the right.
 */

function createFieldGeometry(
  aspect: number,
  count: number,
  centerN: number,
  palette: Palette
): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const worldWidth = aspect * 10;
  const centerX = (centerN - 0.5) * worldWidth;

  const sigmaLeft = worldWidth * 0.32;
  const sigmaRight = worldWidth * 0.23;

  const color = new THREE.Color();

  const paletteColors = [
    palette.cyan,
    palette.blue,
    palette.violet,
    palette.bright,
  ];

  for (let i = 0; i < count; i++) {
    const broad = Math.random() < 0.20;
    const side = Math.random() < 0.58 ? -1 : 1;

    const spread = side < 0 ? sigmaLeft : sigmaRight;

    const x = broad
      ? (Math.random() - 0.5) * worldWidth
      : centerX + side * Math.abs(randomGaussian()) * spread * 0.75;

    const y = randomGaussian() * 2.3;
    const z = randomGaussian() * 2;

    const px = THREE.MathUtils.clamp(x, -worldWidth / 2, worldWidth / 2);
    const py = THREE.MathUtils.clamp(y, -5, 5);
    const pz = THREE.MathUtils.clamp(z, -4.5, 4.5);

    positions[i * 3] = px;
    positions[i * 3 + 1] = py;
    positions[i * 3 + 2] = pz;

    const dx = (px - centerX) /
      (px < centerX ? sigmaLeft : sigmaRight);

    const dy = py / 3.8;
    const dz = pz / 3.5;

    const density = Math.exp(
      -0.5 * (dx * dx + dy * dy + dz * dz)
    );

    const choice = Math.random();

    color.copy(
      paletteColors[
        choice < 0.25 ? 0 :
        choice < 0.52 ? 1 :
        choice < 0.80 ? 2 : 3
      ]
    );

    // Darker towards the edges, brighter near the focal area.
    color.multiplyScalar(0.12 + density * 0.85);

    color.toArray(colors, i * 3);
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
  );

  return geometry;
}


/* ============================================================
   CHAOTIC 3D TRAJECTORIES
   ============================================================ */

function chaosPoint(
  strand: number,
  t: number,
  strandCount: number
): THREE.Vector3 {
  const phase = strand / strandCount * Math.PI * 2;

  const envelope =
    0.86 +
    Math.sin(t * 2.7 + phase) * 0.30 +
    Math.cos(t * 4.8 - phase * 1.4) * 0.16;

  return new THREE.Vector3(
    Math.cos(t * 1.3 + phase) * envelope * 1.42 +
      Math.sin(t * 3.5 + phase) * 0.30,

    Math.sin(t * 1.75 + phase * 0.85) * envelope * 1.08 +
      Math.cos(t * 4.3 - phase) * 0.22,

    Math.sin(t * 0.95 + phase * 1.22) * envelope * 1.48 +
      Math.cos(t * 3.2 + phase) * 0.28
  );
}


/* ============================================================
   PARTICLES FOLLOWING THE TRAJECTORIES
   ============================================================ */

function createChaosParticles(
  count: number,
  palette: Palette
): THREE.Points {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const strandCount = 12;

  const paletteColors = [
    palette.bright,
    palette.blue,
    palette.cyan,
    palette.violet,
  ];

  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const followsStrand = Math.random() < 0.86;

    let point: THREE.Vector3;

    if (followsStrand) {
      const strand = Math.floor(Math.random() * strandCount);
      const t = Math.random() * Math.PI * 2;

      point = chaosPoint(strand, t, strandCount);

      const spread = 0.025 + Math.random() * 0.15;

      point.x += randomGaussian() * spread;
      point.y += randomGaussian() * spread;
      point.z += randomGaussian() * spread;
    } else {
      point = new THREE.Vector3(
        randomGaussian() * 1.5,
        randomGaussian() * 1.1,
        randomGaussian() * 1.45
      );
    }

    positions[i * 3] = point.x;
    positions[i * 3 + 1] = point.y;
    positions[i * 3 + 2] = point.z;

    const choice = Math.random();

    color.copy(
      paletteColors[
        choice < 0.25 ? 0 :
        choice < 0.50 ? 1 :
        choice < 0.75 ? 2 : 3
      ]
    );

    color.multiplyScalar(0.65 + Math.random() * 0.45);

    color.toArray(colors, i * 3);
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
  );

  return new THREE.Points(
    geometry,
    createPointsMaterial(2.1, 0.85)
  );
}


/* ============================================================
   FINE FILAMENTS
   ============================================================ */

function createFilaments(palette: Palette): THREE.Group {
  const group = new THREE.Group();

  const colors = [
    palette.blue,
    palette.cyan,
    palette.violet,
  ];

  const strandCount = 12;

  for (let strand = 0; strand < strandCount; strand++) {
    const points: THREE.Vector3[] = [];

    for (let step = 0; step <= 180; step++) {
      const t = step / 180 * Math.PI * 2;

      points.push(chaosPoint(strand, t, strandCount));
    }

    const curve = new THREE.CatmullRomCurve3(
      points,
      true,
      "centripetal"
    );

    const geometry = new THREE.BufferGeometry().setFromPoints(
      curve.getPoints(320)
    );

    const material = new THREE.LineBasicMaterial({
      color: colors[strand % colors.length],
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });

    group.add(new THREE.Line(geometry, material));
  }

  return group;
}


/* ============================================================
   COMPLETE 3D FORMATION
   ============================================================ */

function createHeroModel(palette: Palette) {
  const group = new THREE.Group();

  const particles = createChaosParticles(8500, palette);
  const filaments = createFilaments(palette);

  group.add(particles);
  group.add(filaments);

  return group;
}


/* ============================================================
   HERO SCENE
   ============================================================ */

export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch (error) {
      console.error("[HeroScene] WebGL initialization failed:", error);
      setWebglUnavailable(true);
      return;
    }

    const scene = new THREE.Scene();

    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      1.5
    );

    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    host.appendChild(renderer.domElement);

    const camera = new THREE.OrthographicCamera(
      -8, 8, 5, -5, 0.1, 80
    );

    camera.position.set(0, 0, 18);

    const palette = createPalette();

    /* Background field */

    const fieldMaterial = createPointsMaterial(1.7, 0.78);

    const fieldPoints = new THREE.Points(
      createFieldGeometry(1.6, 18000, 0.735, palette),
      fieldMaterial
    );

    scene.add(fieldPoints);

    /* Main sculpture */

    const model = createHeroModel(palette);

    scene.add(model);

    const clock = new THREE.Clock();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let previousAspect = 0;
    let previousCount = 0;
    let inView = true;
    let raf = 0;
    let modelBaseY = 0;

    /* Rendering */

    const renderScene = () => {
      const elapsed = clock.getElapsedTime();

      model.rotation.y = elapsed * 0.045;

      model.rotation.x =
        Math.sin(elapsed * 0.13) * 0.065;

      model.rotation.z =
        Math.sin(elapsed * 0.11) * 0.035;

      model.position.y =
        modelBaseY + Math.sin(elapsed * 0.2) * 0.07;

      fieldPoints.rotation.y = Math.sin(elapsed * 0.08) * 0.008;

      renderer.render(scene, camera);
    };

    const stopAnimation = () => {
      if (raf !== 0) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const animate = () => {
      raf = 0;

      if (!inView || document.hidden || prefersReducedMotion) {
        return;
      }

      renderScene();
      raf = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (prefersReducedMotion) {
        renderScene();
        return;
      }

      if (inView && !document.hidden && raf === 0) {
        renderScene();
        raf = requestAnimationFrame(animate);
      }
    };

    /* Responsive sizing */

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);

      if (width <= 1 || height <= 1) return;

      const aspect = width / height;
      const isMobile = width < 720;

      const worldWidth = aspect * 10;
      const centerN = isMobile ? 0.70 : 0.735;
      const centerX = (centerN - 0.5) * worldWidth;

      camera.left = -worldWidth / 2;
      camera.right = worldWidth / 2;
      camera.top = 5;
      camera.bottom = -5;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);

      model.position.x = centerX;
      modelBaseY = isMobile ? -1 : 0;
      model.position.y = modelBaseY;
      model.scale.setScalar(isMobile ? 0.75 : 1.18);

      const nextCount = isMobile ? 6500 : width < 1100 ? 12000 : 18000;

      if (
        Math.abs(aspect - previousAspect) > 0.035 ||
        nextCount !== previousCount
      ) {
        fieldPoints.geometry.dispose();

        fieldPoints.geometry = createFieldGeometry(
          aspect,
          nextCount,
          centerN,
          palette
        );

        previousAspect = aspect;
        previousCount = nextCount;
      }

      if (prefersReducedMotion) renderScene();
    };

    /* Observers */

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;

      if (inView) startAnimation();
      else stopAnimation();
    });

    intersectionObserver.observe(host);

    const onVisibilityChange = () => {
      if (document.hidden) stopAnimation();
      else startAnimation();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    resize();
    startAnimation();

    /* Cleanup */

    return () => {
      stopAnimation();

      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      );

      scene.traverse((object) => {
        const drawable = object as THREE.Mesh & THREE.Line & THREE.Points;

        drawable.geometry?.dispose();

        if (Array.isArray(drawable.material)) {
          drawable.material.forEach((material) => material.dispose());
        } else if (drawable.material) {
          drawable.material.dispose();
        }
      });

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <>
      <div
        ref={hostRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full overflow-hidden"
      />

      {webglUnavailable && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            bg-[radial-gradient(ellipse_at_74%_48%,rgba(145,155,255,0.20),transparent_55%)]
          "
        />
      )}
    </>
  );
}
