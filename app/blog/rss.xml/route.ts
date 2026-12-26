import { getPublicPosts } from "@/lib/content";
import { site } from "@/data/site-config";
import { absoluteUrl } from "@/lib/seo";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(value: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toUTCString();
}

/** English RSS feed for published blog posts. */
export async function GET() {
  const posts = await getPublicPosts("en");
  const feedUrl = absoluteUrl("/blog/rss.xml");
  const blogUrl = absoluteUrl("/blog");
  const latest = posts.reduce<string>(
    (max, post) => (post.updatedAt > max ? post.updatedAt : max),
    site.contentUpdated,
  );
  const lastBuildDate =
    toRfc822(latest) ?? toRfc822(site.contentUpdated) ?? "Mon, 21 Dec 2026 00:00:00 GMT";

  const items = posts
    .map((post) => {
      const link = absoluteUrl(`/blog/${post.slug}`);
      const pubDate = toRfc822(post.publishedAt ?? post.createdAt);
      const categories = post.tags
        .map((tag) => `\n      <category>${escapeXml(tag)}</category>`)
        .join("");
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      ${pubDate ? `<pubDate>${escapeXml(pubDate)}</pubDate>` : ""}
      <description>${escapeXml(post.excerpt)}</description>${categories}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${site.name} — Blog`)}</title>
    <link>${escapeXml(blogUrl)}</link>
    <description>${escapeXml("Notes on web design, performance, content structure and building clear, considered websites.")}</description>
    <language>en</language>
    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
