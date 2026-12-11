import { ImageResponse } from "next/og";

export const alt = "The Poonam Hair Salon — Bharuch No.01 Professional Salon";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          padding: "44px 64px",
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
              letterSpacing: "0.18em",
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
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#AE7CAD",
            }}
          >
            Zadeshwar · Bharuch
          </span>
        </div>

        {/* Preserved Logo Card Design with Updated Name: The Poonam Hair Salon */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FCF4F2",
            border: "3px solid #C18879",
            borderRadius: 24,
            padding: "32px 72px",
          }}
        >
          <span
            style={{
              fontSize: 24,
              color: "#C18879",
              letterSpacing: "0.24em",
              fontWeight: 600,
            }}
          >
            The
          </span>
          <span
            style={{
              fontSize: 82,
              color: "#521D3D",
              fontWeight: 700,
              letterSpacing: "0.06em",
              lineHeight: 1.05,
              marginTop: 6,
            }}
          >
            Poonam
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              marginTop: 14,
            }}
          >
            <div style={{ width: 96, height: 2, backgroundColor: "#C18879" }} />
            <span
              style={{
                fontSize: 30,
                color: "#521D3D",
                letterSpacing: "0.22em",
                fontWeight: 600,
              }}
            >
              Hair Salon
            </span>
            <div style={{ width: 96, height: 2, backgroundColor: "#C18879" }} />
          </div>
          <span
            style={{
              fontSize: 17,
              color: "#C18879",
              letterSpacing: "0.24em",
              marginTop: 14,
            }}
          >
            Hair · Skin · Beauty
          </span>
        </div>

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
