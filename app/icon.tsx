import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0C0A09",
          color: "#FAF9F7",
          fontSize: 32,
          fontFamily: "serif",
          letterSpacing: 2,
        }}
      >
        T
      </div>
    ),
    { ...size }
  );
}
