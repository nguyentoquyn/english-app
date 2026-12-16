import { ImageResponse } from "next/og";

export function GET(request: Request) {
  const width = new URL(request.url).searchParams.get("size") === "192" ? 192 : 512;
  const size = { width, height: width };
  return new ImageResponse(
    (
      <div
        style={{
          width,
          height: width,
          background: "#0f6e68",
          color: "#f8fafc",
          fontSize: width * 0.625,
          borderRadius: width / 5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
        }}
      >
        W
      </div>
    ),
    size,
  );
}
