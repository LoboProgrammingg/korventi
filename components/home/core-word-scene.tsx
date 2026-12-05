"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HOVER_QUERY, runWhileVisible, watchPointer } from "./frame";

/* Scroll-owned (hero timeline): gather pulls the word back into the core, progress opens the core. */
export const coreState = { progress: 0, gather: 0 };

const MAX_DPR = 1.5;
const FOV = 35;
const CAMERA_Z = 10;
const SMALL_SCREEN = 700;
const CORE_POINTS = 2200;
const ORBIT_POINTS = 900;
const WORD_POINTS = 42000;
/* Ring radii, as multiples of the core radius. */
const RINGS = [1.35, 1.65, 1.95];
const SPIN = 0.12;
const TILT = 0.5;
const FOLLOW = 0.05;
const POINTER_FOLLOW = 0.12;
/* Radius (px) of the zone where the solid word breaks into particles around the pointer. */
const HOLE_PX = 120;
const HOLE_PX_SMALL = 78;
/* With WebGL available the DOM word stays hidden while three loads, so the word can form out of the core.
   If three takes longer than this, the DOM word shows instead and the scene later takes over already formed. */
const DOM_FALLBACK_MS = 4000;
const RESIZE_DEBOUNCE_MS = 150;
const FORM_SECONDS = 2.4;
const SOLIDIFY_SECONDS = 0.7;
/* Sampling stride (texture px) when picking particle targets inside the glyphs. */
const SAMPLE_STEP = 2;

const POINTS_VERTEX = /* glsl */ `
attribute float aSeed;
attribute vec3 aU;
attribute vec3 aV;
attribute float aRadius;
attribute float aAngle;
attribute float aSpeed;
uniform float uTime;
uniform float uProgress;
uniform float uSize;
uniform float uDpr;
uniform float uOrbit;
varying float vAlpha;

void main() {
  vec3 p;
  float size = uSize;
  if (uOrbit > 0.5) {
    float a = aAngle + uTime * aSpeed;
    p = (cos(a) * aU + sin(a) * aV) * aRadius;
    // pulses travel along each ring: the movement reads even though the ring is regular
    size *= 0.55 + 1.1 * pow(0.5 + 0.5 * sin(aAngle * 3.0 - uTime * 1.6 + aSeed * 0.6), 6.0);
  } else {
    float breath = 1.0 + 0.05 * sin(dot(position, vec3(3.1, 2.7, 1.9)) + uTime * 0.8);
    p = position * breath;
  }
  // the core opens: every point leaves on its own ray, at its own pace
  p *= 1.0 + uProgress * uProgress * (1.5 + aSeed * 4.0);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float centre = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
  vAlpha = mix(0.3, 1.0, smoothstep(-1.2, 1.2, mv.z - centre)) * (1.0 - uProgress * 0.6);
  gl_PointSize = size * uDpr * (${CAMERA_Z.toFixed(1)} / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const POINTS_FRAGMENT = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float alpha = smoothstep(0.5, 0.32, d) * vAlpha;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(uColor, alpha);
}
`;

/* Word particles: rest on the glyphs, show only while forming, gathering, or inside the pointer zone. */
const WORD_VERTEX = /* glsl */ `
attribute vec3 aStart;
attribute float aSeed;
uniform float uTime;
uniform float uForm;
uniform float uSolid;
uniform float uGather;
uniform float uProgress;
uniform float uSize;
uniform float uDpr;
uniform float uHole;
uniform vec2 uPointer;
uniform vec3 uCore;
varying float vAlpha;

float inOut(float t) {
  return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
}

void main() {
  float formed = inOut(clamp((uForm - aSeed * 0.45) / 0.55, 0.0, 1.0));
  float gathered = inOut(clamp((uGather - (1.0 - aSeed) * 0.35) / 0.65, 0.0, 1.0));
  float t = formed * (1.0 - gathered);
  vec3 p = mix(aStart, position, t);

  // in transit, every particle swings around the core instead of flying straight
  vec2 fromCore = p.xy - uCore.xy;
  p.xy += vec2(-fromCore.y, fromCore.x) * sin(t * 3.14159) * (0.2 + aSeed * 0.3);

  // pointer zone: the glyph boils into particles, pushed out and curled around the pointer
  vec2 d = position.xy - uPointer;
  float hole = max(uHole, 1e-3);
  float zone = 1.0 - smoothstep(hole * 0.45, hole, length(d));
  vec2 dir = d / max(length(d), 1e-4);
  float wobble = sin(uTime * 1.3 + aSeed * 40.0);
  p.xy += (dir * (0.55 + 0.45 * wobble) + vec2(-dir.y, dir.x) * 0.9 * cos(uTime * 0.9 + aSeed * 25.0)) * zone * uHole * 0.32 * t;
  p.z += zone * (aSeed - 0.5) * uHole * 0.8 * t;

  // then the core opens, and the word's particles leave with it
  vec3 out_ = p - uCore;
  p = uCore + out_ * (1.0 + uProgress * uProgress * (1.5 + aSeed * 4.0));

  float shown = max(max(1.0 - uSolid, zone), smoothstep(0.0, 0.08, uGather));
  vAlpha = shown * (1.0 - uProgress * 0.6);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = vAlpha < 0.001 ? 0.0 : uSize * uDpr * (${CAMERA_Z.toFixed(1)} / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

/* Solid word: the glyph raster, with a soft hole where the particles take over. */
const PLANE_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const PLANE_FRAGMENT = /* glsl */ `
uniform sampler2D uMap;
uniform vec3 uColor;
uniform vec2 uViewport;
uniform vec2 uPointerPx;
uniform float uHolePx;
uniform float uSolid;
uniform float uGather;
varying vec2 vUv;

void main() {
  float ink = texture2D(uMap, vUv).a;
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uViewport;
  float holePx = max(uHolePx, 0.5);
  float hole = smoothstep(holePx * 0.35, holePx * 0.85, distance(px, uPointerPx));
  float alpha = ink * hole * uSolid * (1.0 - smoothstep(0.0, 0.08, uGather));
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(uColor, alpha);
}
`;

/** Reads an "r g b" custom property (0–255) as normalised floats. */
function readColor(element: Element, property: string): [number, number, number] {
  const [r, g, b] = getComputedStyle(element)
    .getPropertyValue(property)
    .trim()
    .split(/\s+/)
    .map((channel) => Number(channel) / 255);
  return [r, g, b];
}

function readNumber(element: Element, property: string, fallback: number) {
  const value = parseFloat(getComputedStyle(element).getPropertyValue(property));
  return Number.isFinite(value) ? value : fallback;
}

/** Evenly spread points on a unit sphere (Fibonacci lattice). */
function spherePoints(count: number) {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    positions.set([Math.cos(golden * i) * r, y, Math.sin(golden * i) * r], i * 3);
  }
  return positions;
}

/* Canvas only takes font-stretch keywords; pick the one nearest the line's resting width. */
const STRETCH_KEYWORDS: [number, CanvasFontStretch][] = [
  [62.5, "extra-condensed"],
  [75, "condensed"],
  [87.5, "semi-condensed"],
  [100, "normal"],
  [112.5, "semi-expanded"],
  [125, "expanded"],
];

function nearestStretch(percent: number): CanvasFontStretch {
  return STRETCH_KEYWORDS.reduce((best, entry) =>
    Math.abs(entry[0] - percent) < Math.abs(best[0] - percent) ? entry : best,
  )[1];
}

/**
 * Paints the DOM wordmark's glyphs onto a canvas the size of the hero, each at the
 * box the layout gave it (cells carry no transform, so their boxes are the resting ones).
 */
function rasterWord(word: HTMLElement, host: DOMRect, scale: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(host.width * scale);
  canvas.height = Math.round(host.height * scale);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.scale(scale, scale);
  ctx.fillStyle = "#fff";

  for (const cell of word.querySelectorAll<HTMLElement>(".hero-word__cell")) {
    const glyph = cell.firstElementChild as HTMLElement | null;
    if (!glyph?.textContent) continue;
    const style = getComputedStyle(glyph);
    const text = style.textTransform === "uppercase" ? glyph.textContent.toUpperCase() : glyph.textContent;
    const rest = readNumber(cell.parentElement ?? cell, "--rest", 100);
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    if ("fontStretch" in ctx) ctx.fontStretch = nearestStretch(rest);
    const metrics = ctx.measureText(text);
    const box = cell.getBoundingClientRect();
    const fontHeight = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
    const baseline = box.top - host.top + (box.height - fontHeight) / 2 + metrics.fontBoundingBoxAscent;
    ctx.save();
    ctx.translate(box.left - host.left, baseline);
    ctx.scale(box.width / metrics.width, 1);
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }
  return canvas;
}

/** Random points inside the painted glyphs, in canvas px (scaled back to CSS px). */
function sampleInk(canvas: HTMLCanvasElement, scale: number, count: number) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const inked: number[] = [];
  for (let y = 0; y < height; y += SAMPLE_STEP) {
    for (let x = 0; x < width; x += SAMPLE_STEP) {
      if (data[(y * width + x) * 4 + 3] > 128) inked.push(x, y);
    }
  }
  if (!inked.length) return null;
  const points = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const pick = Math.floor(Math.random() * (inked.length / 2)) * 2;
    points[i * 2] = (inked[pick] + Math.random() * SAMPLE_STEP) / scale;
    points[i * 2 + 1] = (inked[pick + 1] + Math.random() * SAMPLE_STEP) / scale;
  }
  return points;
}

/**
 * Hero scene. The "Kor" is a breathing core of points with particles in orbit ("Venti").
 * The KORVENTI wordmark is drawn here too: it streams out of the core on arrival, rests
 * as solid ink, breaks into particles around the pointer, and is gathered back into the
 * core as the hero scrolls away, before the core opens. The DOM wordmark stays as the
 * fallback (no WebGL, reduced motion) and as the layout the raster copies.
 * Renders through runWhileVisible, so it shares the GSAP ticker with Lenis and ScrollTrigger.
 */
export function CoreWordScene({ reducedMotion }: { reducedMotion: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const hero = wrap?.parentElement;
    const word = hero?.querySelector<HTMLElement>(".hero-word");
    if (!wrap || !hero || !word) return;

    // No WebGL: keep the DOM word and skip downloading three at all.
    const probe = document.createElement("canvas").getContext("webgl2") ?? document.createElement("canvas").getContext("webgl");
    if (!probe) {
      wrap.dataset.gl = "fail";
      return;
    }
    probe.getExtension("WEBGL_lose_context")?.loseContext();

    let cancelled = false;
    let teardown = () => {};
    let domShown = reducedMotion;
    if (!reducedMotion) hero.dataset.word = "pending";
    const fallbackTimer = window.setTimeout(() => {
      domShown = true;
      if (hero.dataset.word === "pending") hero.dataset.word = "dom";
    }, DOM_FALLBACK_MS);

    Promise.all([import("three"), document.fonts.ready]).then(([THREE]) => {
      if (cancelled) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
      } catch {
        wrap.dataset.gl = "fail";
        return;
      }

      window.clearTimeout(fallbackTimer);
      // The word forms as the loader (--loader-time) lifts; if the DOM word had to show, take over formed.
      const loaderTime = getComputedStyle(hero).getPropertyValue("--loader-time").trim();
      const loaderMs = parseFloat(loaderTime) * (loaderTime.endsWith("ms") ? 1 : 1000) || 0;
      const lateArrival = domShown;
      const canvas = renderer.domElement;
      renderer.setClearColor(0x000000, 0);
      if (lateArrival) canvas.style.animation = "none";
      wrap.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
      camera.position.z = CAMERA_Z;
      const core = new THREE.Group();
      scene.add(core);

      const small = wrap.clientWidth < SMALL_SCREEN;
      const scale = small ? 0.6 : 1;
      const holePx = small ? HOLE_PX_SMALL : HOLE_PX;
      const intro = { form: 0, solid: 0 };
      const shared = {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uDpr: { value: 1 },
      };
      const disposables: { dispose: () => void }[] = [];

      const pointsMaterial = (color: string, size: number, orbit: boolean) => {
        const material = new THREE.ShaderMaterial({
          vertexShader: POINTS_VERTEX,
          fragmentShader: POINTS_FRAGMENT,
          transparent: true,
          depthWrite: false,
          uniforms: {
            ...shared,
            uColor: { value: new THREE.Color(...readColor(wrap, color)) },
            uSize: { value: size },
            uOrbit: { value: orbit ? 1 : 0 },
          },
        });
        disposables.push(material);
        return material;
      };

      // Kor — the core
      const coreCount = Math.round(CORE_POINTS * scale);
      const coreGeometry = new THREE.BufferGeometry();
      coreGeometry.setAttribute("position", new THREE.BufferAttribute(spherePoints(coreCount), 3));
      coreGeometry.setAttribute("aSeed", new THREE.BufferAttribute(Float32Array.from({ length: coreCount }, () => Math.random()), 1));
      core.add(new THREE.Points(coreGeometry, pointsMaterial("--white-rgb", small ? 2.6 : 2.4, false)));
      disposables.push(coreGeometry);

      // Venti — the orbits, each ring on its own tilted plane
      const orbitCount = Math.round(ORBIT_POINTS * scale);
      const orbitGeometry = new THREE.BufferGeometry();
      const u = new Float32Array(orbitCount * 3);
      const v = new Float32Array(orbitCount * 3);
      const radius = new Float32Array(orbitCount);
      const angle = new Float32Array(orbitCount);
      const speed = new Float32Array(orbitCount);
      const ringSeed = new Float32Array(orbitCount);
      const planes = RINGS.map((_, ring) => {
        const tilt = new THREE.Euler(0.35 + ring * 0.55, ring * 1.1, ring * 0.4);
        return [new THREE.Vector3(1, 0, 0).applyEuler(tilt), new THREE.Vector3(0, 0, 1).applyEuler(tilt)];
      });
      for (let i = 0; i < orbitCount; i++) {
        const ring = i % RINGS.length;
        const [axisU, axisV] = planes[ring];
        u.set([axisU.x, axisU.y, axisU.z], i * 3);
        v.set([axisV.x, axisV.y, axisV.z], i * 3);
        radius[i] = RINGS[ring];
        angle[i] = ((Math.floor(i / RINGS.length) * RINGS.length) / orbitCount) * Math.PI * 2;
        speed[i] = (ring % 2 ? -1 : 1) * (0.06 + ring * 0.025);
        ringSeed[i] = ring / RINGS.length;
      }
      orbitGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(orbitCount * 3), 3));
      orbitGeometry.setAttribute("aU", new THREE.BufferAttribute(u, 3));
      orbitGeometry.setAttribute("aV", new THREE.BufferAttribute(v, 3));
      orbitGeometry.setAttribute("aRadius", new THREE.BufferAttribute(radius, 1));
      orbitGeometry.setAttribute("aAngle", new THREE.BufferAttribute(angle, 1));
      orbitGeometry.setAttribute("aSpeed", new THREE.BufferAttribute(speed, 1));
      orbitGeometry.setAttribute("aSeed", new THREE.BufferAttribute(ringSeed, 1));
      // positions are computed in the shader, so the CPU bounds are meaningless
      orbitGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), RINGS[RINGS.length - 1] * 6);
      core.add(new THREE.Points(orbitGeometry, pointsMaterial("--ink-rgb", small ? 3.4 : 3.2, true)));
      disposables.push(orbitGeometry);

      // The word — reduced motion keeps the DOM wordmark instead
      const ink = new THREE.Color(...readColor(wrap, "--ink-rgb"));
      const wordUniforms = {
        uForm: { value: 0 },
        uSolid: { value: 0 },
        uGather: { value: 0 },
        uSize: { value: small ? 1.9 : 1.7 },
        uHole: { value: 1 },
        uPointer: { value: new THREE.Vector2(1e4, 1e4) },
        uCore: { value: new THREE.Vector3() },
        uColor: { value: ink },
      };
      const planeUniforms = {
        uMap: { value: null as InstanceType<typeof THREE.CanvasTexture> | null },
        uColor: { value: ink },
        uViewport: { value: new THREE.Vector2(1, 1) },
        uPointerPx: { value: new THREE.Vector2(-1e4, -1e4) },
        uHolePx: { value: holePx },
        uSolid: wordUniforms.uSolid,
        uGather: wordUniforms.uGather,
      };
      const wordGeometry = new THREE.BufferGeometry();
      const wordMaterial = new THREE.ShaderMaterial({
        vertexShader: WORD_VERTEX,
        fragmentShader: POINTS_FRAGMENT,
        transparent: true,
        depthWrite: false,
        uniforms: { ...shared, ...wordUniforms },
      });
      const planeMaterial = new THREE.ShaderMaterial({
        vertexShader: PLANE_VERTEX,
        fragmentShader: PLANE_FRAGMENT,
        transparent: true,
        depthWrite: false,
        uniforms: planeUniforms,
      });
      const planeGeometry = new THREE.PlaneGeometry(1, 1);
      const plane = new THREE.Mesh(planeGeometry, planeMaterial);
      const wordPoints = new THREE.Points(wordGeometry, wordMaterial);
      plane.renderOrder = 1;
      wordPoints.renderOrder = 2;
      wordPoints.frustumCulled = false;
      disposables.push(wordGeometry, wordMaterial, planeMaterial, planeGeometry);
      let wordReady = false;

      let unit = 1;
      let wordLive = false;
      const showWord = () => {
        if (wordReady && wordLive && !plane.parent) scene.add(plane, wordPoints);
        hero.dataset.word = wordReady && wordLive ? "gl" : "dom";
      };

      const buildWord = () => {
        const host = hero.getBoundingClientRect();
        const rasterScale = Math.min(window.devicePixelRatio || 1, MAX_DPR);
        const raster = rasterWord(word, host, rasterScale);
        const count = Math.round(WORD_POINTS * scale);
        const targets = raster && sampleInk(raster, rasterScale, count);
        if (!raster || !targets) return false;

        const position = new Float32Array(count * 3);
        const start = new Float32Array(count * 3);
        const seed = new Float32Array(count);
        const coreRadius = core.scale.x;
        const direction = new THREE.Vector3();
        for (let i = 0; i < count; i++) {
          position[i * 3] = (targets[i * 2] - host.width / 2) * unit;
          position[i * 3 + 1] = (host.height / 2 - targets[i * 2 + 1]) * unit;
          direction.randomDirection().multiplyScalar(coreRadius * Math.cbrt(Math.random()));
          start.set([core.position.x + direction.x, core.position.y + direction.y, direction.z], i * 3);
          seed[i] = Math.random();
        }
        wordGeometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
        wordGeometry.setAttribute("aStart", new THREE.BufferAttribute(start, 3));
        wordGeometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));

        planeUniforms.uMap.value?.dispose();
        const texture = new THREE.CanvasTexture(raster);
        texture.generateMipmaps = false;
        texture.minFilter = THREE.LinearFilter;
        planeUniforms.uMap.value = texture;
        plane.scale.set(host.width * unit, host.height * unit, 1);
        planeUniforms.uViewport.value.set(host.width, host.height);
        wordUniforms.uCore.value.copy(core.position);
        wordUniforms.uHole.value = holePx * unit;
        return true;
      };

      // The core sits where the CSS puts it (--core-x/y as fractions, --core-r of the shorter side).
      const resize = () => {
        const width = wrap.clientWidth;
        const height = wrap.clientHeight;
        if (!width || !height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height, false);
        shared.uDpr.value = dpr;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        unit = (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAMERA_Z) / height;
        core.position.set(
          (readNumber(wrap, "--core-x", 0.5) - 0.5) * width * unit,
          (0.5 - readNumber(wrap, "--core-y", 0.5)) * height * unit,
          0,
        );
        core.scale.setScalar(readNumber(wrap, "--core-r", 0.25) * Math.min(width, height) * unit);

      };

      let builtSize = "";
      const rebuildWord = () => {
        const size = `${wrap.clientWidth}x${wrap.clientHeight}`;
        if (reducedMotion || size === builtSize) return;
        builtSize = size;
        wordReady = buildWord();
        showWord();
      };

      const pointer = watchPointer();
      // With a mouse, the zone closes while the pointer rests, so the word sits solid; touch keeps it roaming.
      const hoverDevice = window.matchMedia(HOVER_QUERY).matches;
      let holePower = 0;
      const tilt = { x: 0, y: 0 };
      const eased = { x: 1e4, y: 1e4 };
      let spin = 0;

      let last = performance.now();
      const draw = (now: number) => {
        const deltaSeconds = Math.min(now - last, 50) / 1000;
        last = now;
        const rect = wrap.getBoundingClientRect();
        const target = pointer.read(now, rect);
        tilt.x += (((target.y - rect.top) / rect.height - 0.5) * TILT - tilt.x) * FOLLOW;
        tilt.y += (((target.x - rect.left) / rect.width - 0.5) * TILT - tilt.y) * FOLLOW;
        spin += deltaSeconds * SPIN;
        core.rotation.set(tilt.x, spin + tilt.y, 0);
        shared.uTime.value = now / 1000;
        shared.uProgress.value = coreState.progress;

        if (wordReady && wordLive) {
          holePower += ((hoverDevice && pointer.idle(now) ? 0 : 1) - holePower) * FOLLOW;
          wordUniforms.uHole.value = holePx * unit * holePower;
          planeUniforms.uHolePx.value = holePx * holePower;
          const px = target.x - rect.left;
          const py = target.y - rect.top;
          eased.x = eased.x > 9e3 ? px : eased.x + (px - eased.x) * POINTER_FOLLOW;
          eased.y = eased.y > 9e3 ? py : eased.y + (py - eased.y) * POINTER_FOLLOW;
          planeUniforms.uPointerPx.value.set(eased.x, eased.y);
          wordUniforms.uPointer.value.set((eased.x - rect.width / 2) * unit, (rect.height / 2 - eased.y) * unit);
          wordUniforms.uForm.value = intro.form;
          wordUniforms.uSolid.value = intro.solid;
          wordUniforms.uGather.value = coreState.gather;
        }
        renderer.render(scene, camera);
      };

      // setSize clears the drawing buffer: draw at once so no frame is presented empty
      let rebuildTimer = 0;
      const resizer = new ResizeObserver(() => {
        resize();
        draw(performance.now());
        window.clearTimeout(rebuildTimer);
        rebuildTimer = window.setTimeout(rebuildWord, RESIZE_DEBOUNCE_MS);
      });

      resize();
      rebuildWord();
      wordLive = true;
      showWord();
      const introTimeline = gsap.timeline({ paused: lateArrival, delay: Math.max(0, loaderMs - performance.now()) / 1000 });
      if (lateArrival) Object.assign(intro, { form: 1, solid: 1 });
      else {
        introTimeline
          .to(intro, { form: 1, duration: FORM_SECONDS, ease: "none" })
          .to(intro, { solid: 1, duration: SOLIDIFY_SECONDS, ease: "power2.out" });
      }
      draw(last);
      wrap.dataset.gl = "on";
      resizer.observe(wrap);
      // reduced motion keeps the single still frame drawn above
      let stopLoop = reducedMotion ? () => {} : runWhileVisible(wrap, draw);

      // shortcut: a lost context hands the hero back to the DOM word until reload; restore it if that shows up in the field
      const onLost = (event: Event) => {
        event.preventDefault();
        stopLoop();
        stopLoop = () => {};
        wrap.dataset.gl = "fail";
        hero.dataset.word = "dom";
      };
      canvas.addEventListener("webglcontextlost", onLost);

      teardown = () => {
        window.clearTimeout(rebuildTimer);
        introTimeline.kill();
        stopLoop();
        resizer.disconnect();
        canvas.removeEventListener("webglcontextlost", onLost);
        pointer.stop();
        planeUniforms.uMap.value?.dispose();
        disposables.forEach((item) => item.dispose());
        renderer.dispose();
        renderer.forceContextLoss();
        canvas.remove();
        wrap.dataset.gl = "off";
        delete hero.dataset.word;
      };
    });

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      teardown();
      delete hero.dataset.word;
    };
  }, [reducedMotion]);

  return <div ref={wrapRef} className="core-scene" data-gl="off" aria-hidden="true" />;
}
