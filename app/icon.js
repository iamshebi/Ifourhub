import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const size = { width: 192, height: 192 };
export const contentType = "image/png";

const MARK = readFileSync(join(process.cwd(), "public/img/mark-light.svg"), "utf8");

export default function Icon() {
  const src = `data:image/svg+xml;base64,${Buffer.from(MARK).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0A0A0A", borderRadius: 42 }}>
        <img src={src} width={112} height={116} />
      </div>
    ),
    size
  );
}
