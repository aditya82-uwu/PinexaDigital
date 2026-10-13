import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site-config";

export const dynamic = "force-static";

/** Default 1200x630 social preview, referenced by the root layout and pageMetadata(). */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#171717",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 36, fontWeight: 700, color: "#a3a3a3" }}>{SITE.brandName}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
            Digital marketing that turns searches into customers.
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#a3a3a3", marginTop: 28 }}>
            SEO, paid ads, social media, content and email marketing for brands worldwide
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#0070f3" }}>www.pinexadigital.com</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
