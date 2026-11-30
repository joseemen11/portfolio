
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
  const currentLanguage = new RegExp(`class="locale-picker"><summary[^>]*>${locale.toUpperCase()}</summary>`);
  assert.match(home, new RegExp(`<html lang="${locale}"`));
  assert.match(home, currentLanguage);
  assert.match(home, /class="hero-artwork"[^>]*aria-hidden="true"[^>]*focusable="false"/);
  assert.ok(home.includes(localized ? "Backend y arquitectura" : "Backend &amp; Architecture"));
  assert.ok(home.includes(localized ? "/share-es.png" : "/share.png"));
  assert.match(index, currentLanguage);
  for (const copy of [localized ? "Ingeniero de software" : "Software Engineer", "B2", "Sep 2026", "2026-10-02", "Noxun SRL", "Software Blockchain SRL", "Obermaier", "Stellar Ambassador", "application/ld+json"]) {
    assert.ok(home.includes(copy), copy);
  }
  assert.equal(home.match(/<p class="date">Sep 2026/g)?.length, 2);
  assert.doesNotMatch(home + index, /class="status"|Launch-ready|Próximo lanzamiento|Conceptual (AI )?flow|Flujo conceptual/i);
  assert.equal((home.match(/class="work-card /g) || []).length, 4);
  assert.match(home, /id="expertise"/);
  assert.ok(home.includes('alt="YUPPI"'));
  assert.doesNotMatch(home.match(/<main[^>]*>([\s\S]+?)<\/main>/)?.[1] || "", /<details/);
  assert.ok(home.includes(localized ? "Ingeniería de IA y automatización" : "AI Engineering &amp; Automation"));
  assert.ok(home.includes("Supabase"));
  assert.match(home, /id="experience"[\s\S]*?Figma[\s\S]*?<\/section>/);
  const about = home.match(/<section\b[^>]*id="about"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  const expertise = home.match(/<section\b[^>]*id="skills"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(about && expertise, "About and technical expertise are separate sections");
  assert.doesNotMatch(about, /id="skills"/);
  assert.ok(expertise.includes(localized ? "Competencias técnicas" : "Technical Expertise"));
  assert.equal((expertise.match(/<dt>/g) || []).length, 8);
  assert.match(expertise, /Figma, UX\/UI/);
  assert.doesNotMatch(home, /href="[^"]+\.pdf"/i);
  await Promise.all(slugs.map(async (slug) => {
    const path = `/projects/${slug}`;
    assert.ok(index.includes(`href="${root}${path}"`), path);
    const html = await load(root + path);
    assert.ok(html.includes(`href="/${other}${path}"`), `switch ${path}`);
    assert.ok(html.includes(`hrefLang="${other}"`) || html.includes(`hreflang="${other}"`));
    assert.match(html, /rel="canonical"/);
    assert.match(html, currentLanguage);
    assert.match(html, /<summary>/);
    assert.doesNotMatch(html, /class="status"|Launch-ready|Próximo lanzamiento/i);
    if (slug === "blockchain-electoral-platform") {
      assert.ok(html.includes(localized ? "prototipo completo de Tu Voto Decide en Figma" : "complete Figma prototype for Tu Voto Decide"));
      assert.match(html, /UX\/UI/);
    }
    if (slug === "yuppi") {
      assert.match(html, /TypeScript/);
      assert.ok(html.includes('alt="YUPPI"'));
    }
    if (slug === "ecommerce-platform" && localized) assert.match(html, /<h1>Comercio electrónico multiplataforma<\/h1>/);
    if (slug === "tilcai") {
      assert.match(html, /mainnet/i);
      assert.doesNotMatch(html, /id="evidence"|href="#evidence"|<a\b[^>]*href="https?:\/\//i);
      assert.match(html, localized ? /entre cadenas/i : /cross-chain/i);
    }
  }));
}

const sitemap = await load("/sitemap.xml");
assert.equal((sitemap.match(/<loc>/g) || []).length, 16);
assert.ok((await load("/robots.txt")).includes("/sitemap.xml"));
assert.equal((await fetch(new URL("/en/projects/does-not-exist", base))).status, 404);
for (const asset of ["/jm.svg", "/share.png", "/share-es.png", "/projects/yuppi/logo-original.png", "/projects/tu-voto-decide/logo.png", "/projects/wira/logo.png", "/projects/tilcai/logo.webp", "/projects/tu-voto-decide/screen-app-home.png", "/projects/wira/screen-wallet-home-public.jpg"]) {
  const response = await fetch(new URL(asset, base));
  assert.equal(response.status, 200, asset);
  assert.match(response.headers.get("content-type"), /^image\//, asset);
  await response.arrayBuffer();
}
for (const path of ["/projects/tu-voto-decide/screen-dashboard.png", "/projects/tu-voto-decide/screen-table-search.png", "/projects/wira/screen-wallet-home.jpg"]) {
  assert.equal((await fetch(new URL(path, base))).status, 404, path);
  const optimizer = new URL("/_next/image", base);
  optimizer.search = new URLSearchParams({ url: path, w: "384", q: "75" }).toString();
  assert.equal((await fetch(optimizer, { headers: { accept: "image/webp" } })).status, 400, path);
}
console.log(`Verified 16 localized pages, 7 redirects, sitemap, 404, image routes, visible profile content and project copy.`);
