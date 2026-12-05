import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Roxem – Aktiv förvaltning av batterilager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Poppins (samma rubriktypsnitt som webbplatsen). Satori läser WOFF men inte WOFF2. */
const poppinsPath = (weight: 500 | 600) =>
  join(process.cwd(), `node_modules/@fontsource/poppins/files/poppins-latin-${weight}-normal.woff`);

export default async function OpengraphImage() {
  const [poppins500, poppins600] = await Promise.all([
    readFile(poppinsPath(500)),
    readFile(poppinsPath(600)),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#12251d",
          color: "#f4f1ea",
          fontFamily: "Poppins",
          padding: "72px 80px",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ fontSize: 40, letterSpacing: 8, fontWeight: 500 }}>ROXEM</div>
          <svg width="80" height="40" viewBox="0 0 48 24">
            <path
              d="M1 13.5h9.5l2.3-4.2 2.6 6.4 4.2-14 4.8 19.6 3.9-14.2 2.4 7.6 2.1-3.4H47"
              fill="none"
              stroke="#ff861b"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 920 }}>
            Frigör intäktspotentialen i ditt batterilager.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#9db59a" }}>
            Aktiv förvaltning mot elmarknadens stödtjänster
          </div>
        </div>
        <div style={{ display: "flex", height: 6, width: 160, background: "#ff861b" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Poppins", data: poppins500, weight: 500, style: "normal" },
        { name: "Poppins", data: poppins600, weight: 600, style: "normal" },
      ],
    },
  );
}
