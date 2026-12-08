import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: "#09090b",
          color: "#f4f4f5",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 108,
          fontWeight: 800,
          letterSpacing: -8,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 28%, rgba(91, 155, 255, 0.13), transparent 66%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 10,
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: 36,
          }}
        />
        <div style={{ position: "relative", display: "flex", alignItems: "baseline" }}>
          <span>A</span>
          <span style={{ color: "#5b9bff" }}>.</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
