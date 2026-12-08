import { ImageResponse } from "next/og";

export const alt = "Aswin Subhash - Mobile Application Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#07090d",
          color: "#f0f3f8",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 48px",
          position: "relative",
          fontFamily: "system-ui, sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(79,140,255,0.22), transparent 70%), linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "auto, 48px 48px, 48px 48px",
            display: "flex",
          }}
        />
        <div style={{ position: "absolute", inset: 20, border: "1px solid rgba(255,255,255,0.08)", borderRadius: 28, display: "flex" }} />

        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 54, height: 54, borderRadius: 999, border: "1px solid rgba(91,155,255,0.55)", background: "rgba(91,155,255,0.10)", color: "#f0f3f8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, letterSpacing: "-1px" }}>
              A<span style={{ color: "#5b9bff" }}>.</span>
            </div>
            <div style={{ color: "#9aa5b8", fontSize: 18, fontWeight: 500 }}>aswinsubhash.vercel.app</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, border: "1px solid rgba(52,211,153,0.28)", background: "rgba(52,211,153,0.08)", color: "#6ee7b7", padding: "12px 18px", borderRadius: 999, fontSize: 15, fontWeight: 600 }}>
            <span style={{ width: 9, height: 9, borderRadius: 999, background: "#34d399", display: "flex" }} />
            Available · Dubai, UAE
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginTop: -10 }}>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 76, lineHeight: 1.05, fontWeight: 800, letterSpacing: "-4px" }}>
            Aswin Subhash<span style={{ color: "#5b9bff" }}>.</span>
          </div>
          <div style={{ marginTop: 18, color: "#b2bdd0", fontSize: 26, fontWeight: 500, letterSpacing: "-0.5px" }}>
            Mobile Application Developer
          </div>
          <div style={{ marginTop: 32, display: "flex", gap: 12 }}>
            {["Flutter", "Dart", "Android", "iOS", "Clean Architecture"].map((tag) => (
              <div key={tag} style={{ border: "1px solid rgba(255,255,255,0.11)", background: "rgba(14,18,25,0.84)", color: "#aeb9cb", borderRadius: 999, padding: "10px 17px", fontSize: 15, fontWeight: 500 }}>
                {tag}
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ height: 2, width: 90, borderRadius: 99, background: "linear-gradient(90deg, #2563eb, #5b9bff, transparent)" }} />
          <div style={{ color: "#697588", fontSize: 14, letterSpacing: "1px" }}>CRAFTED FOR PRODUCTION</div>
          <div style={{ marginLeft: "auto", color: "#697588", fontSize: 14 }}>Android · iOS</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
