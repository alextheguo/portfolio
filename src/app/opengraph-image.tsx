import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Alexander Guo, Director & Actor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAME = "ALEXANDER GUO";

// Inter Black, the site's heading weight, trimmed to just the letters drawn.
async function loadInterBlack() {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Inter:wght@900&text=${encodeURIComponent(NAME)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

// Link preview: the name, centered, white on the site's black. Centered so it
// survives previews that crop the image to a square.
export default async function OpengraphImage() {
  const font = await loadInterBlack();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0b0b0b",
        color: "#ffffff",
        fontFamily: font ? "Inter" : "sans-serif",
        fontWeight: 900,
        fontSize: 104,
        letterSpacing: "-6px",
        lineHeight: 0.86,
      }}
    >
      <div>ALEXANDER</div>
      <div>GUO</div>
    </div>,
    {
      ...size,
      fonts: font ? [{ name: "Inter", data: font, weight: 900, style: "normal" }] : [],
    },
  );
}
