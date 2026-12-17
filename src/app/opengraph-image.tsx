import { ImageResponse } from "next/og";

export const alt = "Abdul Moiz | Software Engineer & QA Automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(135deg, #07122e 0%, #0e1a3a 60%, #1b2a55 100%)",
          color: "#f8fafc",
        }}
      >
        <div style={{ fontSize: 26, color: "#fb923c", letterSpacing: 4, display: "flex" }}>PORTFOLIO</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 16, display: "flex" }}>Abdul Moiz</div>
        <div style={{ fontSize: 40, color: "#93c5fd", marginTop: 12, display: "flex" }}>
          Software Engineer | QA &amp; Automation
        </div>
        <div style={{ fontSize: 28, color: "#94a3b8", marginTop: 36, display: "flex" }}>
          React · TypeScript · Spring Boot · PostGIS · Vitest · JUnit
        </div>
      </div>
    ),
    size
  );
}
