// Vite plugin that makes the site readable to search engines and AI crawlers:
// - injects <title>, meta description, canonical, author, Open Graph,
//   Twitter and JSON-LD tags (data lives in src/seo/data.js)
// - puts a plain-HTML summary inside #root for crawlers that don't run
//   JavaScript; browsers with JavaScript hide it, and React replaces it
// - generates sitemap.xml at build time

import { SITE_URL, SEO, FAQ, LINKS, CREATOR, jsonLd } from "../src/seo/data.js";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const safeJson = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");

function renderHead() {
  const url = `${SITE_URL}/`;
  const image = `${SITE_URL}${SEO.image}`;
  return [
    `<title>${esc(SEO.title)}</title>`,
    `<meta name="description" content="${esc(SEO.description)}" />`,
    `<meta name="author" content="${esc(CREATOR.name)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="author" href="${CREATOR.url}" />`,
    `<meta property="og:site_name" content="${esc(SEO.name)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${esc(SEO.title)}" />`,
    `<meta property="og:description" content="${esc(SEO.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(SEO.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:creator" content="@hasindunagolla" />`,
    `<meta name="twitter:title" content="${esc(SEO.title)}" />`,
    `<meta name="twitter:description" content="${esc(SEO.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${esc(SEO.imageAlt)}" />`,
    `<script type="application/ld+json">${safeJson(jsonLd())}</script>`,
    // Hide the crawler fallback below from visitors whose browser runs JavaScript.
    `<script>document.documentElement.classList.add("js")</script>`,
    `<style>.js .seo-fallback{display:none}</style>`,
  ].join("\n    ");
}

const a = (href, text, rel = "noopener") =>
  `<a href="${esc(href)}" rel="${rel}">${esc(text)}</a>`;

function renderFallback() {
  return `
      <div class="seo-fallback">
        <h1>HasiiMusicBot – Free Telegram Music Bot</h1>
        <p>${esc(SEO.summary)}</p>
        <p>Created and maintained by ${a(CREATOR.projectPage, CREATOR.name, "author")}.</p>
        <ul>
          <li>${a(LINKS.addToGroup, `Add ${LINKS.botHandle} to a Telegram group`)}</li>
          <li>${a(LINKS.github, "Official source code on GitHub")}</li>
          <li>${a(LINKS.channel, "Telegram channel")}</li>
          <li>${a(LINKS.support, "Support group")}</li>
        </ul>
        <h2>Features</h2>
        <ul>${SEO.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <h2>Frequently asked questions</h2>
        ${FAQ.map(({ q, a: ans }) => `<h3>${esc(q)}</h3><p>${esc(ans)}</p>`).join("\n        ")}
      </div>
    `;
}

function renderSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`;
}

export default function seoPlugin() {
  return {
    name: "hasii-seo",
    transformIndexHtml(html) {
      const withHead = html.replace("<!-- seo:head -->", renderHead());
      if (withHead === html) throw new Error("hasii-seo: <!-- seo:head --> marker missing from index.html");
      return withHead.replace('<div id="root"></div>', `<div id="root">${renderFallback()}</div>`);
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: renderSitemap() });
    },
  };
}
