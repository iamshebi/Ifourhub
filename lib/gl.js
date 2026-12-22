"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export const LIME = new THREE.Color("#ADE052");

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch { return false; }
}

export const isSmall = () => typeof window !== "undefined" && window.matchMedia("(max-width: 900px)").matches;
export const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Mounts a three.js scene in `ref`. `build(ctx)` returns { update(t, dt), resize?(w, h), dispose? }.
 * Renders only while the container is near the viewport; one frame when motion is reduced.
 */
export function useGL(ref, build, deps = []) {
  const [failed, setFailed] = useState(false);
  const api = useRef(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    if (!hasWebGL()) { setFailed(true); return; }
    const small = isSmall();
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !small, alpha: true, powerPreference: "high-performance" });
    } catch { setFailed(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

    const ctx = { THREE, scene, camera, renderer, small, reduced: prefersReduced() };
    const inst = build(ctx) || {};
    api.current = inst;

    const size = () => {
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      inst.resize && inst.resize(w, h);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(host);

    let visible = false, raf = 0, last = performance.now(), t = 0;
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
      inst.update && inst.update(t, dt);
      renderer.render(scene, camera);
      if (visible && !ctx.reduced) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { last = performance.now(); raf = requestAnimationFrame(frame); }
    }, { rootMargin: "200px 0px" });
    io.observe(host);
    // reduced motion: re-render on scroll so scroll-linked states still update
    const onScroll = () => { if (ctx.reduced && visible) requestAnimationFrame(frame); };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      inst.dispose && inst.dispose();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) [].concat(o.material).forEach((m) => { m.map && m.map.dispose(); m.dispose(); });
      });
      envTex.dispose(); pmrem.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return { failed, api };
}

/** Smoothly follows a target value. */
export const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const seg = (p, a, b) => clamp01((p - a) / (b - a));
export const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export { finishAt } from "./finish";
