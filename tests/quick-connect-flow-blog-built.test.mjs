import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL("../.next/server/app/" + path, import.meta.url), "utf8");
const slug = "garden-hose-quick-connectors-flow-water-stop";
const path = "/resources/" + slug;
const html = read("resources/" + slug + ".html");
const category = "/products/categories/brass-quick-connectors";

test("quick-connect flow guide is indexable with accurate article identity", () => {
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  assert.ok(html.includes('rel="canonical" href="https://linhaogarden.com' + path + '"'));
  assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
  const article = schemas.find(s => s["@type"] === "Article");
  assert.equal(article.datePublished, "2026-12-09");
  assert.equal(article.dateModified, "2026-12-25");
  assert.equal(article.mainEntityOfPage, "https://linhaogarden.com" + path);
  assert.equal(article.author.name, "Cixi Linhao Metal Product Co., Ltd.");
  assert.ok(article.image.startsWith("https://linhaogarden.com/"));
});

test("guide links to approved catalogue models, category and inquiry", () => {
  for (const entry of ["resources.html", "products/categories/brass-quick-connectors.html"]) {
    assert.ok(read(entry).includes('href="' + path + '"'));
  }
  for (const href of [category, "/products/brass-quick-connector-3603", "/products/brass-quick-connector-3604", "/products/brass-water-stop-connector-3604z", "/contact"]) {
    assert.ok(html.includes('href="' + href + '"'));
  }
  assert.match(html, /catalogue does not establish the actual thread standard, clear bore, flow rate, pressure rating or cross-brand compatibility/);
  assert.match(html, /not a report of tests already performed by LINHAO/);
  assert.match(html, /does not qualify a component for the high-pressure outlet/);
  assert.match(html, /Do not force a mismatched pair or break out the valve/);
  assert.match(html, /not controlled tests, a popularity ranking or verified demand measurements/);
});

test("source links and sitemap describe this change without refreshing unrelated pages", () => {
  for (const source of ["1lvzimc", "1lk768k", "1fc87ex", "www.eleyhosereels.com", "www.dramm.com", "www.gardena.com"]) {
    assert.ok(html.includes(source));
  }
  const sitemap = read("sitemap.xml.body");
  for (const changed of [path, category, "/resources"]) {
    const entry = sitemap.split("</url>").find(x => x.includes("https://linhaogarden.com" + changed + "</loc>"));
    const revision = changed === category ? "2026-12-13" : "2026-12-25";
    assert.ok(entry?.includes(`<lastmod>${revision}</lastmod>`));
  }
  const unchanged = sitemap.split("</url>").find(x => x.includes("https://linhaogarden.com/products/materials/aluminum</loc>"));
  assert.ok(unchanged?.includes("<lastmod>2026-10-04</lastmod>"));
});
