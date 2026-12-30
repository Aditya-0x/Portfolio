import { ImageResponse } from "next/og";

export const alt = "Aditya Verma — Full-Stack, Cloud & Applied AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#100904",
          backgroundImage:
            "radial-gradient(circle at 80% 25%, rgba(220, 80, 0, 0.24) 0%, transparent 58%)",
          padding: "70px 80px",
          color: "#ffedd7",
          fontFamily: "sans-serif",
          border: "10px solid #24160c",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                backgroundColor: "#dc5000",
              }}
            />
            <span
              style={{
                fontSize: "18px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "#ffedd7",
                fontWeight: 700,
              }}
            >
              ADITYA VERMA
            </span>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "#382416",
              border: "1.5px solid #dc5000",
              fontSize: "14px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#ffedd7",
              fontWeight: 600,
            }}
          >
            CLASS OF 2028
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-2.5px",
              lineHeight: 0.94,
            }}
          >
            Software engineered
          </div>
          <div
            style={{
              fontSize: "52px",
              color: "#dc5000",
              fontStyle: "italic",
              fontWeight: 400,
            }}
          >
            to ship fast and stay reliable.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px dashed rgba(255, 237, 215, 0.28)",
            paddingTop: "30px",
            fontSize: "15px",
            color: "#bbac97",
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          <div>FULL-STACK · AWS · APPLIED AI · SYSTEMS</div>
          <div style={{ color: "#ffedd7", fontWeight: 600 }}>
            portfolio-tan-eight-37.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
