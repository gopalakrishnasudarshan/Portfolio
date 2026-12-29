import { ImageResponse } from "next/og";

export const alt = "Sudarshan Gopalakrishna, Backend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#0a0a0a",
          color: "#ededed",
        }}
      >
        <div style={{ fontSize: 76 }}>Sudarshan Gopalakrishna</div>
        <div style={{ fontSize: 42, marginTop: 24, opacity: 0.8 }}>
          Backend Developer
        </div>
        <div style={{ fontSize: 34, marginTop: 48, opacity: 0.6 }}>
          Java, Spring Boot, Python
        </div>
      </div>
    ),
    size,
  );
}
