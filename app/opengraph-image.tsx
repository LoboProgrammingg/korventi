import { ImageResponse } from "next/og";
import { BRAND_COLORS, SITE_URL } from "@/data/site";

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
          background: BRAND_COLORS.signal,
          color: BRAND_COLORS.ink,
          padding: "64px 72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            opacity: 0.2,
            backgroundImage: `radial-gradient(${BRAND_COLORS.ink} 3px, transparent 4px)`,
            backgroundSize: "32px 32px",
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 132,
              height: 132,
              borderRadius: 132,
              background: BRAND_COLORS.ink,
              border: `8px solid ${BRAND_COLORS.white}`,
            }}
          >
            <img
              src={`${SITE_URL}/brand/korventi-monogram-copper.webp`}
              alt=""
              width="68"
              height="66"
              style={{ objectFit: "contain" }}
            />
          </div>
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
                fontWeight: 700,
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
