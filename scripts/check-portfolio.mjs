
import assert from "node:assert/strict";

const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:3137";
const legacy = ["blockchain-electoral-platform", "wira-wallet", "potosi-web3-investment", "ecommerce-platform"];
const slugs = ["yuppi", "tilcai", ...legacy];

async function load(path) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  return response.text();
}

async function checkRedirect(path, destination, headers) {
  const response = await fetch(new URL(path, base), { redirect: "manual", headers });
  assert.ok([307, 308].includes(response.status), path);
  assert.equal(new URL(response.headers.get("location"), base).pathname, destination);
}

await Promise.all([
  checkRedirect("/", "/en"),
  checkRedirect("/", "/es", { cookie: "jm-language=es" }),
  checkRedirect("/projects", "/en/projects"),
  ...legacy.map((slug) => checkRedirect(`/projects/${slug}`, `/en/projects/${slug}`)),
]);

for (const locale of ["en", "es"]) {
  const root = `/${locale}`;
  const other = locale === "en" ? "es" : "en";
  const localized = locale === "es";
  const home = await load(root);
  const index = await load(`${root}/projects`);
  assert.match(home, new RegExp(`<html lang="${locale}"`));
  for (const copy of [localized ? "Ingeniero de software" : "Software Engineer", "B2", "Sep 2026", "2026-10-02", "Noxun SRL", "Software Blockchain SRL", "Obermaier", "Stellar Ambassador", "application/ld+json"]) {
    assert.ok(home.includes(copy), copy);
  }
  assert.equal(home.match(/<p class="eyebrow date">Sep 2026/g)?.length, 2);
  const yuppiStatus = localized ? "En producción" : "Production";
  assert.ok(home.includes(`class="status">${yuppiStatus}</span>`));
  assert.ok(index.includes(`class="status">${yuppiStatus}</span>`));
  assert.doesNotMatch(home + index, /Launch-ready|Próximo lanzamiento/i);
  assert.doesNotMatch(home, /href="[^"]+\.pdf"/i);
  await Promise.all(slugs.map(async (slug) => {
    const path = `/projects/${slug}`;
    assert.ok(index.includes(`href="${root}${path}"`), path);
    const html = await load(root + path);
    assert.ok(html.includes(`href="/${other}${path}"`), `switch ${path}`);
    assert.ok(html.includes(`hrefLang="${other}"`) || html.includes(`hreflang="${other}"`));
    assert.match(html, /rel="canonical"/);
    assert.match(html, /<summary>/);
    if (slug === "yuppi") {
      assert.ok(html.includes(`class="status">${yuppiStatus}</span>`));
      assert.ok(html.includes(`property="og:description" content="${yuppiStatus} ·`));
      assert.doesNotMatch(html, /Launch-ready|Próximo lanzamiento|YUPPI has launched|YUPPI ya fue lanzado/i);
    }
    if (slug === "tilcai") assert.ok(html.includes(localized ? "Infraestructura mainnet" : "Mainnet infrastructure"));
  }));
}

const sitemap = await load("/sitemap.xml");
assert.equal((sitemap.match(/<loc>/g) || []).length, 16);
assert.ok((await load("/robots.txt")).includes("/sitemap.xml"));
assert.equal((await fetch(new URL("/en/projects/does-not-exist", base))).status, 404);
for (const asset of ["/jm.svg", "/share.png", "/projects/tu-voto-decide/logo.png", "/projects/wira/logo.png", "/projects/tilcai/logo.webp", "/projects/tu-voto-decide/screen-dashboard.png", "/projects/wira/screen-wallet-home.jpg"]) {
  const response = await fetch(new URL(asset, base));
  assert.equal(response.status, 200, asset);
  assert.match(response.headers.get("content-type"), /^image\//, asset);
  await response.arrayBuffer();
}
console.log(`Verified 16 localized pages, 7 redirects, sitemap, 404, image routes and YUPPI Production by default.`);
