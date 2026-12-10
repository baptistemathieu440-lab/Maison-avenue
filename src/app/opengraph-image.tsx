import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} · ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image de partage (Open Graph) générée à la compilation. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F8F6F1",
          padding: "72px 80px",
          color: "#1D2D40",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, color: "#675D51" }}>
          DESIGN · DOCUMENTS · PRODUITS NUMÉRIQUES
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, letterSpacing: 14 }}>MAISON AVENUE</div>
          <div style={{ fontSize: 44, fontStyle: "italic", color: "#50677D", marginTop: 12 }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", width: 120, height: 3, background: "#8C8174" }} />
      </div>
    ),
    size,
  );
}
