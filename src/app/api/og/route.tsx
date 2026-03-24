import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const title = searchParams.get("title") || "Hello World";
  const description = searchParams.get("description") || "";
  const theme = searchParams.get("theme") === "dark" ? "dark" : "light";
  const accent = searchParams.get("accent") || "#6366f1";

  const isDark = theme === "dark";
  const bg = isDark ? "#0f172a" : "#ffffff";
  const fg = isDark ? "#f1f5f9" : "#0f172a";
  const subtitleColor = isDark ? "#94a3b8" : "#64748b";
  const cardBg = isDark ? "#1e293b" : "#f8fafc";
  const borderColor = isDark ? "#334155" : "#e2e8f0";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: bg,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            background: `radial-gradient(circle at 20% 20%, ${accent}22 0%, transparent 50%), radial-gradient(circle at 80% 80%, ${accent}15 0%, transparent 50%)`,
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background: `linear-gradient(90deg, ${accent}, ${accent}88, ${accent})`,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "60px 80px",
            margin: "40px",
            borderRadius: "24px",
            background: cardBg,
            border: `1px solid ${borderColor}`,
            width: "calc(100% - 80px)",
            height: "calc(100% - 80px)",
            boxShadow: isDark
              ? "0 25px 50px -12px rgba(0,0,0,0.5)"
              : "0 25px 50px -12px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: "16px",
              }}
            >
              <div
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "white",
                  display: "flex",
                }}
              />
            </div>
            <div
              style={{
                fontSize: "20px",
                color: accent,
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase" as const,
                display: "flex",
              }}
            >
              OG Image
            </div>
          </div>

          <div
            style={{
              fontSize: title.length > 40 ? "48px" : "64px",
              fontWeight: 800,
              color: fg,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: description ? "24px" : "0",
              display: "flex",
              maxWidth: "900px",
            }}
          >
            {title}
          </div>

          {description && (
            <div
              style={{
                fontSize: "28px",
                color: subtitleColor,
                lineHeight: 1.5,
                maxWidth: "800px",
                display: "flex",
              }}
            >
              {description}
            </div>
          )}

          <div
            style={{
              position: "absolute",
              bottom: "60px",
              right: "80px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: accent,
                display: "flex",
              }}
            />
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: `${accent}88`,
                display: "flex",
              }}
            />
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: `${accent}44`,
                display: "flex",
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
