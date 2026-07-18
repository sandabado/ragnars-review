const items = [
  { title: "Who Is Ragnar?", href: "https://ragnars.review/about", description: "The editorial manifesto and Greater Good standard of Ragnar’s Review." },
];

const escapeXml = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8" ?><rss version="2.0"><channel><title>Ragnar&apos;s Review</title><link>https://ragnars.review</link><description>Whatever the Greater Good Demands</description>${items.map((item) => `<item><title>${escapeXml(item.title)}</title><link>${item.href}</link><guid>${item.href}</guid><description>${escapeXml(item.description)}</description></item>`).join("")}</channel></rss>`;
  return new Response(body, { headers: { "content-type": "application/rss+xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
