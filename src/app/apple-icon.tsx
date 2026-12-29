import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#121212",
        }}
      >
        <div style={{ width: 80, height: 22, background: "#4cc9b0" }} />
        <div
          style={{
            width: 74,
            height: 74,
            marginLeft: -4,
            borderRadius: 37,
            background: "#4cc9b0",
          }}
        />
      </div>
    ),
    size,
  );
}
