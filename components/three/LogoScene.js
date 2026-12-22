"use client";
import { useRef } from "react";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { useGL, damp, LIME } from "@/lib/gl";

// The IFOURHUB mark, extruded in dark titanium, lit by a lime rim light. Follows the pointer and the hero's scroll.
export default function LogoScene({ className = "" }) {
  const ref = useRef(null);
  const { failed } = useGL(ref, ({ THREE, scene, camera, small, reduced }) => {
    camera.position.set(0, 0, small ? 11.5 : 12);
    const root = new THREE.Group();
    scene.add(root);

    // brushed silver: bright metal, fine directional grain, clear lacquer on the face
    const metal = new THREE.MeshPhysicalMaterial({ color: "#c4c8c0", metalness: 1, roughness: 0.32, anisotropy: 0.8, anisotropyRotation: Math.PI / 2, envMapIntensity: 1.5 });
    const face = new THREE.MeshPhysicalMaterial({ color: "#e8eae4", metalness: 1, roughness: 0.24, anisotropy: 0.9, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.6 });

    fetch("/img/mark.svg").then((r) => r.text()).then((txt) => {
      const data = new SVGLoader().parse(txt);
      const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
      const geo = new THREE.ExtrudeGeometry(shapes, { depth: 110, bevelEnabled: true, bevelThickness: 18, bevelSize: 12, bevelSegments: small ? 3 : 6, curveSegments: small ? 10 : 22 });
      geo.center();
      const mesh = new THREE.Mesh(geo, [face, metal]);
      const s = 4.1 / 866;
      mesh.scale.set(s, -s, s);
      root.add(mesh);
    });

    // halo ring and dust
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.55, 0.012, 8, 180), new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0.55 }));
    ring.rotation.x = 1.25; scene.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.3, 0.006, 8, 180), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.12 }));
    ring2.rotation.x = 1.4; ring2.rotation.y = 0.3; scene.add(ring2);

    const N = small ? 160 : 360, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 3 + Math.random() * 5, a = Math.random() * Math.PI * 2, y = (Math.random() - 0.5) * 6;
      pos.set([Math.cos(a) * r, y, Math.sin(a) * r - 2], i * 3);
    }
    const dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: LIME, size: 0.035, transparent: true, opacity: 0.55, depthWrite: false }));
    scene.add(dust);

    const key = new THREE.DirectionalLight("#ffffff", 2.2); key.position.set(3, 4, 6); scene.add(key);
    const rim = new THREE.PointLight(LIME, 45, 20); rim.position.set(-3.5, 1.5, -2.5); scene.add(rim);
    const rim2 = new THREE.PointLight(LIME, 30, 18); rim2.position.set(4, -2.5, 1.5); scene.add(rim2);
    scene.add(new THREE.AmbientLight("#ffffff", 0.15));

    let mx = 0, my = 0, cx = 0, cy = 0, intro = reduced ? 1 : 0, scroll = 0;
    const onMove = (e) => { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; };
    const onScroll = () => { scroll = Math.min(1, scrollY / innerHeight); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return {
      update(t, dt) {
        intro = Math.min(1, intro + dt / 1.8);
        const e = 1 - Math.pow(1 - intro, 4);
        cx = damp(cx, mx, 3, dt); cy = damp(cy, my, 3, dt);
        root.rotation.y = (1 - e) * -2.4 + cx * 0.45 + Math.sin(t * 0.5) * 0.12 + scroll * 1.2;
        root.rotation.x = cy * 0.25 + Math.sin(t * 0.35) * 0.05 - scroll * 0.3;
        root.position.y = Math.sin(t * 0.8) * 0.12 + scroll * 1.5;
        root.scale.setScalar(0.6 + e * 0.4 - scroll * 0.15);
        ring.rotation.z = t * 0.15; ring2.rotation.z = -t * 0.08;
        ring.material.opacity = 0.55 * e; ring2.material.opacity = 0.12 * e;
        dust.rotation.y = t * 0.03;
        rim.intensity = 40 + Math.sin(t * 1.3) * 10;
      },
      dispose() { window.removeEventListener("pointermove", onMove); window.removeEventListener("scroll", onScroll); },
    };
  });
  return (
    <div ref={ref} className={`gl ${className}`}>
      {failed && <img className="gl__fallback" src="/img/mark-light.svg" alt="" />}
    </div>
  );
}
