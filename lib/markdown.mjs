// Markdown -> HTML, shared by the site (lib/essays.ts) and scripts/lock-essays.mjs.
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";

/** @param {string} markdown @returns {Promise<string>} */
export async function renderMarkdown(markdown) {
  return String(
    await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeStringify)
      .process(markdown)
  );
}

/** @param {unknown} d @returns {string} */
export function toDateString(d) {
  if (d instanceof Date) return d.toISOString().slice(0, 10);
  return String(d ?? "");
}
