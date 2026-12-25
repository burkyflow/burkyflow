// Address and alt text of a blog post's branded share card (rendered by lib/blog-og.tsx at
// /blog/<slug>/og.png). Kept apart from the renderer so the post page does not load next/og.
import { createHash } from "node:crypto";
import type { Post } from "@/content/blog";
import { postTopic } from "@/components/BlogCard";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

// Share cards follow the site's writing rules: no em or en dashes in visible text.
export const noDashes = (text: string) =>
  text.replace(/(\d)\s*[\u2013\u2014]\s*(\d)/g, "$1-$2").replace(/\s*[\u2013\u2014]\s*/g, ", ");

export function ogAlt(post: Post) {
  return noDashes(`Cover card for "${post.title}" on the BurkyFlow blog (${postTopic(post).theme.label})`);
}

// Absolute card address. The `v` query changes when the title, topic or photo changes, so
// LinkedIn, Facebook and X fetch the new card instead of showing their cached copy.
export function ogImageUrl(post: Post) {
  const { theme, photo } = postTopic(post);
  const v = createHash("sha1").update(`${post.title}|${theme.key}|${photo}`).digest("hex").slice(0, 8);
  return `${site.url}/blog/${post.slug}/og.png?v=${v}`;
}
