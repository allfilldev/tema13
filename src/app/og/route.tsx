import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { ogImage } from "@/lib/seo";

export async function GET() {
  const mark = await readFile(join(process.cwd(), "public/img/logo/mark-white.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 96px",
          color: "white",
          background: `linear-gradient(135deg, ${siteConfig.themeColor} 0%, #013a78 100%)`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markSrc} alt="" width={222} height={205} style={{ marginRight: 72 }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 44, marginTop: 20, opacity: 0.9 }}>{siteConfig.tagline}</div>
          <div style={{ fontSize: 30, marginTop: 28, opacity: 0.75 }}>Rumah, ruko, dan gedung</div>
        </div>
      </div>
    ),
    {
      width: ogImage.width,
      height: ogImage.height,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=86400" },
    },
  );
}
