import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

const FONT_CACHE = new Map<number, Promise<ArrayBuffer>>();

async function fetchNewsreader(weight: 500 | 700): Promise<ArrayBuffer> {
  const cached = FONT_CACHE.get(weight);
  if (cached) return cached;
  const promise = (async () => {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Newsreader:wght@${weight}&display=swap`,
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => res.text());
    const url = css.match(/url\((https:\/\/[^)]+)\)/)?.[1];
    if (!url) throw new Error(`Could not parse Newsreader@${weight} URL`);
    return fetch(url).then((res) => res.arrayBuffer());
  })();
  FONT_CACHE.set(weight, promise);
  return promise;
}

type OgImageOptions = {
  eyebrow?: string;
  title: string;
  description?: string;
  accent?: string;
};

const PALETTE = {
  bg: "#f7f1e6",
  card: "#fbf6ee",
  foreground: "#1f3b3b",
  accent: "#c2562a",
  blobAccent: "rgba(194, 86, 42, 0.22)",
  blobInk: "rgba(31, 59, 59, 0.16)",
  border: "rgba(31, 59, 59, 0.10)",
} as const;

export async function renderOgImage({
  eyebrow,
  title,
  description,
  accent = "Ellie Earle — Product Designer",
}: OgImageOptions): Promise<ImageResponse> {
  const [bold, medium] = await Promise.all([
    fetchNewsreader(700),
    fetchNewsreader(500),
  ]);

  const headingSize =
    title.length > 90
      ? 52
      : title.length > 70
        ? 60
        : title.length > 50
          ? 72
          : title.length > 30
            ? 84
            : 92;
  const trimmedDescription =
    description && description.length > 140
      ? `${description.slice(0, 137).trimEnd()}…`
      : description;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: PALETTE.bg,
        padding: 56,
        fontFamily: "Newsreader",
      }}
    >
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PALETTE.card,
          borderRadius: 28,
          border: `1px solid ${PALETTE.border}`,
          padding: "72px 80px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -100,
            width: 320,
            height: 320,
            borderRadius: 999,
            background: PALETTE.blobAccent,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 60,
            right: -180,
            width: 360,
            height: 360,
            borderRadius: 999,
            background: PALETTE.blobInk,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {eyebrow ? (
            <div
              style={{
                color: PALETTE.accent,
                fontSize: 26,
                letterSpacing: 6,
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              marginTop: eyebrow ? 36 : 0,
              maxWidth: 880,
              color: PALETTE.foreground,
              fontSize: headingSize,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: -1,
              display: "flex",
            }}
          >
            {title}
          </div>
          {trimmedDescription ? (
            <div
              style={{
                marginTop: 32,
                maxWidth: 820,
                color: PALETTE.foreground,
                fontSize: 30,
                lineHeight: 1.35,
                fontWeight: 500,
                opacity: 0.82,
                display: "flex",
              }}
            >
              {trimmedDescription}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              width: 240,
              height: 4,
              background: PALETTE.accent,
              borderRadius: 2,
            }}
          />
          <div
            style={{
              color: PALETTE.foreground,
              opacity: 0.78,
              fontSize: 24,
              fontWeight: 500,
              letterSpacing: 0.5,
              display: "flex",
            }}
          >
            {accent}
          </div>
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Newsreader", data: bold, weight: 700, style: "normal" },
        { name: "Newsreader", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
