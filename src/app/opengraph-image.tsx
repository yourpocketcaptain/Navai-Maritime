import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "NavAI Tech · Desarrollo web y software a medida por Arnau Frigola";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialCard() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: "#eef0ff", color: "#171922", fontSize: 44 }}>
      <div style={{ display: "flex", color: "#223fda", fontWeight: 700 }}>{"{ }   NavAI Tech"}</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 102, letterSpacing: "-5px", fontWeight: 700, lineHeight: 1.06 }}>
        <div>Desarrollo web</div><div style={{ color: "#223fda" }}>y software a medida.</div>
      </div>
      <div>Arnau Frigola · navaitech.com</div>
    </div>, size);
}
