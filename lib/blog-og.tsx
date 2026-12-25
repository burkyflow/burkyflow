// Branded 1200x630 share card for blog posts (Open Graph and X). Rendered at build time by
// app/blog/[slug]/og.png/route.tsx with `next/og`; the page metadata comes from lib/blog-og-meta.ts.
// The post's own cover photo fills the card under a dark brand gradient, with the topic chip,
// the title (up to 3 lines), the white BurkyFlow logo and "burkyflow.com".
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { posts } from "@/content/blog";
import { postTopic, type TopicKey } from "@/components/BlogCard";
import { noDashes, ogSize } from "@/lib/blog-og-meta";

// Topic chip colors, based on the pills in components/BlogCard.tsx but tuned to stand out on the
// navy card: "ai" uses the logo blue, "calls" a brighter coral and "auto" a deeper amber (-700);
// crm, search and automation keep their Tailwind -600 shades.
const chipColor: Record<TopicKey, string> = {
  ai: "#1E76F5",
  calls: "#E0401A",
  crm: "#059669",
  search: "#7C3AED",
  auto: "#B45309",
  automation: "#0D9488",
};

const ASSETS = path.join(process.cwd(), "assets", "og");
const PUBLIC_DIR = path.join(process.cwd(), "public");

// Loaded once per build worker and shared by every card.
let shared: Promise<{ extraBold: Buffer; semiBold: Buffer; logo: string }> | undefined;
function sharedAssets() {
  shared ??= Promise.all([
    readFile(path.join(ASSETS, "Inter-ExtraBold.ttf")),
    readFile(path.join(ASSETS, "Inter-SemiBold.ttf")),
    readFile(path.join(ASSETS, "logo-white.png")),
  ]).then(([extraBold, semiBold, logo]) => ({ extraBold, semiBold, logo: `data:image/png;base64,${logo.toString("base64")}` }));
  return shared;
}

function sniffMime(bytes: Buffer) {
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return "image/png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return "image/jpeg";
  if (bytes.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  if (bytes.subarray(0, 3).toString("ascii") === "GIF") return "image/gif";
  return "application/octet-stream";
}

// Satori draws PNG and JPEG reliably, so other formats (WebP, AVIF) are converted with sharp,
// which also crops the photo to the card size to keep the embedded data small.
async function toDataUrl(bytes: Buffer) {
  try {
    const sharp = (await import("sharp")).default;
    const jpeg = await sharp(bytes).resize(ogSize.width, ogSize.height, { fit: "cover" }).jpeg({ quality: 82 }).toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    const mime = sniffMime(bytes);
    if (mime !== "image/png" && mime !== "image/jpeg") return undefined;
    return `data:${mime};base64,${bytes.toString("base64")}`;
  }
}

// The cover photo as a data URL: a remote address (Unsplash) is fetched, a site path such as
// "/images/blog/<slug>.webp" is read from public/. Returns undefined when it cannot be loaded,
// and the card falls back to the plain brand gradient.
async function loadPhoto(photo: string) {
  try {
    let bytes: Buffer;
    if (/^https?:\/\//.test(photo)) {
      const url = photo.includes("images.unsplash.com") && !photo.includes("?")
        ? `${photo}?fm=jpg&fit=crop&w=${ogSize.width}&h=${ogSize.height}&q=80`
        : photo;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      bytes = Buffer.from(await res.arrayBuffer());
    } else {
      const file = path.join(PUBLIC_DIR, path.normalize(photo.replace(/^\/+/, "")));
      if (!file.startsWith(PUBLIC_DIR + path.sep)) throw new Error("path outside public/");
      bytes = await readFile(file);
    }
    return await toDataUrl(bytes);
  } catch (error) {
    console.warn(`[og] Could not load cover photo "${photo}": ${(error as Error).message}`);
    return undefined;
  }
}

const TITLE_WIDTH = 940;
const TITLE_SPACING = -1.5;
const TITLE_SIZES = [72, 64, 56, 50];

// Longer titles start at a smaller size.
function titleSize(title: string) {
  const n = title.length;
  return n <= 42 ? 72 : n <= 66 ? 64 : n <= 88 ? 56 : 50;
}

// Advance widths from the title font (cmap format 4 + hmtx), to count the title's lines before
// rendering. Satori's textWrap "balance" cannot be combined with lineClamp (balancing then
// shrinks the lines until the text is cut), so the card balances titles that fit in 3 lines
// and only clamps, with an ellipsis, a title that does not fit even at the smallest size.
function fontAdvances(font: Buffer) {
  const tables = new Map<string, number>();
  for (let i = 0, n = font.readUInt16BE(4); i < n; i++) {
    const rec = 12 + i * 16;
    tables.set(font.toString("ascii", rec, rec + 4), font.readUInt32BE(rec + 8));
  }
  const head = tables.get("head")!, hhea = tables.get("hhea")!, hmtx = tables.get("hmtx")!, cmap = tables.get("cmap")!;
  const unitsPerEm = font.readUInt16BE(head + 18);
  const metrics = font.readUInt16BE(hhea + 34);
  let sub = -1;
  for (let i = 0, n = font.readUInt16BE(cmap + 2); i < n; i++) {
    const rec = cmap + 4 + i * 8;
    const platform = font.readUInt16BE(rec), encoding = font.readUInt16BE(rec + 2);
    const at = cmap + font.readUInt32BE(rec + 4);
    if (((platform === 3 && encoding === 1) || platform === 0) && font.readUInt16BE(at) === 4) { sub = at; break; }
  }
  const glyph = (code: number) => {
    if (sub < 0 || code > 0xffff) return 0;
    const segX2 = font.readUInt16BE(sub + 6);
    for (let i = 0; i < segX2; i += 2) {
      const end = font.readUInt16BE(sub + 14 + i);
      if (end < code) continue;
      const start = font.readUInt16BE(sub + 16 + segX2 + i);
      if (start > code) return 0;
      const delta = font.readInt16BE(sub + 16 + 2 * segX2 + i);
      const rangePos = sub + 16 + 3 * segX2 + i;
      const range = font.readUInt16BE(rangePos);
      if (range === 0) return (code + delta) & 0xffff;
      const id = font.readUInt16BE(rangePos + range + 2 * (code - start));
      return id === 0 ? 0 : (id + delta) & 0xffff;
    }
    return 0;
  };
  // Width in em of one character, letter spacing excluded.
  return (char: string) => font.readUInt16BE(hmtx + 4 * Math.min(glyph(char.codePointAt(0) ?? 0), metrics - 1)) / unitsPerEm;
}

let advances: ((char: string) => number) | undefined;

// Lines the title takes at this size with plain greedy wrapping, using 97% of the width to
// leave room for kerning differences.
function titleLines(title: string, size: number, extraBold: Buffer) {
  advances ??= fontAdvances(extraBold);
  const measure = advances;
  const width = (text: string) => [...text].reduce((sum, c) => sum + measure(c) * size + TITLE_SPACING, 0);
  const space = width(" ");
  let lines = 1, line = 0;
  for (const word of title.split(/\s+/)) {
    const w = width(word);
    if (line > 0 && line + space + w > TITLE_WIDTH * 0.97) { lines++; line = w; }
    else line += (line > 0 ? space : 0) + w;
  }
  return lines;
}

// Starts at the size for the title's length and steps down until it fits in 3 lines.
function fitTitle(title: string, extraBold: Buffer) {
  for (const size of TITLE_SIZES.filter((s) => s <= titleSize(title))) {
    if (titleLines(title, size, extraBold) <= 3) return { size, fits: true };
  }
  return { size: TITLE_SIZES[TITLE_SIZES.length - 1], fits: false };
}

// The card for a published post, with the same cover photo and topic as its blog card.
export async function blogOgImage(slug: string) {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return renderOgCard({ title: "The BurkyFlow blog" });
  const { theme, photo } = postTopic(post);
  return renderOgCard({ title: post.title, topic: theme.key, label: theme.label, photo });
}

// `photo` is a remote address or a path under public/ (for example "/images/blog/<slug>.webp").
export async function renderOgCard({ title: rawTitle, topic, label, photo }: { title: string; topic?: TopicKey; label?: string; photo?: string }) {
  const { extraBold, semiBold, logo } = await sharedAssets();
  const background = photo ? await loadPhoto(photo) : undefined;
  const title = noDashes(rawTitle);
  const { size, fits } = fitTitle(title, extraBold);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: "#0B1A33", fontFamily: "Inter" }}>
        {background && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={background} alt="" width={ogSize.width} height={ogSize.height} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        )}
        {/* Dark brand gradient: strongest behind the text on the left, lighter over the photo. */}
        <div
          style={{
            position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex",
            backgroundImage: "linear-gradient(90deg, rgba(9,22,46,0.96) 0%, rgba(11,30,62,0.88) 42%, rgba(18,44,88,0.50) 72%, rgba(18,44,88,0.18) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex",
            backgroundImage: "linear-gradient(180deg, rgba(6,14,30,0.35) 0%, rgba(6,14,30,0) 35%, rgba(6,14,30,0) 60%, rgba(6,14,30,0.7) 100%)",
          }}
        />
        {/* Soft coral glow in the corner echoes the logo's two colors. */}
        <div
          style={{
            position: "absolute", right: -220, bottom: -260, width: 640, height: 640, display: "flex", borderRadius: 9999,
            backgroundImage: "radial-gradient(circle, rgba(255,82,41,0.18) 0%, rgba(255,82,41,0) 60%)",
          }}
        />

        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 72px 64px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="BurkyFlow" width={242} height={50} style={{ width: 242, height: 50 }} />

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", maxWidth: TITLE_WIDTH }}>
            {topic && label && (
              <div
                style={{
                  display: "flex", alignItems: "center", backgroundColor: chipColor[topic], color: "#FFFFFF",
                  fontSize: 26, fontWeight: 600, padding: "9px 24px", borderRadius: 9999, letterSpacing: 0.2,
                  border: "1px solid rgba(255,255,255,0.28)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
                }}
              >
                {label}
              </div>
            )}
            <div
              style={{
                marginTop: 24, color: "#FFFFFF", fontSize: size, fontWeight: 800, lineHeight: 1.1, letterSpacing: TITLE_SPACING,
                display: "block", ...(fits ? { textWrap: "balance" } : { lineClamp: 3 }), textShadow: "0 2px 18px rgba(0,0,0,0.35)",
              }}
            >
              {title}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", width: 44, height: 6, borderRadius: 9999, backgroundColor: "#FF5229", marginRight: 16 }} />
            <div style={{ display: "flex", color: "rgba(255,255,255,0.92)", fontSize: 28, fontWeight: 600, letterSpacing: 0.3 }}>burkyflow.com</div>
          </div>
        </div>

        {/* Brand strip along the bottom edge: logo blue into logo coral. */}
        <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 10, display: "flex", backgroundImage: "linear-gradient(90deg, #1E76F5 0%, #FF5229 100%)" }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Inter", data: extraBold, weight: 800, style: "normal" },
        { name: "Inter", data: semiBold, weight: 600, style: "normal" },
      ],
    },
  );
}
