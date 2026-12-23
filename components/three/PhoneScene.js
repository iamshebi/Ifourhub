"use client";
import { useRef } from "react";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { useGL, damp, seg, ease, LIME } from "@/lib/gl";

// An original handset (not a copy of any real model): flat brushed-silver frame with a fine chamfer,
// frosted graphite glass back, a round camera disc with two lenses and a thin lime ring.
const W = 1.5, H = 3.1, D = 0.16, R = 0.24;

function shape(THREE, w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
function flat(THREE, w, h, r) {
  const g = new THREE.ShapeGeometry(shape(THREE, w, h, r), 32);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h);
  return g;
}

// Brushed-metal roughness map: fine horizontal streaks.
function brushed(THREE) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512; const g = c.getContext("2d");
  g.fillStyle = "#8a8a8a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { const v = 110 + Math.random() * 60; g.fillStyle = `rgba(${v},${v},${v},.35)`; g.fillRect(Math.random() * 512, Math.random() * 512, 40 + Math.random() * 200, 1); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 4); return t;
}

function screenTexture(THREE, dark) {
  const c = document.createElement("canvas"); c.width = 640; c.height = 1320; const g = c.getContext("2d");
  const draw = (mark) => {
    const bg = g.createLinearGradient(0, 0, 640, 1320);
    bg.addColorStop(0, "#1a1d1b"); bg.addColorStop(0.55, "#0b0c0b"); bg.addColorStop(1, "#151913");
    g.fillStyle = bg; g.fillRect(0, 0, 640, 1320);
    // soft silver light sweep, one faint lime note
    let rg = g.createRadialGradient(470, 260, 0, 470, 260, 620); rg.addColorStop(0, "rgba(220,224,226,.22)"); rg.addColorStop(1, "rgba(220,224,226,0)"); g.fillStyle = rg; g.fillRect(0, 0, 640, 1320);
    rg = g.createRadialGradient(120, 1150, 0, 120, 1150, 520); rg.addColorStop(0, "rgba(110,140,105,.22)"); rg.addColorStop(1, "rgba(110,140,105,0)"); g.fillStyle = rg; g.fillRect(0, 0, 640, 1320);
    g.fillStyle = "#000"; g.beginPath(); g.arc(320, 58, 17, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(255,255,255,.92)"; g.textAlign = "center";
    g.font = "300 30px Helvetica Neue, Helvetica, Arial, sans-serif"; g.fillText("Taliparamba", 320, 214);
    g.font = "200 188px Helvetica Neue, Helvetica, Arial, sans-serif"; g.fillText("10:00", 320, 398);
    if (mark) { g.globalAlpha = 0.9; g.drawImage(mark, 270, 1010, 100, 104); g.globalAlpha = 1; }
    g.fillStyle = "rgba(255,255,255,.55)"; g.font = "400 24px Helvetica Neue, Helvetica, Arial, sans-serif"; g.fillText("IFOURHUB", 320, 1162);
    g.fillStyle = "rgba(255,255,255,.8)"; g.beginPath(); g.roundRect(250, 1278, 140, 8, 4); g.fill();
  };
  draw(null);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const img = new Image(); img.onload = () => { draw(img); tex.needsUpdate = true; }; img.src = "/img/mark-light.svg";
  return tex;
}

function shadowTexture(THREE) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d");
  const rg = g.createRadialGradient(128, 128, 0, 128, 128, 128); rg.addColorStop(0, "rgba(0,0,0,.55)"); rg.addColorStop(0.6, "rgba(0,0,0,.12)"); rg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); return t;
}

/**
 * mode "story": scroll progress drives front, back, open for repair, close.
 * mode "hero": slow turn with pointer parallax.
 */
export default function PhoneScene({ progress, mode = "story", layout = "right", className = "" }) {
  const ref = useRef(null);
  const { failed } = useGL(ref, ({ THREE, scene, camera, renderer, small }) => {
    renderer.toneMappingExposure = 1.0;
    camera.fov = 30; camera.updateProjectionMatrix(); camera.position.set(0, 0, 10);
    const phone = new THREE.Group(); scene.add(phone);

    const rough = brushed(THREE);
    const metal = new THREE.MeshPhysicalMaterial({ color: "#c9ccd0", metalness: 1, roughness: 0.34, roughnessMap: rough, clearcoat: 0.25, clearcoatRoughness: 0.3, envMapIntensity: 1.25 });
    const darkMetal = new THREE.MeshPhysicalMaterial({ color: "#3a3d40", metalness: 1, roughness: 0.3, envMapIntensity: 1.1 });
    const backGlassM = new THREE.MeshPhysicalMaterial({ color: "#25282a", metalness: 0.1, roughness: 0.55, clearcoat: 1, clearcoatRoughness: 0.35, envMapIntensity: 1.1 });
    const blackGlass = new THREE.MeshPhysicalMaterial({ color: "#020203", metalness: 0, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.4 });

    // frame: extruded outline with a fine chamfer
    const frameGeo = new THREE.ExtrudeGeometry(shape(THREE, W, H, R), { depth: D - 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 6, curveSegments: 48 });
    const frame = new THREE.Mesh(frameGeo, metal); frame.position.z = -(D - 0.04) / 2; phone.add(frame);
    // antenna lines
    const lineM = new THREE.MeshStandardMaterial({ color: "#6a6d70", metalness: 0.4, roughness: 0.6 });
    [[W / 2 + 0.021, 1.12], [W / 2 + 0.021, -1.12], [-W / 2 - 0.021, 1.12], [-W / 2 - 0.021, -1.12]].forEach(([x, y]) => {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.03, D - 0.03), lineM); l.position.set(x, y, 0); phone.add(l);
    });
    // buttons
    [[W / 2 + 0.024, 0.62, 0.42], [-W / 2 - 0.024, 0.86, 0.24], [-W / 2 - 0.024, 0.48, 0.24]].forEach(([x, y, h]) => {
      const b = new THREE.Mesh(new RoundedBoxGeometry(0.03, h, 0.07, 3, 0.013), metal); b.position.set(x, y, 0); phone.add(b);
    });
    // ports
    const port = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.03, 0.07, 3, 0.014), new THREE.MeshBasicMaterial({ color: "#050505" })); port.position.set(0, -H / 2 - 0.018, 0); phone.add(port);
    for (let i = 0; i < 5; i++) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 10), new THREE.MeshBasicMaterial({ color: "#060606" })); h.position.set(0.3 + i * 0.05, -H / 2 - 0.016, 0); phone.add(h); }

    // front
    const front = new THREE.Group(); phone.add(front);
    const cover = new THREE.Mesh(flat(THREE, W - 0.03, H - 0.03, R - 0.015), blackGlass); cover.position.z = D / 2 + 0.003; front.add(cover);
    const screen = new THREE.Mesh(flat(THREE, W - 0.13, H - 0.13, R - 0.065), new THREE.MeshBasicMaterial({ map: screenTexture(THREE), toneMapped: false, transparent: true, opacity: 0.98 }));
    screen.position.z = D / 2 + 0.0045; front.add(screen);
    // glass reflection layer over the screen
    const sheen = new THREE.Mesh(flat(THREE, W - 0.03, H - 0.03, R - 0.015), new THREE.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: 0.06, roughness: 0, metalness: 0, clearcoat: 1, envMapIntensity: 2 }));
    sheen.position.z = D / 2 + 0.006; front.add(sheen);

    // back
    const back = new THREE.Group(); phone.add(back);
    const bglass = new THREE.Mesh(flat(THREE, W - 0.03, H - 0.03, R - 0.015), backGlassM); bglass.rotation.y = Math.PI; bglass.position.z = -(D / 2 + 0.003); back.add(bglass);
    new THREE.TextureLoader().load("/img/mark-light.svg", (tx) => {
      tx.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.352), new THREE.MeshPhysicalMaterial({ map: tx, transparent: true, metalness: 1, roughness: 0.25, color: "#d8dadc", opacity: 0.85 }));
      m.rotation.y = Math.PI; m.position.set(0, -0.25, -(D / 2 + 0.005)); back.add(m);
    });
    // camera disc
    const disc = new THREE.Group(); disc.position.set(0.32, H / 2 - 0.5, -(D / 2 + 0.003)); back.add(disc);
    const discBase = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.37, 0.05, 96), new THREE.MeshPhysicalMaterial({ color: "#1c1e20", metalness: 0.4, roughness: 0.18, clearcoat: 1, envMapIntensity: 1.2 }));
    discBase.rotation.x = Math.PI / 2; discBase.position.z = -0.025; disc.add(discBase);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.365, 0.007, 16, 128), new THREE.MeshStandardMaterial({ color: LIME, emissive: LIME, emissiveIntensity: 0.35, metalness: 0.6, roughness: 0.3 }));
    ring.position.z = -0.051; disc.add(ring);
    const lensGlass = new THREE.MeshPhysicalMaterial({ color: "#05070a", metalness: 0, roughness: 0.02, clearcoat: 1, clearcoatRoughness: 0, iridescence: 0.55, iridescenceIOR: 1.5, iridescenceThicknessRange: [200, 600], envMapIntensity: 1.6 });
    const inner = new THREE.MeshStandardMaterial({ color: "#14171b", metalness: 0.8, roughness: 0.25 });
    [[-0.12, 0.1, 0.12], [0.13, -0.12, 0.1]].forEach(([x, y, r]) => {
      const bezel = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.03, r + 0.035, 0.06, 64), darkMetal); bezel.rotation.x = Math.PI / 2; bezel.position.set(x, y, -0.07); disc.add(bezel);
      const glassL = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24, 0, Math.PI * 2, 0, Math.PI / 5), lensGlass); glassL.rotation.x = -Math.PI / 2; glassL.scale.set(1, 0.35, 1); glassL.position.set(x, y, -0.1); disc.add(glassL);
      const el = new THREE.Mesh(new THREE.TorusGeometry(r * 0.55, r * 0.06, 12, 48), inner); el.position.set(x, y, -0.098); disc.add(el);
    });
    const flash = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 32), new THREE.MeshPhysicalMaterial({ color: "#f3f0e4", roughness: 0.3, transmission: 0.2 })); flash.rotation.x = Math.PI / 2; flash.position.set(0.15, 0.16, -0.06); disc.add(flash);

    // inside, revealed when the back lifts away: silver, graphite and one lime connector
    const inside = new THREE.Group(); phone.add(inside);
    const chassis = new THREE.Mesh(flat(THREE, W - 0.08, H - 0.08, R - 0.04), new THREE.MeshStandardMaterial({ color: "#8d9094", metalness: 0.9, roughness: 0.45, side: THREE.DoubleSide }));
    chassis.rotation.y = Math.PI; chassis.position.z = -0.01; inside.add(chassis);
    const battery = new THREE.Mesh(new RoundedBoxGeometry(1.05, 1.7, 0.06, 4, 0.05), new THREE.MeshPhysicalMaterial({ color: "#d6d8da", metalness: 0.7, roughness: 0.35, clearcoat: 0.5 }));
    battery.position.set(0.05, -0.5, -0.05); inside.add(battery);
    const board = new THREE.Group(); board.position.set(-0.02, 0.92, -0.05); inside.add(board);
    board.add(new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.95, 0.04, 3, 0.03), new THREE.MeshStandardMaterial({ color: "#17191b", metalness: 0.5, roughness: 0.5 })));
    const shield = new THREE.MeshPhysicalMaterial({ color: "#c4c7cb", metalness: 1, roughness: 0.22, clearcoat: 0.3 });
    [[-0.28, 0.12, 0.42, 0.36], [0.26, 0.16, 0.36, 0.3], [0.05, -0.26, 0.7, 0.24]].forEach(([x, y, w, h]) => {
      const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.03, 2, 0.01), shield); m.position.set(x, y, -0.035); board.add(m);
    });
    const conn = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.08, 0.03, 2, 0.01), new THREE.MeshStandardMaterial({ color: LIME, emissive: LIME, emissiveIntensity: 0.25, metalness: 0.4, roughness: 0.35 }));
    conn.position.set(0.42, -0.4, -0.04); board.add(conn);
    const flexM = new THREE.MeshStandardMaterial({ color: "#2b2e31", metalness: 0.3, roughness: 0.55 });
    const flex = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.62, 0.012), flexM); flex.position.set(0.52, 0.22, -0.04); inside.add(flex);
    const speaker = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.16, 0.06, 3, 0.02), darkMetal); speaker.position.set(0, -1.38, -0.05); inside.add(speaker);

    // contact shadow
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.1), new THREE.MeshBasicMaterial({ map: shadowTexture(THREE), transparent: true, depthWrite: false, opacity: 0.55 }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = -H / 2 - 0.55; scene.add(shadow);

    // studio light: soft key, cool fill, two thin strip lights for crisp edge highlights
    scene.add(new THREE.HemisphereLight("#ffffff", "#2a2c2e", 0.5));
    const key = new THREE.DirectionalLight("#ffffff", 2.2); key.position.set(3, 4, 6); scene.add(key);
    const fill = new THREE.DirectionalLight("#dfe6ee", 0.8); fill.position.set(-5, 1, 3); scene.add(fill);
    const edge1 = new THREE.PointLight("#ffffff", 30, 12); edge1.position.set(-3, 2.5, -2.5); scene.add(edge1);
    const edge2 = new THREE.PointLight("#ffffff", 18, 12); edge2.position.set(3, -2.5, -2); scene.add(edge2);

    let p = progress ? progress.get() : 0, offX = 0, offY = 0, mx = 0, my = 0, tx = 0, ty = 0, born = 0;
    const onMove = (e) => { tx = (e.clientX / window.innerWidth - 0.5) * 2; ty = (e.clientY / window.innerHeight - 0.5) * 2; };
    if (mode === "hero" && !small) window.addEventListener("pointermove", onMove, { passive: true });

    const place = (w, h) => {
      const wide = w / h > 1.05 && !small;
      if (mode === "hero") { offX = 0; offY = wide ? 0.1 : 0.15; camera.position.z = wide ? 7.6 : 8.6; return; }
      offX = wide && layout === "right" ? 1.7 : 0; offY = wide ? 0 : 1.0;
      camera.position.z = wide ? 10 : 13;
    };

    return {
      resize: place,
      dispose() { window.removeEventListener("pointermove", onMove); },
      update(t, dt) {
        born = Math.min(1, born + dt / 1.6);
        const intro = ease(born);
        if (mode === "hero") {
          mx = damp(mx, tx, 3, dt); my = damp(my, ty, 3, dt);
          phone.rotation.y = -0.62 + Math.sin(t * 0.22) * 0.32 + mx * 0.22 + (1 - intro) * 1.2;
          phone.rotation.x = 0.12 + my * 0.12;
          phone.rotation.z = -0.08;
          phone.position.set(offX, offY + Math.sin(t * 0.8) * 0.05 - (1 - intro) * 1.2, 0);
          shadow.position.x = offX; shadow.material.opacity = 0.5 * intro;
          return;
        }
        const target = progress ? progress.get() : 0.5;
        p = damp(p, target, 7, dt);
        const a = ease(seg(p, 0, 0.2)), b = ease(seg(p, 0.22, 0.44)), c = ease(seg(p, 0.46, 0.66)), d = ease(seg(p, 0.8, 0.98));
        const k = c * (1 - d);
        phone.rotation.y = -0.6 + a * 0.4 + b * (Math.PI + 0.4) + c * 0.3 + d * (Math.PI - 0.5) + Math.sin(t * 0.5) * 0.03;
        phone.rotation.x = 0.14 - a * 0.08 + c * 0.22 - d * 0.22;
        phone.rotation.z = -0.05 + c * 0.08 * (1 - d);
        phone.position.set(offX, offY + Math.sin(t * 0.8) * 0.04, 0);
        back.position.z = -1.9 * k; back.position.x = -0.9 * k; back.rotation.y = -0.25 * k;
        disc.position.z = -(D / 2 + 0.003) - 0.5 * k;
        board.position.z = -0.05 - 0.75 * k; board.position.y = 0.92 + 0.25 * k;
        battery.position.z = -0.05 - 0.45 * k; battery.position.x = 0.05 + 0.25 * k;
        flex.position.z = -0.04 - 0.6 * k; speaker.position.z = -0.05 - 0.35 * k; speaker.position.y = -1.38 - 0.2 * k;
        front.position.z = 0.5 * k;
        shadow.position.x = offX; shadow.position.y = offY - H / 2 - 0.55;
      },
    };
  }, [mode]);
  return (
    <div ref={ref} className={`gl ${className}`}>
      {failed && <img className="gl__fallback" src="/img/mark.svg" alt="" />}
    </div>
  );
}
