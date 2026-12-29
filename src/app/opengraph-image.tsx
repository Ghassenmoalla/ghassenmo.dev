import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteMetadata } from "@/data/siteMetadata";

export const alt = `${siteMetadata.title}, ${siteMetadata.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const font = await readFile(
    join(process.cwd(), "src/assets/SpaceGrotesk-Regular.ttf"),
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#121212",
          color: "#f2f2f2",
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", marginLeft: 90, fontSize: 104 }}>
          {siteMetadata.title}
        </div>
        <div
          style={{
            display: "flex",
            marginLeft: 94,
            marginTop: 8,
            fontSize: 48,
            color: "#4cc9b0",
          }}
        >
          {siteMetadata.role}
        </div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 70 }}>
          <div style={{ width: 820, height: 8, background: "#4cc9b0" }} />
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              background: "#4cc9b0",
            }}
          />
          <div style={{ width: 344, height: 6, background: "#3a3a3a" }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Space Grotesk", data: font, style: "normal" }],
    },
  );
}
