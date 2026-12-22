"use client";
import { useRef } from "react";
import { useGL, damp, seg, ease, LIME } from "@/lib/gl";

// A tilted night map of Taliparamba-style streets. The 5 km ring draws itself, a route runs to a home,
// then the dashed outer ring and a second route show the area with a fuel charge.
export default function MapScene({ progress, labels, className = "" }) {
  const ref = useRef(null);
  const labelRefs = useRef([]);
  const { failed } = useGL(ref, ({ THREE, scene, camera, small }) => {
    const world = new THREE.Group(); scene.add(world);
    scene.fog = new THREE.Fog("#0d0e0c", 14, 30);
    let rand = 7; const rnd = () => ((rand = (rand * 16807) % 2147483647) / 2147483647);

    // ground
    const ground = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshStandardMaterial({ color: "#121410", roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; world.add(ground);

    // streets: a warped grid
    const pts = [];
    const warp = (x, z) => [x + Math.sin(z * 0.35) * 0.4, z + Math.sin(x * 0.3) * 0.4];
    for (let i = -12; i <= 12; i += 1.5) {
      for (let j = -12; j < 12; j += 0.5) {
        const [a, b] = warp(i, j), [c, d] = warp(i, j + 0.5), [e, f] = warp(j, i), [g, h] = warp(j + 0.5, i);
        if (a * a + b * b < 150) pts.push(a, 0.01, b, c, 0.01, d);
        if (e * e + f * f < 150) pts.push(e, 0.01, f, g, 0.01, h);
      }
    }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    world.add(new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ color: "#3a3f34", transparent: true, opacity: 0.8 })));

    // buildings between the streets
    const n = small ? 260 : 520;
    const blocks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: "#1d2019", metalness: 0.3, roughness: 0.7 }), n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
    let placed = 0;
    for (let i = 0; i < n * 3 && placed < n; i++) {
      const x = (rnd() - 0.5) * 24, z = (rnd() - 0.5) * 24;
      if (x * x + z * z > 140 || x * x + z * z < 1.2) continue;
      const gx = x - Math.round(x / 1.5) * 1.5, gz = z - Math.round(z / 1.5) * 1.5;
      if (Math.abs(gx) < 0.32 || Math.abs(gz) < 0.32) continue;
      const h = 0.06 + Math.pow(rnd(), 3) * 0.55;
      ps.set(x, h / 2, z); sc.set(0.3 + rnd() * 0.25, h, 0.3 + rnd() * 0.25);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin(z * 0.35) * 0.2);
      m.compose(ps, q, sc); blocks.setMatrixAt(placed++, m);
    }
    blocks.count = placed; world.add(blocks);

    // 5 km ring (radius 5 units) and fill
    const circle = (r, seg = 256) => { const a = []; for (let i = 0; i <= seg; i++) { const t = (i / seg) * Math.PI * 2; a.push(new THREE.Vector3(Math.sin(t) * r, 0.04, -Math.cos(t) * r)); } return a; };
    const ringG = new THREE.BufferGeometry().setFromPoints(circle(5));
    const ring = new THREE.Line(ringG, new THREE.LineBasicMaterial({ color: LIME, toneMapped: false }));
    world.add(ring);
    const ringTube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(circle(5, 64), true), 256, 0.03, 6, true), new THREE.MeshBasicMaterial({ color: LIME, toneMapped: false }));
    world.add(ringTube);
    const fill = new THREE.Mesh(new THREE.CircleGeometry(5, 96), new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0, depthWrite: false }));
    fill.rotation.x = -Math.PI / 2; fill.position.y = 0.02; world.add(fill);
    const outer = new THREE.Line(new THREE.BufferGeometry().setFromPoints(circle(8.2)), new THREE.LineDashedMaterial({ color: "#c9cbc2", dashSize: 0.18, gapSize: 0.22, transparent: true, opacity: 0 }));
    outer.computeLineDistances(); world.add(outer);

    // shop pin with pulse
    const pin = new THREE.Group(); world.add(pin);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.2, 12), new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0.7, toneMapped: false })); beam.position.y = 1.1; pin.add(beam);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), new THREE.MeshBasicMaterial({ color: LIME, toneMapped: false })); head.position.y = 2.25; pin.add(head);
    const pulse = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 48), new THREE.MeshBasicMaterial({ color: LIME, transparent: true, side: THREE.DoubleSide, toneMapped: false })); pulse.rotation.x = -Math.PI / 2; pulse.position.y = 0.05; pin.add(pulse);
    const light = new THREE.PointLight(LIME, 30, 8); light.position.y = 1; pin.add(light);

    // routes
    const route = (pts3) => {
      const curve = new THREE.CatmullRomCurve3(pts3.map(([x, z]) => new THREE.Vector3(x, 0.06, z)));
      const geo = new THREE.TubeGeometry(curve, 160, 0.055, 8, false);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }));
      mesh.geometry.setDrawRange(0, 0); world.add(mesh);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false })); dot.visible = false; world.add(dot);
      const home = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.35, 4), new THREE.MeshStandardMaterial({ color: "#f1f2ec", emissive: "#f1f2ec", emissiveIntensity: 0.3 }));
      const end = curve.getPoint(1); home.position.set(end.x, 0.3, end.z); home.rotation.y = Math.PI / 4; home.scale.setScalar(0.001); world.add(home);
      return { curve, mesh, dot, home, count: geo.index.count };
    };
    const r1 = route([[0, 0], [0.75, -0.5], [1.5, -0.5], [2.1, -1.2], [2.6, -1.5], [3.0, -2.3]]);
    const r2 = route([[0, 0], [-1.5, 0.3], [-3, 0.9], [-4.5, 1.2], [-6, 2.4], [-7.3, 2.9]]);
    r2.mesh.material.color.set("#c9cbc2"); r2.dot.material.color.set("#c9cbc2");

    scene.add(new THREE.HemisphereLight("#cfd6c4", "#0d0e0c", 0.6));
    const moon = new THREE.DirectionalLight("#ffffff", 0.8); moon.position.set(-5, 10, 4); scene.add(moon);

    let p = progress ? progress.get() : 0, vw = 1, vh = 1, scale = 1, lift = 0;
    const v = new THREE.Vector3();
    const anchors = [[0, 2.6, 0], [3.0, 0.7, -2.3], [-7.3, 0.7, 2.9], [4.75, 0.1, -1.6]];

    return {
      resize(w, h) { vw = w; vh = h; const tall = w / h < 0.9; scale = tall ? 1.55 : 1; lift = tall && progress ? 2.6 : 0; scene.fog.near = 14 * scale; scene.fog.far = 30 * scale; },
      update(t, dt) {
        const target = progress ? progress.get() : (t * 0.06) % 1.15;
        p = damp(p, Math.min(1, target), progress ? 6 : 2, dt);
        const a = ease(seg(p, 0.02, 0.32)), b = seg(p, 0.34, 0.58), c = ease(seg(p, 0.62, 0.76)), d = seg(p, 0.78, 0.98);
        const ang = -0.5 + p * 0.9 + Math.sin(t * 0.1) * 0.05;
        const dist = (15 - a * 2) * scale, h = (9.5 - a * 1.5) * scale;
        camera.position.set(Math.sin(ang) * dist, h, Math.cos(ang) * dist);
        camera.lookAt(-0.6 * c + Math.sin(ang) * lift, 0, Math.cos(ang) * lift);
        ring.geometry.setDrawRange(0, Math.floor(257 * a));
        ringTube.geometry.setDrawRange(0, Math.floor(ringTube.geometry.index.count * a / 3) * 3);
        fill.material.opacity = 0.06 * a + Math.sin(t * 1.5) * 0.01 * a;
        outer.material.opacity = 0.7 * c;
        [[r1, b], [r2, d]].forEach(([r, k]) => {
          r.mesh.geometry.setDrawRange(0, Math.floor(r.count * k / 3) * 3);
          r.dot.visible = k > 0 && k < 1; r.curve.getPoint(Math.min(1, k), r.dot.position); r.dot.position.y = 0.12;
          r.home.scale.setScalar(Math.max(0.001, ease(seg(k, 0.85, 1))));
        });
        const s = (t * 0.8) % 1; pulse.scale.setScalar(1 + s * 6); pulse.material.opacity = (1 - s) * 0.8;
        head.position.y = 2.25 + Math.sin(t * 2) * 0.05;
        // HTML labels follow their 3D anchors
        const vis = [1, b > 0.95 ? 1 : 0, d > 0.95 ? 1 : 0, a > 0.98 ? 1 : 0];
        anchors.forEach((an, i) => {
          const el = labelRefs.current[i]; if (!el) return;
          v.set(...an).project(camera);
          el.style.transform = `translate(${(v.x * 0.5 + 0.5) * vw}px, ${(-v.y * 0.5 + 0.5) * vh}px) translate(-50%, -130%)`;
          el.style.opacity = vis[i];
        });
      },
    };
  });
  return (
    <div ref={ref} className={`gl map3d ${className}`}>
      {failed && <img className="gl__fallback" src="/img/mark-light.svg" alt="" />}
      {!failed && (labels || []).map((l, i) => (
        <span key={l} ref={(el) => (labelRefs.current[i] = el)} className={`map3d__label ${i === 2 ? "is-fuel" : ""}`} aria-hidden="true">{l}</span>
      ))}
    </div>
  );
}
