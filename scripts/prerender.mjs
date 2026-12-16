// Writes a static HTML file for each case study (dist/projects/<slug>/index.html)
// with its own title, description, canonical URL and readable content, so search
// engines index every case study as its own page. React takes over on load.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { CASE_STUDIES } from "../src/data/caseStudies.js";

const SITE = "https://hashem-portfol.netlify.app";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const base = readFileSync("dist/index.html", "utf8");

function swapMeta(html, cs) {
  const url = `${SITE}/projects/${cs.slug}/`;
  const img = cs.images[0]?.src;
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(cs.seoTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(cs.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="article" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${esc(cs.seoTitle)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${esc(cs.description)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${esc(cs.seoTitle)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${esc(cs.description)}" />`);
  if (img) {
    out = out
      .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${img}" />`)
      .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${img}" />`);
  }
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: cs.title,
        description: cs.description,
        url,
        ...(img ? { image: img } : {}),
        author: { "@type": "Person", name: "Hashem Al-Rabiee", url: `${SITE}/` },
        about: cs.tools,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/#projects` },
          { "@type": "ListItem", position: 3, name: cs.title, item: url },
        ],
      },
    ],
  };
  out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  return out;
}

function staticBody(cs) {
  const parts = [`<h1>${esc(cs.title)}</h1>`, `<p>${esc(cs.summary)}</p>`];
  parts.push(`<ul>${cs.stats.map(([v, k]) => `<li>${esc(k)}: ${esc(v)}</li>`).join("")}</ul>`);
  for (const sec of cs.sections) {
    parts.push(`<h2>${esc(sec.heading)}</h2>`);
    (sec.paragraphs || []).forEach((p) => parts.push(`<p>${esc(p)}</p>`));
    if (sec.code) parts.push(`<pre><code>${esc(sec.code)}</code></pre>`);
    if (sec.table) {
      parts.push(`<table><tr>${sec.table.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`);
    }
    if (sec.bullets) parts.push(`<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`);
    (sec.after || []).forEach((p) => parts.push(`<p>${esc(p)}</p>`));
  }
  parts.push(`<p>Tools: ${cs.tools.map(esc).join(", ")}</p>`);
  parts.push(`<p><a href="${cs.github}">View the code on GitHub</a> · <a href="/">Back to Hashem Al-Rabiee's portfolio</a></p>`);
  return `<div id="root">\n      <main style="max-width:860px;margin:0 auto;padding:80px 24px;font-family:Inter,system-ui,sans-serif;color:#232E23">${parts.join("\n")}</main>\n    </div>`;
}

for (const cs of CASE_STUDIES) {
  let html = swapMeta(base, cs);
  html = html.replace(/<div id="root">[\s\S]*?<\/main>\s*<\/div>/, staticBody(cs));
  mkdirSync(`dist/projects/${cs.slug}`, { recursive: true });
  writeFileSync(`dist/projects/${cs.slug}/index.html`, html);
}

const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE}/`, ...CASE_STUDIES.map((c) => `${SITE}/projects/${c.slug}/`)];
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u, i) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${i === 0 ? "1.0" : "0.8"}</priority>\n  </url>`)
    .join("\n")}\n</urlset>\n`
);
console.log(`Prerendered ${CASE_STUDIES.length} case studies and sitemap.xml`);
