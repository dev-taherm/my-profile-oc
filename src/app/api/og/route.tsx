import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";
import { siteConfig } from "@/lib/constants";

export const runtime = "nodejs";

async function loadFont(locale: string): Promise<ArrayBuffer | null> {
  if (locale !== "ar") return null;

  try {
    const buffer = await readFile(path.join(process.cwd(), "public/fonts/IBMPlexSansArabic-Regular.ttf"));
    return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
  } catch {
    const res = await fetch(new URL("/fonts/IBMPlexSansArabic-Regular.ttf", siteConfig.url));
    if (res.ok) return res.arrayBuffer();
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || siteConfig.name;
  const subtitle = searchParams.get("subtitle") || "Software Engineer";
  const locale = searchParams.get("locale") || "en";

  const fontData = await loadFont(locale);
  const fontFamily = locale === "ar" && fontData ? "IBM Plex Sans Arabic" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0b0e10 0%, #0d1713 100%)",
          color: "#f4f7f4",
          fontFamily,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: "linear-gradient(90deg, transparent, #5cff9a, transparent)",
            opacity: 0.8,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            right: "0",
            height: "1px",
            background: "rgba(92, 255, 154, 0.18)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            position: "absolute",
            top: "64px",
            left: "80px",
            fontSize: "16px",
            letterSpacing: "0.16em",
            color: "#8a9a92",
          }}
        >
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "99px",
              background: "#5cff9a",
            }}
          />
          PORTFOLIO / 2026
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "13px",
              letterSpacing: "0.22em",
              color: "#5cff9a",
            }}
          >
            <span>{"//"}</span>
            <span style={{ color: "#9aa7a0" }}>TAHER.MAHRAM</span>
            <span style={{ color: "rgba(92,255,154,0.35)" }}>—</span>
            <span style={{ color: "#9aa7a0" }}>SYSTEM.PAGE</span>
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: locale === "ar" ? "0" : "-0.03em",
              textAlign: locale === "ar" ? "right" : "left",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              gap: "14px",
              fontSize: "30px",
              fontWeight: 400,
              color: "#9aa7a0",
              lineHeight: 1.3,
            }}
          >
            <span style={{ color: "#5cff9a" }}>&gt;</span>
            <span>{subtitle}</span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "60px",
            left: "80px",
            fontSize: "18px",
            color: "#71807a",
            fontWeight: 400,
            letterSpacing: "0.08em",
          }}
        >
          {siteConfig.url.replace("https://", "")}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "absolute",
            top: "56px",
            right: "80px",
            width: "52px",
            height: "52px",
            borderRadius: "13px",
            background: "linear-gradient(150deg, #5df0a4 0%, #3ed88b 100%)",
          }}
        >
          <div
            style={{
              display: "flex",
              position: "relative",
              width: "38px",
              height: "28px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "27px",
                height: "6.5px",
                borderRadius: "99px",
                background: "#07130d",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "10.25px",
                width: "6.5px",
                height: "28px",
                borderRadius: "99px",
                background: "#07130d",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "22.5px",
                left: "26.5px",
                width: "11.5px",
                height: "5.5px",
                borderRadius: "99px",
                background: "#07130d",
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: fontData
        ? [
            {
              name: "IBM Plex Sans Arabic",
              data: fontData,
              style: "normal",
              weight: 400,
            },
          ]
        : undefined,
    },
  );
}
