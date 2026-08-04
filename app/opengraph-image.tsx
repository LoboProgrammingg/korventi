import { ImageResponse } from "next/og";
import { SITE_URL } from "@/data/site";

export const runtime = "edge";
export const alt = "Korventi Technologies — Software, Systems & AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at 80% 12%, #ff5a24 0%, #28130c 25%, #050505 56%)",
          color: "#f1eee8",
          padding: "64px 72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            opacity: 0.22,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.14) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            zIndex: 1,
            width: "100%",
          }}
        >
          <img
            src={`${SITE_URL}/brand/korventi-monogram-copper.webp`}
            alt=""
            width="112"
            height="112"
            style={{ objectFit: "contain" }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 76,
                lineHeight: 0.92,
                fontWeight: 800,
                letterSpacing: "-4px",
                textTransform: "uppercase",
                maxWidth: 850,
              }}
            >
              Tecnologia construída a partir do núcleo do negócio.
            </div>
            <div
              style={{
                marginTop: 30,
                fontSize: 22,
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "#ff9f7a",
              }}
            >
              Korventi Technologies · Software, Systems & AI
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
