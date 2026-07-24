import { forwardRef } from "react";
import { WorkType } from "@/types";

interface ShareCardProps {
  type: WorkType;
}

/**
 * Fixed-size (1080x1350) portrait card designed to be captured with
 * html-to-image and downloaded as a shareable PNG for LinkedIn / IG Stories.
 */
const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(function ShareCard(
  { type },
  ref
) {
  return (
    <div
      ref={ref}
      style={{
        width: 1080,
        height: 1350,
        position: "relative",
        background: `linear-gradient(160deg, ${type.colorSoft} 0%, #FFFFFF 55%, ${type.colorSoft} 100%)`,
        fontFamily: "var(--font-body), sans-serif",
        display: "flex",
        flexDirection: "column",
        padding: 80,
        boxSizing: "border-box",
      }}
    >
      {/* decorative helix dots */}
      <div style={{ position: "absolute", top: 60, right: 60, display: "flex", gap: 12 }}>
        {["#4F7CFF", "#FFD93D", "#FF6B9D", "#6BCB77", "#9B5DE5"].map((c) => (
          <div key={c} style={{ width: 18, height: 18, borderRadius: 999, background: c }} />
        ))}
      </div>

      {/* brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 40 }}>🧬</span>
        <span
          style={{
            fontFamily: "var(--font-display), sans-serif",
            fontSize: 34,
            fontWeight: 700,
            color: "#2B2640",
          }}
        >
          WorkDNA
        </span>
      </div>

      {/* main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div
          style={{
            width: 220,
            height: 220,
            borderRadius: 56,
            background: type.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 120,
            boxShadow: `0 24px 60px ${type.color}55`,
          }}
        >
          {type.emoji}
        </div>

        <p
          style={{
            marginTop: 40,
            marginBottom: 0,
            fontFamily: "var(--font-display), sans-serif",
            fontSize: 30,
            fontWeight: 600,
            color: type.color,
          }}
        >
          Work DNA-ku adalah
        </p>
        <h1
          style={{
            marginTop: 8,
            marginBottom: 20,
            fontFamily: "var(--font-display), sans-serif",
            fontSize: 84,
            fontWeight: 700,
            color: "#2B2640",
            lineHeight: 1.05,
          }}
        >
          {type.name}
        </h1>
        <p style={{ fontSize: 32, color: "#5C5677", maxWidth: 780, lineHeight: 1.4 }}>
          {type.tagline}
        </p>

        <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 18 }}>
          {type.strengths.slice(0, 3).map((s) => (
            <div key={s} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 999,
                  background: type.colorSoft,
                  color: type.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  fontWeight: 800,
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                ✓
              </div>
              <span style={{ fontSize: 28, color: "#2B2640", fontWeight: 600, maxWidth: 760 }}>
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* footer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "2px solid rgba(43,38,64,0.08)",
          paddingTop: 32,
        }}
      >
        <span style={{ fontSize: 24, color: "#9490AC", fontWeight: 700 }}>
          Apa Work DNA-mu?
        </span>
        <span style={{ fontSize: 24, color: "#9490AC", fontWeight: 700 }}>
          Bukan tes kepribadian — cuma refleksi seru ✨
        </span>
      </div>
    </div>
  );
});

export default ShareCard;
