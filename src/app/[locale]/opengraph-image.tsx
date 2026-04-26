import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const alt = "Esteban Bernal — Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background:
            "radial-gradient(ellipse at 20% 0%, rgba(255,255,255,0.06), transparent 60%)," +
            "radial-gradient(ellipse at 90% 100%, rgba(212,255,0,0.04), transparent 55%)," +
            "#080809",
          color: "#f0f0f1",
        }}
      >
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid #1c1c20",
              borderRadius: 999,
              padding: "10px 18px",
              fontSize: 18,
              color: "#65656b",
              fontFamily: "monospace",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ color: "#f0f0f1" }}>✦</span>
            <span>{t("pill")}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 96,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#b0b0b3",
              maxWidth: 1000,
            }}
          >
            <span>
              {t("titleBefore")} {t("titleMiddle")}&nbsp;
            </span>
            <span style={{ color: "#f0f0f1", fontStyle: "italic" }}>
              {t("titleEmphasis")}.
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: 18,
            color: "#65656b",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#f0f0f1", fontStyle: "italic" }}>
            {SITE_NAME.toLowerCase()}
          </span>
          <span>{SITE_URL.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
