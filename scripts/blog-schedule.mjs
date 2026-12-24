// Lists the upcoming blog posts and checks the publishing calendar described in
// content/BLOG_SCHEDULE.md: two high-quality posts a month, on the 2nd and 4th
// Tuesday (a Monday is allowed), at least 10 days apart, never two on one date.
//
// Run `npm run blog:schedule`. It exits with an error when a post dated after today
// breaks one of those rules. Posts in content/drafts are not published and not checked.
import matter from "gray-matter";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const DIRS = ["content/posts", "content/blog"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ALLOWED_DAYS = new Set([1, 2]); // Tue (default), Mon
const PER_MONTH = 2;
const MIN_GAP_DAYS = 10;

const isoDate = (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? "").slice(0, 10));
const weekday = (iso) => new Date(`${iso}T00:00:00Z`).getUTCDay();
const dayNumber = (iso) => Date.parse(`${iso}T00:00:00Z`) / 86400000;
const today = new Date().toISOString().slice(0, 10);

const posts = [];
for (const dir of DIRS) {
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir)) {
    if (!/\.mdx?$/.test(file)) continue;
    const { data } = matter(readFileSync(join(dir, file), "utf8"));
    posts.push({ file: join(dir, file), date: isoDate(data.date), category: data.category ?? "-", title: data.title ?? file });
  }
}
posts.sort((a, b) => (a.date === b.date ? a.file.localeCompare(b.file) : a.date < b.date ? -1 : 1));

const upcoming = posts.filter((p) => p.date > today);
const errors = [];

for (const p of upcoming) {
  if (!ALLOWED_DAYS.has(weekday(p.date))) errors.push(`${p.date} is a ${DAYS[weekday(p.date)]} (use a Tuesday, or a Monday): ${p.file}`);
}

const byMonth = new Map();
for (const p of upcoming) byMonth.set(p.date.slice(0, 7), [...(byMonth.get(p.date.slice(0, 7)) ?? []), p]);
for (const [month, list] of byMonth) {
  // Count posts already published earlier in the same month too.
  const published = posts.filter((p) => p.date <= today && p.date.slice(0, 7) === month).length;
  if (list.length + published > PER_MONTH) errors.push(`${month} has ${list.length + published} posts (max ${PER_MONTH} a month)`);
}

const recent = posts.filter((p) => p.date <= today).slice(-1);
const sequence = [...recent, ...upcoming];
for (let i = 1; i < sequence.length; i++) {
  const gap = dayNumber(sequence[i].date) - dayNumber(sequence[i - 1].date);
  if (gap === 0) errors.push(`${sequence[i].date} has two posts: ${sequence[i - 1].file}, ${sequence[i].file}`);
  else if (gap < MIN_GAP_DAYS) errors.push(`${sequence[i - 1].date} and ${sequence[i].date} are ${gap} days apart (min ${MIN_GAP_DAYS}): ${sequence[i].file}`);
}

console.log(`Upcoming posts after ${today} (${upcoming.length}):\n`);
const width = Math.max(8, ...upcoming.map((p) => p.category.length));
for (const p of upcoming) console.log(`${p.date}  ${DAYS[weekday(p.date)]}  ${p.category.padEnd(width)}  ${p.title}`);
if (!upcoming.length) console.log("(none scheduled)");

if (errors.length) {
  console.error(`\nSchedule errors (${errors.length}):`);
  for (const e of errors.slice(0, 25)) console.error(`  - ${e}`);
  if (errors.length > 25) console.error(`  ... and ${errors.length - 25} more`);
  process.exit(1);
}
console.log(`\nSchedule OK: at most ${PER_MONTH} posts a month, Tuesdays or Mondays, ${MIN_GAP_DAYS}+ days apart.`);
