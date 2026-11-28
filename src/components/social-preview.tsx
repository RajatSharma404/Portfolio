type SocialPreviewProps = Readonly<{
  title: string;
  subtitle: string;
  detail: string;
  footer: string;
  accent: string;
  glow: string;
}>;

export function SocialPreview({
  title,
  subtitle,
  detail,
  footer,
  accent,
  glow,
}: SocialPreviewProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(circle at top left, rgba(229,169,60,0.16), transparent 34%), linear-gradient(135deg, #101012 0%, #161619 55%, #0c0c0e 100%)",
        color: "#ededeb",
        padding: 56,
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to bottom right, rgba(0,0,0,0.6), transparent 80%)",
          opacity: 0.45,
        }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 24,
          padding: 40,
          background:
            "linear-gradient(180deg, rgba(22,22,25,0.92), rgba(14,14,16,0.96))",
          boxShadow: "0 28px 80px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: accent,
              boxShadow: `0 0 0 6px ${glow}`,
            }}
          />
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(237,237,235,0.7)",
            }}
          >
            VS Code Portfolio OS
          </span>
        </div>

        <div
          style={{ maxWidth: 920, display: "flex", flexDirection: "column" }}
        >
          <div
            style={{
              fontSize: 80,
              lineHeight: 1,
              fontWeight: 700,
              letterSpacing: "-0.04em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 32,
              lineHeight: 1.15,
              color: accent,
              maxWidth: 860,
            }}
          >
            {subtitle}
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 25,
              lineHeight: 1.38,
              color: "rgba(237,237,235,0.78)",
              maxWidth: 940,
            }}
          >
            {detail}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
            fontSize: 20,
            color: "rgba(237,237,235,0.68)",
          }}
        >
          <span>{footer}</span>
          <span
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.05)",
              color: "#ededeb",
            }}
          >
            Python · AI Systems · TypeScript
          </span>
        </div>
      </div>
    </div>
  );
}
