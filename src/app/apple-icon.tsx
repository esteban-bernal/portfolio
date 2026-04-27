import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Apple touch icon — el que iOS / Safari usan al añadir a pantalla de inicio
 * o como avatar en pestañas. Mismo branding que el favicon SVG: "e" cursiva
 * blanca sobre fondo casi-negro.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080809",
          color: "#f0f0f1",
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          fontWeight: 300,
          fontSize: 130,
          lineHeight: 1,
        }}
      >
        e
      </div>
    ),
    { ...size },
  );
}
