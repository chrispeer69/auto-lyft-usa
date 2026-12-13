/* RSS 2.0 feed of the driver guides, built as /guides/rss.xml (/blog/rss.xml
   redirects here), so search engines and feed readers can spot new posts. */
import type { APIRoute } from "astro";
import { COMPANY, SITE_URL } from "../../data/company";
import { GUIDE_PAGES } from "../../data/guides";
import { guidePath } from "../../data/guides/catalog";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const GET: APIRoute = () => {
  const items = GUIDE_PAGES.slice(0, 50).map((g) => {
    const url = SITE_URL + guidePath(g.slug);
    const published = new Date(`${g.date}T09:00:00-04:00`).toUTCString();
    return `<item><title>${esc(g.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${published}</pubDate><description>${esc(g.excerpt)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>${esc(COMPANY.name)} driver guides</title>
<link>${SITE_URL}/guides</link>
<description>Breakdown and towing advice for drivers on the south and west sides of Columbus.</description>
<language>en-us</language>
${items.join("\n")}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
