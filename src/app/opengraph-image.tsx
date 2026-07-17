import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "비타라움 | 감정을 자산으로 전환하는 시스템";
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
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(120deg, #f8f5ee 0%, #fbead9 35%, #ffb37a 65%, #2f5d50 100%)",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            background: "#f1ece0",
            borderRadius: 24,
            padding: "64px 80px",
            boxShadow: "0 8px 24px rgba(31,46,40,0.18)",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 400,
              color: "#d96a1f",
              letterSpacing: 6,
              marginBottom: 24,
            }}
          >
            VITARAUM
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 50,
              fontWeight: 300,
              color: "#26332e",
              textAlign: "center",
              lineHeight: 1.35,
              letterSpacing: -1,
              maxWidth: 900,
            }}
          >
            당신의 의지력이 문제가 아니라,
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 50,
              fontWeight: 300,
              color: "#26332e",
              textAlign: "center",
              lineHeight: 1.35,
              letterSpacing: -1,
              maxWidth: 900,
              marginBottom: 28,
            }}
          >
            낡은 감정 OS가 문제일 수 있습니다.
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#5f7168" }}>
            비타라움 · 감정을 자산으로 전환하는 시스템
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
