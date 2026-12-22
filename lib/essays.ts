import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";

const DIR = path.join(process.cwd(), "essays");

export type EssayMeta = { slug: string; title: string; date: string };
export type Essay = EssayMeta & { html: string; thanks?: string };

function toDateString(d: unknown): string {
  if (d instanceof Date) return d.toISOString().slice(0, 10);
  return String(d ?? "");
}

export function getEssays(): EssayMeta[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data } = matter(fs.readFileSync(path.join(DIR, f), "utf8"));
      return {
        slug: f.replace(/\.md$/, ""),
        title: String(data.title ?? f),
        date: toDateString(data.date),
        draft: Boolean(data.draft),
      };
    })
    .filter((e) => !e.draft)
    .map(({ slug, title, date }) => ({ slug, title, date }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getEssay(slug: string): Promise<Essay | null> {
  const file = path.join(DIR, `${slug}.md`);
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  if (data.draft) return null;
  const html = String(
    await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeStringify)
      .process(content)
  );
  return {
    slug,
    title: String(data.title),
    date: toDateString(data.date),
    html,
    thanks: data.thanks ? String(data.thanks) : undefined,
  };
}

export function formatDate(iso: string, style: "long" | "short" = "long") {
  const d = new Date(iso + "T12:00:00Z");
  return d.toLocaleDateString("en-US", {
    month: style === "long" ? "long" : "short",
    day: style === "short" ? "numeric" : undefined,
    year: "numeric",
    timeZone: "UTC",
  });
}
