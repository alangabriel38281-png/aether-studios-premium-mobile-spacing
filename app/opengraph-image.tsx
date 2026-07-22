import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";
export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0908",
          padding: "72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 8% 0%, rgba(255,90,31,0.35), transparent 45%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#ff5a1f",
            }}
          />
          <span
            style={{
              fontSize: 22,
              letterSpacing: 6,
              color: "#ff5a1f",
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            Aether Studios
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.05,
              fontWeight: 800,
              color: "#f5f1ea",
              maxWidth: 980,
            }}
          >
            Sua imagem define o valor da sua empresa.
          </div>
          <div style={{ fontSize: 28, color: "#9a9388", maxWidth: 820 }}>
            Produção audiovisual, drone e sites de alta conversão.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 20,
            color: "#9a9388",
            letterSpacing: 2,
          }}
        >
          FEIRA DE SANTANA · BAHIA
        </div>
      </div>
    ),
    { ...size }
  );
}
