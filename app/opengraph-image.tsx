import { ImageResponse } from "next/og";
import { getSettings } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Rent Safar, car and bike rental in Guwahati";

export default async function OG() {
  const { phone } = await getSettings();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0b1f3a", color: "white" }}>
        <div style={{ display: "flex", fontSize: 100, fontWeight: 700 }}>Rent<span style={{ color: "#d7192d", marginLeft: 24 }}>Safar</span></div>
        <div style={{ display: "flex", fontSize: 44, marginTop: 16 }}>Self-Drive Car and Bike Rental in Guwahati</div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 40, color: "#cbd5e1" }}>{`Call or WhatsApp ${phone}`}</div>
      </div>
    ),
    size,
  );
}
