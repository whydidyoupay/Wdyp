import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 80, background: "#fff", color: "#000" }}>
    <div style={{ fontSize: 92, fontWeight: 700 }}>WHY DID YOU PAY?</div>
    <div style={{ fontSize: 220, fontWeight: 700 }}>2 €</div>
    <div style={{ fontSize: 36 }}>One reason. No regrets.</div>
  </div>, size);
}
