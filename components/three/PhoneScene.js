"use client";
import { useRef } from "react";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { useGL, damp, seg, ease, LIME, finishAt } from "@/lib/gl";

const W = 1.52, H = 3.12, D = 0.17, R = 0.25;

function rounded(THREE, w, h, r, hole) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  if (hole) s.holes.push(rounded(THREE, w - hole * 2, h - hole * 2, Math.max(0.02, r - hole)));
  return s;
}
function plane(THREE, w, h, r) {
  const g = new THREE.ShapeGeometry(rounded(THREE, w, h, r), 24);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h);
  return g;
}

function screenTexture(THREE, onReady) {
  const c = document.createElement("canvas"); c.width = 600; c.height = 1232;
  const g = c.getContext("2d");
  const draw = (word) => {
    g.fillStyle = "#070806"; g.fillRect(0, 0, 600, 1232);
    let rg = g.createRadialGradient(140, 300, 0, 140, 300, 520); rg.addColorStop(0, "rgba(173,224,82,.85)"); rg.addColorStop(1, "rgba(173,224,82,0)");
    g.fillStyle = rg; g.fillRect(0, 0, 600, 1232);
    rg = g.createRadialGradient(520, 980, 0, 520, 980, 560); rg.addColorStop(0, "rgba(60,110,40,.9)"); rg.addColorStop(1, "rgba(20,40,15,0)");
    g.fillStyle = rg; g.fillRect(0, 0, 600, 1232);
    g.fillStyle = "#000"; g.beginPath(); g.roundRect(215, 34, 170, 50, 25); g.fill();
    g.fillStyle = "#fff"; g.textAlign = "center";
    g.font = "500 30px Helvetica, Arial, sans-serif"; g.fillText("Sunday 20 December", 300, 196);
    g.font = "600 170px Helvetica, Arial, sans-serif"; g.fillText("10:00", 300, 360);
    g.fillStyle = "rgba(20,22,18,.62)"; g.beginPath(); g.roundRect(48, 860, 504, 250, 44); g.fill();
    if (word) g.drawImage(word, 88, 902, 220, 28);
    g.fillStyle = "rgba(255,255,255,.7)"; g.textAlign = "left"; g.font = "500 26px Helvetica, Arial, sans-serif";
    g.fillText("Battery health", 88, 1000);
    g.fillStyle = "#fff"; g.font = "600 44px Helvetica, Arial, sans-serif"; g.textAlign = "right"; g.fillText("100%", 512, 1004);
    g.fillStyle = "rgba(255,255,255,.14)"; g.beginPath(); g.roundRect(88, 1042, 424, 14, 7); g.fill();
    g.fillStyle = "#ADE052"; g.beginPath(); g.roundRect(88, 1042, 424, 14, 7); g.fill();
    g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.roundRect(220, 1190, 160, 10, 5); g.fill();
  };
  draw(null);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const img = new Image(); img.onload = () => { draw(img); tex.needsUpdate = true; onReady && onReady(); }; img.src = "/img/wordmark-light.svg";
  return tex;
}

function glowTexture(THREE) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"); const rg = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  rg.addColorStop(0, "rgba(255,255,255,.6)"); rg.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** progress: a motion value 0-1 (scroll), or omit for the slow exploded loop. */
export default function PhoneScene({ progress, layout = "right", className = "" }) {
  const ref = useRef(null);
  const { failed } = useGL(ref, ({ THREE, scene, camera, small }) => {
    camera.position.set(0, 0, 9.4);
    const phone = new THREE.Group(); scene.add(phone);

    const titanium = new THREE.MeshPhysicalMaterial({ color: "#3a3d36", metalness: 1, roughness: 0.3, clearcoat: 0.4 });
    const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(rounded(THREE, W, H, R, 0.07), { depth: D - 0.05, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 4, curveSegments: 18 }), titanium);
    frame.position.z = -(D - 0.05) / 2; phone.add(frame);
    // side buttons
    [[W / 2 + 0.02, 0.75, 0.32], [-W / 2 - 0.02, 0.95, 0.18], [-W / 2 - 0.02, 0.55, 0.3], [-W / 2 - 0.02, 0.15, 0.3]].forEach(([x, y, h]) => {
      const b = new THREE.Mesh(new RoundedBoxGeometry(0.035, h, 0.06, 2, 0.015), titanium); b.position.set(x, y, 0); phone.add(b);
    });

    // front: glass + screen
    const front = new THREE.Group(); phone.add(front);
    const glass = new THREE.Mesh(plane(THREE, W - 0.02, H - 0.02, R - 0.01), new THREE.MeshPhysicalMaterial({ color: "#050505", metalness: 0, roughness: 0.05, clearcoat: 1 }));
    glass.position.z = D / 2 + 0.002; front.add(glass);
    const screen = new THREE.Mesh(plane(THREE, W - 0.12, H - 0.12, R - 0.06), new THREE.MeshBasicMaterial({ map: screenTexture(THREE), toneMapped: false, transparent: true }));
    screen.position.z = D / 2 + 0.004; front.add(screen);

    // inner plate, board, battery
    const plate = new THREE.Mesh(plane(THREE, W - 0.12, H - 0.12, R - 0.06), new THREE.MeshStandardMaterial({ color: "#20231d", metalness: 0.7, roughness: 0.5 }));
    plate.position.z = 0.03; plate.rotation.y = Math.PI; phone.add(plate);
    // inside parts, each in its own colour so they read clearly when the phone opens
    const battery = new THREE.Group(); battery.position.set(0.1, -0.45, 0); phone.add(battery);
    battery.add(new THREE.Mesh(new RoundedBoxGeometry(1.0, 1.75, 0.05, 3, 0.04), new THREE.MeshPhysicalMaterial({ color: "#e39a35", metalness: 0.35, roughness: 0.4, clearcoat: 0.6, emissive: "#5a3208", emissiveIntensity: 0.35 })));
    (() => {
      const c = document.createElement("canvas"); c.width = 256; c.height = 400; const g = c.getContext("2d");
      g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, 256, 400);
      g.fillStyle = "#1d1d1f"; g.font = "600 34px Helvetica, Arial, sans-serif"; g.fillText("Li-ion", 26, 70);
      g.font = "400 22px Helvetica, Arial, sans-serif"; g.fillText("3.85 V", 26, 110); g.fillText("Battery", 26, 140);
      g.fillStyle = "#e39a35"; g.fillRect(26, 330, 204, 12);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.97), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }));
      lab.rotation.y = Math.PI; lab.position.z = -0.027; battery.add(lab);
    })();

    const board = new THREE.Group(); board.position.set(0, 0.95, 0); phone.add(board);
    board.add(new THREE.Mesh(new RoundedBoxGeometry(1.25, 0.95, 0.035, 2, 0.02), new THREE.MeshStandardMaterial({ color: "#1f56a0", metalness: 0.3, roughness: 0.45, emissive: "#0b2350", emissiveIntensity: 0.5 })));
    const gold = new THREE.MeshStandardMaterial({ color: "#d9b04a", metalness: 1, roughness: 0.25, emissive: "#3a2a05", emissiveIntensity: 0.4 });
    const silver = new THREE.MeshStandardMaterial({ color: "#c9ccd1", metalness: 1, roughness: 0.2 });
    const soc = new THREE.MeshStandardMaterial({ color: "#16181c", metalness: 0.5, roughness: 0.3 });
    [[-0.3, 0.12, 0.34, 0.3, soc], [0.2, 0.2, 0.22, 0.22, silver], [0.35, -0.22, 0.3, 0.16, gold], [-0.28, -0.26, 0.42, 0.12, gold], [0.06, -0.06, 0.12, 0.12, silver], [0.44, 0.22, 0.1, 0.18, silver]].forEach(([x, y, w, h, mat]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.03), mat); m.position.set(x, y, -0.03); board.add(m);
    });
    const ledM = new THREE.MeshBasicMaterial({ color: LIME, toneMapped: false });
    for (let i = 0; i < 9; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.02), ledM); d.position.set(-0.5 + i * 0.12, -0.4, -0.03); board.add(d); }

    // orange flex cables between board, battery and display
    const flexM = new THREE.MeshStandardMaterial({ color: "#e0741c", metalness: 0.2, roughness: 0.5, emissive: "#5a2604", emissiveIntensity: 0.5, side: THREE.DoubleSide });
    const flex = new THREE.Group(); phone.add(flex);
    [[0.48, 0.25, 0.12, 0.75], [-0.52, 0.35, 0.1, 0.55], [0.1, 0.42, 0.5, 0.08]].forEach(([x, y, w, h]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.01), flexM); m.position.set(x, y, 0); flex.add(m);
    });

    // camera module, lifts out on its own
    const cam = new THREE.Group(); cam.position.set(W / 2 - 0.42, H / 2 - 0.42, -0.02); phone.add(cam);
    cam.add(new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.56, 0.08, 2, 0.04), new THREE.MeshStandardMaterial({ color: "#3b3f46", metalness: 0.9, roughness: 0.3 })));
    const camLens = new THREE.MeshPhysicalMaterial({ color: "#2a1f5c", metalness: 0.2, roughness: 0.05, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.8, emissive: "#1a1040", emissiveIntensity: 0.6 });
    [[0.13, 0.13], [-0.13, 0], [0.13, -0.13]].forEach(([x, y]) => {
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.12, 32), camLens); l.rotation.x = Math.PI / 2; l.position.set(x, y, -0.04); cam.add(l);
    });

    // taptic engine and speaker at the bottom
    const taptic = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.14, 0.05, 2, 0.02), silver); taptic.position.set(-0.3, -1.38, 0); phone.add(taptic);
    const speaker = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.14, 0.05, 2, 0.02), new THREE.MeshStandardMaterial({ color: "#b8324a", metalness: 0.4, roughness: 0.4, emissive: "#3a0a12", emissiveIntensity: 0.5 })); speaker.position.set(0.38, -1.38, 0); phone.add(speaker);

    // extra light that comes on while the phone is open
    const workLight = new THREE.PointLight("#ffffff", 0, 12); workLight.position.set(0, 0.5, -3.2); phone.add(workLight);

    // back: glass, mark, camera island
    const back = new THREE.Group(); phone.add(back);
    const backGlass = new THREE.Mesh(plane(THREE, W - 0.02, H - 0.02, R - 0.01), new THREE.MeshPhysicalMaterial({ color: "#1d211a", metalness: 0.25, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.1 }));
    backGlass.rotation.y = Math.PI; backGlass.position.z = -(D / 2 + 0.002); back.add(backGlass);
    new THREE.TextureLoader().load("/img/mark-light.svg", (tx) => {
      tx.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.435), new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0.5 }));
      m.rotation.y = Math.PI; m.position.set(0, -0.15, -(D / 2 + 0.004)); back.add(m);
    });
    const island = new THREE.Group(); island.position.set(W / 2 - 0.42, H / 2 - 0.42, -(D / 2 + 0.002)); back.add(island);
    const isl = new THREE.Mesh(new THREE.ExtrudeGeometry(rounded(THREE, 0.66, 0.66, 0.17), { depth: 0.035, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3 }), new THREE.MeshPhysicalMaterial({ color: "#23271f", metalness: 0.3, roughness: 0.2, clearcoat: 1 }));
    isl.rotation.y = Math.PI; island.add(isl);
    const ringM = new THREE.MeshStandardMaterial({ color: "#5a5e55", metalness: 1, roughness: 0.2 });
    const lensM = new THREE.MeshPhysicalMaterial({ color: "#020302", metalness: 0.1, roughness: 0.02, clearcoat: 1, iridescence: 0.6, iridescenceIOR: 1.6 });
    [[0.14, 0.14], [-0.14, 0], [0.14, -0.14]].forEach(([x, y]) => {
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.07, 40), ringM); r.rotation.x = Math.PI / 2; r.position.set(x, y, -0.07); island.add(r);
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.075, 40), lensM); l.rotation.x = Math.PI / 2; l.position.set(x, y, -0.074); island.add(l);
    });
    const flash = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 20), new THREE.MeshBasicMaterial({ color: "#f5f2dc" })); flash.rotation.x = Math.PI / 2; flash.position.set(-0.14, 0.2, -0.06); island.add(flash);

    // glow under the phone
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: glowTexture(THREE), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.z = -2.2; scene.add(glow);

    scene.add(new THREE.AmbientLight("#ffffff", 0.2));
    const key = new THREE.DirectionalLight("#ffffff", 2); key.position.set(4, 5, 7); scene.add(key);
    const rim = new THREE.PointLight(LIME, 70, 20); rim.position.set(-3, 2, -3); scene.add(rim);
    const rim2 = new THREE.PointLight(LIME, 40, 20); rim2.position.set(3, -3, 3); scene.add(rim2);

    let p = progress ? progress.get() : 0.6, offX = 0, offY = 0;
    const place = (w, h) => {
      const wide = w / h > 1.05 && !small && layout === "right";
      offX = wide ? 1.75 : 0; offY = wide ? 0 : (layout === "right" ? 0.95 : 0);
      camera.position.z = wide ? 9.4 : (layout === "right" ? 12.5 : 10.5);
    };

    return {
      resize: place,
      update(t, dt) {
        const target = progress ? progress.get() : 0.45 + (Math.sin(t * 0.35) * 0.5 + 0.5) * 0.33;
        p = damp(p, target, progress ? 7 : 3, dt);
        const a = ease(seg(p, 0, 0.2)), b = ease(seg(p, 0.22, 0.44)), c = ease(seg(p, 0.46, 0.66)), d = ease(seg(p, 0.8, 0.98));
        const k = c * (1 - d);
        phone.rotation.y = -0.75 + a * 0.5 + b * (Math.PI + 0.55) + c * 0.25 + d * (Math.PI - 0.8) + Math.sin(t * 0.6) * 0.04;
        phone.rotation.x = 0.28 - a * 0.2 + c * 0.3 - d * 0.3 + Math.sin(t * 0.5) * 0.02;
        phone.rotation.z = -0.06 + c * 0.12 * (1 - d);
        phone.position.set(offX, offY + Math.sin(t * 0.9) * 0.06, 0);
        back.position.z = -2.0 * k; back.position.x = -1.0 * k;
        cam.position.z = -0.02 - 1.35 * k; cam.position.x = W / 2 - 0.42 - 0.75 * k; cam.position.y = H / 2 - 0.42 + 0.35 * k;
        battery.position.z = -0.95 * k; battery.position.x = 0.1 + 0.45 * k; battery.position.y = -0.45 - 0.15 * k;
        flex.position.z = -0.7 * k; flex.position.x = -0.1 * k;
        board.position.z = -0.45 * k; board.position.y = 0.95 + 0.3 * k; board.position.x = 0.15 * k;
        taptic.position.z = speaker.position.z = -0.55 * k; taptic.position.y = speaker.position.y = -1.38 - 0.3 * k;
        workLight.intensity = 22 * k;
        plate.position.z = 0.03 - 0.15 * k;
        front.position.z = 0.55 * k;
        glow.position.x = offX; glow.position.y = offY;
        const fin = finishAt(p);
        backGlass.material.color.set(fin.body); isl.material.color.set(fin.body).multiplyScalar(1.15);
        glow.material.color.set(fin.glow); rim.color.set(fin.glow); rim2.color.set(fin.glow);
        glow.material.opacity = 0.75 + k * 0.25;
        rim.intensity = 60 + k * 50;
      },
    };
  });
  return (
    <div ref={ref} className={`gl ${className}`}>
      {failed && <img className="gl__fallback" src="/img/mark-light.svg" alt="" />}
    </div>
  );
}
