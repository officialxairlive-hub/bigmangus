"use client";

import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping,
  AmbientLight,
  CanvasTexture,
  CircleGeometry,
  DirectionalLight,
  DoubleSide,
  EquirectangularReflectionMapping,
  Group,
  LatheGeometry,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Scene,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from "three";
import s from "@/styles/hero.module.css";

type Variant = "wheel" | "intro";

/* ---- intro choreography constants (seconds / world units) ---- */
const CAM_Z_FAR = 25; // the dolly starts here
const CAM_Z_NEAR = 15.5; // …and settles here. Framing is computed for NEAR,
// so the size the design asks for is the size you actually get once parked.
const REVEAL_S = 2.6; // angular travel decays to a stop over this long
const DOLLY_S = 3.0;
const ORIENT_S = 2.4;
const SCALE_S = 1.6;
const IDLE_W = 0.42; // rad/s of residual turn after the whip
/** The settled round spans this fraction of the frame WIDTH. */
const INTRO_WIDTH = 0.44;

/**
 * A single 9mm 3D cartridge, geometry only (no image assets).
 *
 * - `variant="wheel"` — posed inside the product-wheel hub: the round turns
 *   slowly on its own long axis and leans gently with the pointer.
 * - `variant="intro"` — cinematic intro choreography: the round flies in, whips
 *   through ~2.6 turns and settles while the camera pushes in. Self-driving, no
 *   pointer input, and driven off the wall clock so its motion stays in step
 *   with the CSS beats that share the same timeline.
 */
export default function Bullet3D({
  className,
  variant = "wheel",
  onReady,
}: {
  className?: string;
  variant?: Variant;
  /** Fires once, after the scene has rendered its first frame — used by the
   *  intro to start its reveal only when the round is actually on stage. */
  onReady?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // kept in a ref so a new callback identity never tears down the WebGL scene
  const onReadyRef = useRef(onReady);
  const readyRef = useRef(false);
  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isIntro = variant === "intro";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
        // at 2x the device pixels are already tiny, so MSAA is invisible and
        // only costs fill rate — the main thing that makes this feel heavy
        antialias: dpr < 1.75,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      canvas.dataset.failed = "true";
      return;
    }

    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = isIntro ? 1.4 : 1.3;

    const scene = new Scene();
    const camera = new PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, isIntro ? CAM_Z_FAR : 16);

    /* ---------------- studio environment ----------------
       Metals are lit almost entirely by what they reflect, so this map is what
       makes the brass read as brass. Authored in normalised coordinates at
       1024x512 — the higher resolution keeps the speculars crisp instead of
       smeared, which is most of the perceived quality difference. */
    const ENV_W = 1024;
    const ENV_H = 512;
    const envCanvas = document.createElement("canvas");
    envCanvas.width = ENV_W;
    envCanvas.height = ENV_H;
    const eg = envCanvas.getContext("2d")!;
    eg.fillStyle = "#181613";
    eg.fillRect(0, 0, ENV_W, ENV_H);
    const softBox = (
      nx: number,
      ny: number,
      nw: number,
      nh: number,
      col: string,
      blur: number,
    ) => {
      eg.save();
      eg.filter = `blur(${blur}px)`;
      eg.fillStyle = col;
      eg.fillRect(nx * ENV_W, ny * ENV_H, nw * ENV_W, nh * ENV_H);
      eg.restore();
    };

    // key softbox, upper left
    softBox(0.039, 0.141, 0.449, 0.375, "#ffffff", 34);
    // warm overhead
    softBox(0.332, 0.023, 0.41, 0.289, "#fff6e2", 42);
    // warm bounce, camera right
    softBox(0.645, 0.461, 0.305, 0.172, "#ffe3a8", 26);
    // low amber floor bounce
    softBox(0.215, 0.766, 0.586, 0.203, "#6d5226", 42);
    // crisp vertical strip — this is what puts a hard specular line on the case
    softBox(0.117, 0.586, 0.086, 0.086, "#ffffff", 9);
    softBox(0.844, 0.219, 0.066, 0.133, "#ffffff", 13);
    softBox(0.488, 0.836, 0.176, 0.102, "#ffffff", 20);
    if (isIntro) {
      // extra warm key so the brass reads gold against pure black
      softBox(0.586, 0.039, 0.391, 0.352, "#ffd27a", 40);
      // a tight highlight to keep the highlight from going mushy
      softBox(0.22, 0.42, 0.055, 0.11, "#ffffff", 12);
      softBox(0.71, 0.63, 0.09, 0.16, "#ffcf7a", 18);
    }
    const envTex = new CanvasTexture(envCanvas);
    envTex.mapping = EquirectangularReflectionMapping;
    envTex.colorSpace = SRGBColorSpace;
    const pmrem = new PMREMGenerator(renderer);
    const envRT = pmrem.fromEquirectangular(envTex);
    scene.environment = envRT.texture;
    pmrem.dispose();
    envTex.dispose();

    /* ---------------- lights ---------------- */
    const key = new DirectionalLight(0xfff2dc, isIntro ? 3.1 : 2.4);
    key.position.set(-4, 6, 8);
    scene.add(key);
    const fill = new DirectionalLight(0xffe9c4, 1.1);
    fill.position.set(4, -4, 6);
    scene.add(fill);
    const rim = new PointLight(0xf5c842, isIntro ? 3.4 : 1.8, 30);
    rim.position.set(5, -2.4, 4);
    scene.add(rim);
    const rim2 = new PointLight(0xffda74, isIntro ? 2.2 : 0, 30);
    rim2.position.set(-5, 2.6, 3);
    scene.add(rim2);
    scene.add(new AmbientLight(0xffffff, isIntro ? 0.32 : 0.5));

    /* ---------------- 9mm cartridge geometry ---------------- */
    const root = new Group();
    const cartridge = new Group();
    const round = new Group();
    cartridge.add(round);
    root.add(cartridge);
    scene.add(root);

    const caseProfile: [number, number][] = [
      [0, 0],
      [0.468, 0],
      [0.496, 0.025],
      [0.496, 0.105],
      [0.47, 0.13],
      [0.438, 0.15],
      [0.438, 0.205],
      [0.472, 0.24],
      [0.494, 0.28],
      [0.482, 1.895],
      [0.474, 1.915],
      [0.452, 1.915],
      [0.452, 1.86],
    ];
    const bulletProfile: [number, number][] = [
      [0, 1.86],
      [0.451, 1.86],
      [0.451, 2.3],
    ];
    const OGIVE_STEPS = 40;
    for (let i = 1; i <= OGIVE_STEPS; i++) {
      const ph = (i / OGIVE_STEPS) * (Math.PI / 2);
      bulletProfile.push([0.451 * Math.cos(ph), 2.3 + 0.67 * Math.sin(ph)]);
    }

    // a round silhouette on a thin cylinder shows faceting badly, and the
    // cost of more segments here is negligible
    const lathe = (pts: [number, number][]) =>
      new LatheGeometry(
        pts.map((p) => new Vector2(p[0], p[1])),
        144,
      );

    const brassMat = new MeshPhysicalMaterial({
      side: DoubleSide,
      color: 0xdcb46a,
      metalness: 1,
      roughness: 0.22,
      clearcoat: 0.3,
      clearcoatRoughness: 0.25,
      envMapIntensity: 2.7,
    });
    const jacketMat = new MeshPhysicalMaterial({
      side: DoubleSide,
      color: 0xe4c88f,
      metalness: 1,
      roughness: 0.3,
      envMapIntensity: 2.4,
    });
    const primerMat = new MeshPhysicalMaterial({
      color: 0xcdd1d6,
      metalness: 1,
      roughness: 0.28,
      envMapIntensity: 1.8,
      side: DoubleSide,
    });

    const caseMesh = new Mesh(lathe(caseProfile), brassMat);
    const bulletMesh = new Mesh(lathe(bulletProfile), jacketMat);
    const primerMesh = new Mesh(new CircleGeometry(0.2, 48), primerMat);
    primerMesh.rotation.x = Math.PI / 2;

    for (const m of [caseMesh, bulletMesh, primerMesh]) {
      m.position.y -= 1.485;
      round.add(m);
    }

    // lie the round on its side in the stage
    cartridge.rotation.z = -Math.PI / 2;

    /* ---------------- sizing ----------------
       Framing is computed against CAM_Z_NEAR, the distance the dolly *settles*
       at, so the settled size is the size the design asks for. Computing it
       against the far distance instead would leave the round 1.6x oversized
       once the camera arrived. */
    const REF_Z = isIntro ? CAM_Z_NEAR : 16;
    let baseScale = 1;
    let revMul = isIntro ? 0.78 : 1;

    const fit = () => {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const visH = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * REF_Z;
      const visW = visH * camera.aspect;
      const target = isIntro
        ? visW * INTRO_WIDTH // a fraction of the frame width, either aspect
        : Math.min(visW, visH) * (w / h < 1 ? 0.5 : 0.31);
      baseScale = target / 2.97;
      root.scale.setScalar(baseScale * revMul);
      renderer.render(scene, camera);

      if (!readyRef.current) {
        readyRef.current = true;
        onReadyRef.current?.();
      }
    };

    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    fit();

    /* ---------------- pointer lean (wheel variant only) ---------------- */
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!reduce && !isIntro)
      window.addEventListener("pointermove", onPointer, { passive: true });

    /* ---------------- render loop ---------------- */
    const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
    // zero velocity at x = 1, which is what removes the kink where the whip
    // hands over to the idle turn
    const easeOutQuint = (x: number) => 1 - Math.pow(1 - x, 5);
    const smoothstep = (x: number) => {
      const t = clamp01(x);
      return t * t * (3 - 2 * t);
    };
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    let raf = 0;
    let running = false;
    let onScreen = true;
    let last = performance.now();
    let spin = 0;
    // wall-clock origin, so a dropped frame can never leave the 3D choreography
    // drifting behind the CSS beats that run on the same timeline
    let originT = -1;
    let pausedAt = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (originT < 0) originT = now;

      if (isIntro) {
        const t = Math.max(0, (now - originT) / 1000);

        // angular travel: a decayed whip that comes to rest, then a slow turn
        // whose weight ramps in smoothly instead of snapping on
        const travel = Math.PI * 5.2 * easeOutQuint(clamp01(t / REVEAL_S));
        const idle = IDLE_W * Math.max(0, t - REVEAL_S * 0.72);
        spin = travel + idle * smoothstep((t - (REVEAL_S - 0.5)) / 1.2);
        round.rotation.y = spin;

        // camera push-in, settling well before the cold open ends
        const dp = easeOutQuint(clamp01(t / DOLLY_S));
        camera.position.z = lerp(CAM_Z_FAR, CAM_Z_NEAR, dp);
        camera.position.y = Math.sin(t * 0.55) * 0.18 * dp;

        // from a three-quarter hero angle to a clean profile
        const oe = easeOutQuint(clamp01(t / ORIENT_S));
        cartridge.rotation.y = lerp(1.15, -0.3, oe);
        cartridge.rotation.z = lerp(-Math.PI / 2 - 0.5, -Math.PI / 2, oe);
        cartridge.rotation.x = Math.sin(t * 0.6) * 0.05;

        // scale sets in as the round arrives, then barely breathes
        revMul = lerp(0.78, 1, easeOutQuint(clamp01(t / SCALE_S)));
        root.scale.setScalar(baseScale * revMul);
        root.position.y = Math.sin(t * 0.85) * 0.055;

        // warm rim "ignites" over the first beat, then holds steady. The
        // flicker decays to nothing so it never reads as a stutter.
        const ig = clamp01(t / 1.2);
        const flick = 1 - ig;
        rim.intensity = 1.3 + ig * 2.3 + Math.sin(t * 8.5) * 0.3 * flick;
        rim2.intensity = 1.75 + Math.sin(t * 5.5) * 0.25 * (1 - ig * 0.7);
      } else {
        px += (tx - px) * 0.05;
        py += (ty - py) * 0.05;

        // slow own-axis turn + gentle pointer lean
        spin += dt * 0.28;
        round.rotation.y = spin;
        cartridge.rotation.y = -0.34 + px * 0.42;
        cartridge.rotation.x = py * 0.3;
      }

      renderer.render(scene, camera);
    };

    const play = () => {
      if (running || reduce) return;
      running = true;
      const now = performance.now();
      // push the origin forward by however long we were paused, so resuming
      // resumes rather than jumping
      if (pausedAt > 0 && originT > 0) originT += now - pausedAt;
      pausedAt = 0;
      last = now;
      frame();
    };
    const pause = () => {
      if (!running) return;
      running = false;
      pausedAt = performance.now();
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        onScreen && !document.hidden ? play() : pause();
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (reduce) return;
      document.hidden ? pause() : onScreen && play();
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reduce) {
      spin = 0.6;
      round.rotation.y = spin;
      cartridge.rotation.y = -0.34;
      renderer.render(scene, camera);
    } else {
      play();
    }

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);

      caseMesh.geometry.dispose();
      bulletMesh.geometry.dispose();
      primerMesh.geometry.dispose();
      brassMat.dispose();
      jacketMat.dispose();
      primerMat.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, [variant]);

  return (
    <canvas ref={canvasRef} className={className ?? s.canvas} aria-hidden />
  );
}
