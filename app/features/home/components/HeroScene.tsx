
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* ============================================================
   PALETTE
   ============================================================ */

function readAccent(): THREE.Color {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--color-accent")
    .trim();

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) return new THREE.Color("#A99AFF");

  context.fillStyle = "#A99AFF";

  if (value) context.fillStyle = value;

  context.fillRect(0, 0, 1, 1);

  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;

  return new THREE.Color(
    `rgb(${r}, ${g}, ${b})`
  );
}

function createPalette() {
  const accent = readAccent();

  return {
    accent,
    blue: new THREE.Color("#8EB8FF"),
    cyan: new THREE.Color("#82DDD4"),
    violet: accent.clone().lerp(
      new THREE.Color("#C1A8FF"),
      0.5
    ),
    bright: new THREE.Color("#DDE5FF"),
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

function clamp(
  value: number,
  min: number,
  max: number
): number {
  return Math.max(min, Math.min(max, value));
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

function createPoints(
  geometry: THREE.BufferGeometry,
  size: number,
  opacity: number
): THREE.Points {
  return new THREE.Points(
    geometry,
    createPointsMaterial(size, opacity)
  );
}


/* ============================================================
   BACKGROUND PARTICLE FIELD
   ============================================================ */

/**
 * Full-width particle distribution.
 *
 * The distribution is asymmetric:
 *
 * Left    -> sparse
 * Middle  -> gradually increasing density
 * Focal   -> highest concentration
 * Right   -> gradual falloff
 *
 * The two layers use different particle sizes.
 */

function createBackgroundGeometry(
  aspect: number,
  count: number,
  centerN: number,
  palette: Palette,
  distribution: "fine" | "large"
): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const worldWidth = aspect * 10;
  const halfWidth = worldWidth / 2;

  const centerX = (centerN - 0.5) * worldWidth;

  const sigmaLeft = worldWidth * 0.32;
  const sigmaRight = worldWidth * 0.23;

  const paletteColors = [
    palette.cyan,
    palette.blue,
    palette.violet,
    palette.bright,
  ];

  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const broad = Math.random() <
      (distribution === "fine" ? 0.20 : 0.12);

    const side = Math.random() < 0.58 ? -1 : 1;

    const spread = side < 0
      ? sigmaLeft
      : sigmaRight;

    const x = broad
      ? (Math.random() - 0.5) * worldWidth
      : centerX +
        side * Math.abs(randomGaussian()) *
        spread * 0.75;

    const y = randomGaussian() * 2.25;
    const z = randomGaussian() * 1.9;

    const px = clamp(x, -halfWidth, halfWidth);
    const py = clamp(y, -5, 5);
    const pz = clamp(z, -4.5, 4.5);

    positions[i * 3] = px;
    positions[i * 3 + 1] = py;
    positions[i * 3 + 2] = pz;

    // Density envelope around the focal area.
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

    const baseIntensity =
      distribution === "fine" ? 0.13 : 0.20;

    const focalIntensity =
      distribution === "fine" ? 0.76 : 0.68;

    color.multiplyScalar(
      baseIntensity +
      density * focalIntensity
    );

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

function createBackgroundLayer(
  aspect: number,
  count: number,
  centerN: number,
  palette: Palette,
  distribution: "fine" | "large"
) {
  const geometry = createBackgroundGeometry(
    aspect,
    count,
    centerN,
    palette,
    distribution
  );

  return distribution === "fine"
    ? createPoints(geometry, 1.25, 0.67)
    : createPoints(geometry, 2.0, 0.48);
}


/* ============================================================
   CURVED DATA STREAMS
   ============================================================ */

/**
 * Seven distinct trajectories.
 *
 * Each follows a different path, with different starting
 * and ending positions, wave amplitudes and depth offsets.
 *
 * This produces visible intersections instead of repeatedly
 * offsetting one identical sinusoidal curve.
 */

function createStreamCurves(): THREE.CatmullRomCurve3[] {
  const strandCount = 7;

  const startY = [
    -2.2,
    -1.5,
    -0.8,
    0.0,
    0.8,
    1.5,
    2.2,
  ];

  // Deliberately changes ordering to create crossings.
  const endY = [
    1.65,
    -1.45,
    1.05,
    -1.8,
    1.75,
    -0.65,
    0.45,
  ];

  const startZ = [
    -0.9,
    0.8,
    -0.45,
    1.05,
    -1.0,
    0.4,
    0.95,
  ];

  const endZ = [
    0.75,
    -0.9,
    1.0,
    -0.55,
    0.45,
    -1.0,
    0.2,
  ];

  const controlPositions = [
    0,
    0.18,
    0.38,
    0.58,
    0.78,
    1,
  ];

  const curves: THREE.CatmullRomCurve3[] = [];

  for (let strand = 0; strand < strandCount; strand++) {
    const phase = strand * 1.17;

    const points = controlPositions.map((u) => {
      const envelope = Math.sin(Math.PI * u);

      const waveY =
        Math.sin(
          u * Math.PI * (2.7 + (strand % 3) * 0.35) +
          phase
        ) * 0.55 * envelope;

      const waveZ =
        Math.cos(
          u * Math.PI * (2.0 + (strand % 2) * 0.45) +
          phase
        ) * 0.62 * envelope;

      const x = -3.45 + u * 6.9;

      const y =
        startY[strand] * (1 - u) +
        endY[strand] * u +
        waveY +
        Math.cos(u * Math.PI * 3 + phase) *
          0.12 * envelope;

      const z =
        startZ[strand] * (1 - u) +
        endZ[strand] * u +
        waveZ;

      return new THREE.Vector3(x, y, z);
    });

    curves.push(
      new THREE.CatmullRomCurve3(
        points,
        false,
        "centripetal"
      )
    );
  }

  return curves;
}


/* ============================================================
   CURVE SAMPLING
   ============================================================ */

/**
 * Returns a point around a curve using a local 3D basis.
 *
 * This lets particles spread around a stream without losing
 * the underlying direction of the stream.
 */

function pointAroundCurve(
  curve: THREE.CatmullRomCurve3,
  progress: number,
  spreadNormal: number,
  spreadBinormal: number,
  spreadTangent = 0
): THREE.Vector3 {
  const u = clamp(progress, 0.001, 0.999);

  const point = curve.getPointAt(u);

  const tangent = curve.getTangentAt(u).normalize();

  const reference =
    Math.abs(tangent.y) < 0.88
      ? new THREE.Vector3(0, 1, 0)
      : new THREE.Vector3(0, 0, 1);

  const normal = new THREE.Vector3()
    .crossVectors(tangent, reference)
    .normalize();

  const binormal = new THREE.Vector3()
    .crossVectors(tangent, normal)
    .normalize();

  point.addScaledVector(
    normal,
    randomGaussian() * spreadNormal
  );

  point.addScaledVector(
    binormal,
    randomGaussian() * spreadBinormal
  );

  if (spreadTangent > 0) {
    point.addScaledVector(
      tangent,
      randomGaussian() * spreadTangent
    );
  }

  return point;
}


/* ============================================================
   STREAM PARTICLES
   ============================================================ */

/**
 * Fine and medium particles follow the trajectories.
 *
 * Their position is sampled from the curves instead of
 * being independently distributed throughout a volume.
 */

function createStreamGeometry(
  curves: THREE.CatmullRomCurve3[],
  count: number,
  palette: Palette,
  layer: "fine" | "medium"
): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const streamColors = [
    palette.cyan,
    palette.blue,
    palette.violet,
    palette.bright,
  ];

  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const curveIndex = Math.floor(
      Math.random() * curves.length
    );

    const u = Math.random();

    const spreadNormal = layer === "fine"
      ? 0.08 + Math.random() * 0.14
      : 0.035 + Math.random() * 0.075;

    const spreadBinormal = layer === "fine"
      ? 0.10 + Math.random() * 0.16
      : 0.04 + Math.random() * 0.08;

    const point = pointAroundCurve(
      curves[curveIndex],
      u,
      spreadNormal,
      spreadBinormal,
      layer === "fine" ? 0.045 : 0.018
    );

    positions[i * 3] = point.x;
    positions[i * 3 + 1] = point.y;
    positions[i * 3 + 2] = point.z;

    color.copy(
      streamColors[
        (curveIndex + Math.floor(Math.random() * 2)) %
        streamColors.length
      ]
    );

    color.multiplyScalar(
      layer === "fine"
        ? 0.58 + Math.random() * 0.40
        : 0.72 + Math.random() * 0.38
    );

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
   DENSE CLUSTERS
   ============================================================ */

/**
 * The clusters are positioned around selected stream locations.
 *
 * They are elongated along their respective trajectories,
 * rather than being simple spherical particle clouds.
 */

function createClusterGeometry(
  curves: THREE.CatmullRomCurve3[],
  palette: Palette
): THREE.BufferGeometry {
  const clusterDefinitions = [
    {
      stream: 0,
      center: 0.54,
      count: 430,
      normal: 0.34,
      binormal: 0.27,
      tangent: 0.28,
    },
    {
      stream: 2,
      center: 0.43,
      count: 390,
      normal: 0.38,
      binormal: 0.24,
      tangent: 0.24,
    },
    {
      stream: 3,
      center: 0.69,
      count: 450,
      normal: 0.33,
      binormal: 0.30,
      tangent: 0.32,
    },
    {
      stream: 5,
      center: 0.36,
      count: 360,
      normal: 0.30,
      binormal: 0.35,
      tangent: 0.22,
    },
    {
      stream: 6,
      center: 0.77,
      count: 430,
      normal: 0.38,
      binormal: 0.29,
      tangent: 0.30,
    },
  ];

  const count = clusterDefinitions.reduce(
    (sum, cluster) => sum + cluster.count,
    0
  );

  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const clusterColors = [
    palette.bright,
    palette.cyan,
    palette.blue,
    palette.violet,
    palette.bright,
  ];

  const color = new THREE.Color();

  let index = 0;

  for (
    let clusterIndex = 0;
    clusterIndex < clusterDefinitions.length;
    clusterIndex++
  ) {
    const definition = clusterDefinitions[clusterIndex];
    const curve = curves[definition.stream];

    for (let i = 0; i < definition.count; i++) {
      const u = clamp(
        definition.center + randomGaussian() * 0.075,
        0.015,
        0.985
      );

      const point = pointAroundCurve(
        curve,
        u,
        definition.normal,
        definition.binormal,
        definition.tangent
      );

      positions[index * 3] = point.x;
      positions[index * 3 + 1] = point.y;
      positions[index * 3 + 2] = point.z;

      color.copy(clusterColors[clusterIndex]);

      color.multiplyScalar(
        0.65 + Math.random() * 0.45
      );

      color.toArray(colors, index * 3);

      index++;
    }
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
   FILAMENTS
   ============================================================ */

function createFilaments(
  curves: THREE.CatmullRomCurve3[],
  palette: Palette
): THREE.Group {
  const group = new THREE.Group();

  const colors = [
    palette.blue,
    palette.cyan,
    palette.violet,
  ];

  curves.forEach((curve, index) => {
    const geometry = new THREE.BufferGeometry().setFromPoints(
      curve.getPoints(240)
    );

    const material = new THREE.LineBasicMaterial({
      color: colors[index % colors.length],
      transparent: true,
      opacity: 0.17 + (index % 3) * 0.025,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });

    group.add(
      new THREE.Line(geometry, material)
    );
  });

  return group;
}


/* ============================================================
   LOCAL NEIGHBOURHOOD CONNECTIONS
   ============================================================ */

/**
 * Samples structural points along the streams.
 *
 * Each point is connected to at most one nearby point
 * belonging to another stream.
 *
 * This reveals relationships without creating a dense
 * all-to-all network graph.
 */

function createConnections(
  curves: THREE.CatmullRomCurve3[],
  palette: Palette
): THREE.LineSegments {
  const samples: {
    stream: number;
    point: THREE.Vector3;
  }[] = [];

  const samplePositions = [
    0.17,
    0.31,
    0.45,
    0.59,
    0.73,
    0.87,
  ];

  curves.forEach((curve, stream) => {
    samplePositions.forEach((u) => {
      samples.push({
        stream,
        point: curve.getPointAt(u),
      });
    });
  });

  const segments: number[] = [];
  const usedPairs = new Set<string>();

  for (let i = 0; i < samples.length; i++) {
    let nearestIndex = -1;
    let nearestDistance = Infinity;

    for (let j = 0; j < samples.length; j++) {
      if (i === j || samples[i].stream === samples[j].stream) {
        continue;
      }

      const distance = samples[i].point.distanceTo(
        samples[j].point
      );

      if (
        distance < nearestDistance &&
        distance < 1.45
      ) {
        nearestDistance = distance;
        nearestIndex = j;
      }
    }

    if (nearestIndex === -1) continue;

    const a = Math.min(i, nearestIndex);
    const b = Math.max(i, nearestIndex);

    const key = `${a}:${b}`;

    if (usedPairs.has(key)) continue;

    usedPairs.add(key);

    segments.push(
      samples[a].point.x,
      samples[a].point.y,
      samples[a].point.z,

      samples[b].point.x,
      samples[b].point.y,
      samples[b].point.z
    );
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(segments, 3)
  );

  const material = new THREE.LineBasicMaterial({
    color: palette.bright,
    transparent: true,
    opacity: 0.19,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });

  return new THREE.LineSegments(geometry, material);
}


/* ============================================================
   STRUCTURAL NODES
   ============================================================ */

/**
 * Larger points placed at selected positions along streams.
 * These provide a stronger visual hierarchy.
 */

function createStructuralNodes(
  curves: THREE.CatmullRomCurve3[],
  palette: Palette
): THREE.Points {
  const positions: number[] = [];
  const colors: number[] = [];

  const nodeColors = [
    palette.bright,
    palette.cyan,
    palette.violet,
  ];

  curves.forEach((curve, stream) => {
    const samples = [
      0.20,
      0.39,
      0.58,
      0.77,
    ];

    samples.forEach((u, index) => {
      const point = curve.getPointAt(u);

      positions.push(
        point.x,
        point.y,
        point.z
      );

      const color = nodeColors[
        (stream + index) % nodeColors.length
      ];

      colors.push(color.r, color.g, color.b);
    });
  });

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3)
  );

  return createPoints(geometry, 3.0, 0.95);
}


/* ============================================================
   MOVING SIGNAL PARTICLES
   ============================================================ */

/**
 * A handful of brighter points travel through the streams.
 *
 * Unlike the ambient particles, these have a clear direction.
 */

function createSignalParticles(
  curves: THREE.CatmullRomCurve3[],
  palette: Palette
) {
  const signalCount = 9;

  const positions = new Float32Array(signalCount * 3);
  const colors = new Float32Array(signalCount * 3);

  const definitions = Array.from(
    { length: signalCount },
    (_, index) => ({
      stream: index % curves.length,
      phase: (index * 0.173) % 1,
      speed: 0.025 + (index % 3) * 0.006,
    })
  );

  const colorChoices = [
    palette.bright,
    palette.cyan,
    palette.violet,
  ];

  definitions.forEach((_definition, index) => {
    const color = colorChoices[index % colorChoices.length];

    color.toArray(colors, index * 3);
  });

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
  );

  const points = createPoints(
    geometry,
    3.8,
    1
  );

  const positionAttribute = geometry.getAttribute(
    "position"
  ) as THREE.BufferAttribute;

  const update = (elapsed: number) => {
    definitions.forEach((definition, index) => {
      const progress = (
        elapsed * definition.speed +
        definition.phase
      ) % 1;

      const point = curves[definition.stream].getPointAt(
        clamp(progress, 0.001, 0.999)
      );

      positionAttribute.setXYZ(
        index,
        point.x,
        point.y,
        point.z
      );
    });

    positionAttribute.needsUpdate = true;
  };

  return { points, update };
}


/* ============================================================
   COMPLETE ORDERED-CHAOS FORMATION
   ============================================================ */

function createHeroModel(
  palette: Palette
) {
  const group = new THREE.Group();

  const curves = createStreamCurves();

  // Local relationships and trajectories.
  group.add(createConnections(curves, palette));
  group.add(createFilaments(curves, palette));

  // Three particle scales.
  group.add(
    createPoints(
      createStreamGeometry(
        curves,
        7200,
        palette,
        "fine"
      ),
      1.25,
      0.72
    )
  );

  group.add(
    createPoints(
      createStreamGeometry(
        curves,
        1400,
        palette,
        "medium"
      ),
      2.05,
      0.78
    )
  );

  // Dense irregular clusters.
  group.add(
    createPoints(
      createClusterGeometry(curves, palette),
      1.8,
      0.82
    )
  );

  // Larger structural points.
  group.add(
    createStructuralNodes(curves, palette)
  );

  // Moving signals.
  const signals = createSignalParticles(curves, palette);

  group.add(signals.points);

  return {
    group,

    update(elapsed: number) {
      signals.update(elapsed);
    },
  };
}


/* ============================================================
   HERO SCENE
   ============================================================ */

export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  const [webglUnavailable, setWebglUnavailable] =
    useState(false);

  useEffect(() => {
    const host = hostRef.current;

    if (!host) return;

    let renderer: THREE.WebGLRenderer;

    /* --------------------------------------------
       Renderer initialization
       -------------------------------------------- */

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch (error) {
      console.error(
        "[HeroScene] WebGL initialization failed:",
        error
      );

      setWebglUnavailable(true);
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.5)
    );

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    host.appendChild(renderer.domElement);

    /* --------------------------------------------
       Scene and camera
       -------------------------------------------- */

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      -8,
      8,
      5,
      -5,
      0.1,
      80
    );

    camera.position.set(0, 0, 18);

    const palette = createPalette();

    /* --------------------------------------------
       Full-width particle field
       -------------------------------------------- */

    const fineField = createBackgroundLayer(
      1.6,
      18000,
      0.735,
      palette,
      "fine"
    );

    const largeField = createBackgroundLayer(
      1.6,
      2300,
      0.735,
      palette,
      "large"
    );

    scene.add(fineField);
    scene.add(largeField);

    /* --------------------------------------------
       Ordered-chaos formation
       -------------------------------------------- */

    const model = createHeroModel(palette);

    scene.add(model.group);

    /* --------------------------------------------
       Animation state
       -------------------------------------------- */

    const clock = new THREE.Clock();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const pointer = { x: 0, y: 0 };
    const pointerTarget = { x: 0, y: 0 };

    let previousAspect = 0;
    let previousCount = 0;

    let modelBaseY = 0;

    let inView = true;
    let raf = 0;

    /* --------------------------------------------
       Render
       -------------------------------------------- */

    const renderScene = () => {
      const elapsed = clock.getElapsedTime();

      pointer.x +=
        (pointerTarget.x - pointer.x) * 0.035;

      pointer.y +=
        (pointerTarget.y - pointer.y) * 0.035;

      // Slight independent movement rather than a rigid spin.
      model.group.rotation.y =
        elapsed * 0.035 + pointer.x * 0.035;

      model.group.rotation.x =
        Math.sin(elapsed * 0.13) * 0.045 +
        pointer.y * 0.025;

      model.group.rotation.z =
        Math.sin(elapsed * 0.11) * 0.018;

      model.group.position.y =
        modelBaseY + Math.sin(elapsed * 0.18) * 0.055;

      model.update(elapsed);

      // Very subtle parallax on the ambient field.
      fineField.position.x = pointer.x * 0.035;
      largeField.position.x = pointer.x * 0.055;

      renderer.render(scene, camera);
    };

    /* --------------------------------------------
       Animation loop
       -------------------------------------------- */

    const stopAnimation = () => {
      if (raf !== 0) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const animate = () => {
      raf = 0;

      if (
        !inView ||
        document.hidden ||
        prefersReducedMotion
      ) {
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

    /* --------------------------------------------
       Responsive camera and positioning
       -------------------------------------------- */

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);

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

      model.group.position.x = centerX;

      modelBaseY = isMobile ? -1.15 : 0;

      model.group.position.y = modelBaseY;

      model.group.scale.setScalar(
        isMobile ? 0.64 : width < 1100 ? 0.90 : 1.08
      );

      // Rebuild the background only when dimensions change.
      const nextCount = isMobile
        ? 6500
        : width < 1100
          ? 12000
          : 18000;

      if (
        Math.abs(aspect - previousAspect) > 0.035 ||
        nextCount !== previousCount
      ) {
        fineField.geometry.dispose();
        largeField.geometry.dispose();

        fineField.geometry = createBackgroundGeometry(
          aspect,
          nextCount,
          centerN,
          palette,
          "fine"
        );

        largeField.geometry = createBackgroundGeometry(
          aspect,
          Math.max(1000, Math.floor(nextCount * 0.13)),
          centerN,
          palette,
          "large"
        );

        previousAspect = aspect;
        previousCount = nextCount;
      }

      if (prefersReducedMotion) {
        renderScene();
      }
    };

    /* --------------------------------------------
       Pointer response
       -------------------------------------------- */

    const interactionSurface =
      host.parentElement?.parentElement ?? host;

    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      pointerTarget.x =
        ((event.clientX - rect.left) / rect.width - 0.5) * 2;

      pointerTarget.y =
        ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    interactionSurface.addEventListener(
      "pointermove",
      onPointerMove,
      { passive: true }
    );

    interactionSurface.addEventListener(
      "pointerleave",
      onPointerLeave
    );

    /* --------------------------------------------
       Resize and visibility observers
       -------------------------------------------- */

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;

        if (inView) {
          startAnimation();
        } else {
          stopAnimation();
        }
      },
      { threshold: 0 }
    );

    intersectionObserver.observe(host);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    document.addEventListener(
      "visibilitychange",
      onVisibilityChange
    );

    /* --------------------------------------------
       WebGL context loss
       -------------------------------------------- */

    const onContextLost = (event: Event) => {
      event.preventDefault();

      stopAnimation();

      console.error(
        "[HeroScene] WebGL context was lost."
      );

      setWebglUnavailable(true);
    };

    renderer.domElement.addEventListener(
      "webglcontextlost",
      onContextLost
    );

    /* --------------------------------------------
       Initial render
       -------------------------------------------- */

    resize();
    startAnimation();

    /* --------------------------------------------
       Cleanup
       -------------------------------------------- */

    return () => {
      stopAnimation();

      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      );

      interactionSurface.removeEventListener(
        "pointermove",
        onPointerMove
      );

      interactionSurface.removeEventListener(
        "pointerleave",
        onPointerLeave
      );

      renderer.domElement.removeEventListener(
        "webglcontextlost",
        onContextLost
      );

      scene.traverse((object) => {
        const drawable = object as THREE.Object3D & {
          geometry?: THREE.BufferGeometry;
          material?: THREE.Material | THREE.Material[];
        };

        drawable.geometry?.dispose();

        if (Array.isArray(drawable.material)) {
          drawable.material.forEach((material) => {
            material.dispose();
          });
        } else {
          drawable.material?.dispose();
        }
      });

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  /* ========================================================
     JSX
     ======================================================== */

  return (
    <>
      <div
        ref={hostRef}
        aria-hidden="true"
        className="
          absolute inset-0
          h-full w-full
          overflow-hidden
        "
      />

      {webglUnavailable && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
            bg-[radial-gradient(ellipse_at_74%_48%,rgba(145,155,255,0.20),transparent_55%)]
          "
        />
      )}
    </>
  );
}
