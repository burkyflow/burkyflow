// Branded 1200x630 share card for each published post at /blog/<slug>/og.png, generated at
// build time (design in lib/blog-og.tsx). The post page points og:image, twitter:image and the
// article JSON-LD at it with `ogImageUrl`.
// A plain route handler instead of the opengraph-image file convention: that convention only
// allows a per-post alt text through generateImageMetadata, whose images are not prerendered.
import { posts } from "@/content/blog";
import { blogOgImage } from "@/lib/blog-og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return blogOgImage(slug);
}
