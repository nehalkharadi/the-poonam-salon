import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "THE POONAM SALON — Bharuch No.01 Professional Salon";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoPath = path.join(process.cwd(), "public", "images", "poonam-logo.png");
  const logoBase64 = fs.readFileSync(logoPath).toString("base64");
  const logoDataUri = `data:image/png;base64,${logoBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#F6F5FD",
          padding: "48px 64px",
          border: "16px solid #AE7CAD",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 20,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#5E286D",
              fontWeight: 600,
            }}
          >
            Bharuch No.01 Professional Salon
          </span>
          <span
            style={{
              fontSize: 18,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#AE7CAD",
            }}
          >
            Zadeshwar · Bharuch
          </span>
        </div>

        <img
          src={logoDataUri}
          width={560}
          height={355}
          alt="THE POONAM SALON Logo"
          style={{
            borderRadius: 20,
            objectFit: "contain",
          }}
        />

        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            borderTop: "2px solid #AE7CAD",
            paddingTop: 20,
            fontSize: 20,
            color: "#2A0E3C",
          }}
        >
          <span>G-39, Rang Complex INOX, Zadeshwar, Bharuch, Gujarat, India.</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
