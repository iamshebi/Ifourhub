import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const alt = "IFOURHUB, iPhone & Apple specialist in Taliparamba, Kannur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LOGO = readFileSync(join(process.cwd(), "public/img/lockup-light.svg"), "utf8");

export default function OG() {
  const src = `data:image/svg+xml;base64,${Buffer.from(LOGO).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "radial-gradient(circle at 85% 15%, #3d5a17 0%, #0d0e0c 55%)", color: "#f1f2ec", padding: 80, flexDirection: "column", justifyContent: "space-between" }}>
        <img src={src} width={300} height={213} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 58, letterSpacing: -2 }}>The iPhone shop that comes to you.</div>
          <div style={{ fontSize: 28, color: "#ade052", marginTop: 14 }}>Free doorstep service within 5 km · Taliparamba, Kannur</div>
        </div>
      </div>
    ),
    size
  );
}
