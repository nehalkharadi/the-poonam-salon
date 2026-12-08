import { ImageResponse } from "next/og";

export const alt = "THE POONAM SALON — Bharuch No.01 Professional Salon";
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
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "64px 72px",
          border: "18px solid #F5DCE5",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#C76B91",
              fontWeight: 600,
            }}
          >
            Bharuch No.01 Professional Salon
          </span>
          <span
            style={{
              fontSize: 20,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C69386",
            }}
          >
            Zadeshwar · Bharuch
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <h1
            style={{
              fontSize: 76,
              fontWeight: 500,
              color: "#262023",
              margin: 0,
              letterSpacing: "0.06em",
            }}
          >
            THE POONAM SALON
          </h1>
          <p
            style={{
              fontSize: 34,
              color: "#55494E",
              marginTop: 18,
            }}
          >
            Discover Your Beauty, Define Your Style.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #F5DCE5",
            paddingTop: 24,
            fontSize: 21,
            color: "#55494E",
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
