import { appendFile, cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { localeOrder, locales } from "./content.mjs";
import { renderPage, renderPrivacy } from "./template.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const gaId = process.env.GA_MEASUREMENT_ID || "G-HETCM80ZLX";

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(join(root, "public"), dist, { recursive: true });

for (const code of localeOrder) {
  const copy = locales[code];
  const localeDir = code === "en" ? dist : join(dist, code);
  await mkdir(join(localeDir, "privacy"), { recursive: true });
  await writeFile(join(localeDir, "index.html"), renderPage(copy, gaId));
  await writeFile(join(localeDir, "privacy", "index.html"), renderPrivacy(copy, gaId));
}

const indexable = localeOrder.filter(code => locales[code].indexable).map((code) => {
  const route = locales[code].route;
  return `<url><loc>https://nuts.bid${route}</loc><lastmod>2026-12-22</lastmod><changefreq>monthly</changefreq><priority>${code === "en" ? "1.0" : "0.8"}</priority></url>`;
}).join("") + ["/games/", "/games/cinder-shift/"].map(route => `<url><loc>https://nuts.bid${route}</loc><lastmod>${route === "/games/" ? "2026-12-22" : "2026-11-07"}</lastmod></url>`).join("");
await writeFile(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexable}</urlset>`);
await writeFile(join(dist, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: https://nuts.bid/sitemap.xml\n");
// Keep direct visits to retired editions and their policy pages working.
const retired = {cu:"/ru/",sq:"/",la:"/",elf:"/",nut:"/"};
const redirects = Object.entries(retired).flatMap(([code,target]) => [
  `/${code} ${target} 301`, `/${code}/ ${target} 301`,
  `/${code}/privacy ${target}privacy/ 301`,`/${code}/privacy/ ${target}privacy/ 301`
]);
await writeFile(join(dist,"_redirects"),redirects.join("\n")+"\n");
await writeFile(join(dist, "_headers"), "/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/brand/*\n  Cache-Control: public, max-age=31536000, immutable\n/art/*\n  Cache-Control: public, max-age=31536000, immutable\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'\n");

console.log(`Built ${localeOrder.length} locales in ${dist}`);

// HTML and build provenance revalidate; the game HTML must not receive injected analytics.
// https://developers.cloudflare.com/web-analytics/faq/ (Cache-Control: no-transform)
await appendFile(join(dist, '_headers'), '/games/\n  Cache-Control: no-cache\n/games/cinder-shift/\n  Cache-Control: public, no-cache, no-transform\n/games/cinder-shift/index.html\n  Cache-Control: public, no-cache, no-transform\n/games/cinder-shift/build-manifest.json\n  Cache-Control: no-cache\n/games/cinder-shift/game-analytics.js\n  Cache-Control: no-cache\n/games/cinder-shift/boot-guard.js\n  Cache-Control: no-cache\n/games/cinder-shift/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n');

// Publish the verified C01 A/B bundle at its own path, with the preview's policy.
// Detach the site's broader headers before setting the experiment's values.
await appendFile(join(dist, '_headers'), `/games/cinder-shift-experiment/*
  ! Content-Security-Policy
  ! Cache-Control
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
  Cache-Control: no-cache, no-transform
  X-Robots-Tag: noindex, nofollow
`);

