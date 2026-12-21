import { ImageResponse } from "next/og";

export const alt = "Flora Jewels – Indore's Biggest Artificial Jewellery Store";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #fff0f6 0%, #ffd6e7 55%, #d6246e 100%)",
          color: "#3a1027",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 150, fontWeight: 700, color: "#d6246e", letterSpacing: 4 }}>Flora</div>
        <div style={{ fontSize: 40, letterSpacing: 10, marginTop: 4 }}>JEWELS · INDORE</div>
        <div style={{ fontSize: 44, marginTop: 40 }}>Indore&apos;s Biggest Artificial Jewellery Store</div>
        <div style={{ fontSize: 30, marginTop: 20, opacity: 0.8 }}>121 Bank Colony, Narendra Tiwari Marg · +91 99266 11136</div>
      </div>
    ),
    size
  );
}
