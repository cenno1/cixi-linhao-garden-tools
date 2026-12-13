import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const origin = "https://linhaogarden.com";
const sourcing = "/solutions/brass-hose-connectors-manufacturer";
const couplings = "/products/categories/brass-hose-couplings";
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const built = (path) => read("../.next/server/app" + path);
const catalogue = JSON.parse(read("../app/data/catalog-2026.json"));
const html = (path) => built(path + ".html").split('<script>self.__next_f')[0];
const main = (page) => page.match(/<main\b[^>]*>(.*?)<\/main>/s)[1];
const plain = (markup) => markup.replace(/<[^>]+>/g, "").replaceAll("&quot;", '"')
  .replaceAll("&#x27;", "'").replaceAll("&amp;", "&").trim();

for (const path of [sourcing, couplings]) {
  test(`${path} has one indexable canonical, a quote path and visible FAQ matching JSON-LD`, () => {
    const page = html(path);
    const content = main(page);
    assert.equal((content.match(/<h1\b/g) || []).length, 1);
    assert.deepEqual([...page.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [origin + path]);
    assert.doesNotMatch(page, /name="robots" content="[^"]*noindex/);
    assert.match(content, /href="\/contact\?product=[^"#]+#quote-form"/);
    const faq = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map(m => JSON.parse(m[1])).find(schema => schema["@type"] === "FAQPage");
    const visible = [...content.matchAll(/<details\b[^>]*><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/gs)]
      .map(m => [plain(m[1]), plain(m[2])]);
    assert.ok(visible.length > 0);
    assert.deepEqual(faq?.mainEntity.map(q => [q.name, q.acceptedAnswer.text]), visible);
  });
}

test("the manufacturer page routes buyers to coupling selection, quick connectors and the real adapter sample", () => {
  const content = main(html(sourcing));
  assert.match(plain(content.match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1]), /manufacturer/i);
  for (const href of [couplings, "/products/categories/brass-quick-connectors",
    "/products/categories/brass-hose-adapters#custom-1-inch-ght-npt-sample"]) {
    assert.ok(content.includes(`href="${href}"`), href);
    const [path, anchor] = href.split("#");
    if (anchor) assert.ok(main(html(path)).includes(`id="${anchor}"`), href);
  }
});

test("coupling tables keep brass and aluminum models separate with original catalogue sizes", () => {
  const content = main(html(couplings));
  const tables = [...content.matchAll(/<table\b[^>]*>.*?<\/table>/gs)].map(m => m[0]);
  for (const [material, codes] of [
    ["Brass", ["LH-3652A", "LH-3681", "LH-3682"]],
    ["Aluminum", ["LH-3550", "LH-3551", "LH-3552", "LH-3673", "LH-3674"]],
  ]) {
    const table = tables.find(t => codes.every(code => t.includes(code)));
    assert.ok(table, `Missing ${material} comparison table`);
    const rows = [...table.matchAll(/<tr\b[^>]*>(.*?)<\/tr>/gs)].map(m => m[1]);
    for (const code of codes) {
      const model = catalogue.find(item => item.code === code);
      const row = rows.find(r => plain(r).includes(code));
      assert.equal(model.material, material);
      assert.ok(row && plain(row).includes(model.size), `${code}: expected ${model.size}`);
      const links = [...row.matchAll(/href="(\/products\/[^"]+)"/g)].map(m => m[1]);
      assert.ok(links.some(path => main(html(path)).split("</section>")[0].includes(code)), `${code}: check product link`);
      const quote = row.match(/href="(\/contact\?product=[^"]+#quote-form)"/)?.[1];
      assert.ok(quote, `${code}: quote link missing`);
      assert.equal(new URL(quote, origin).searchParams.get("product"), `${code} — ${material} ${model.detail} ${model.size}`);
    }
    for (const code of new Set(table.match(/\bLH-\d+[A-Z]*\b/g))) {
      assert.equal(catalogue.find(item => item.code === code)?.material, material, code);
    }
  }
  assert.ok(content.includes('href="/products/brass-double-male-connector-3641"'));
  assert.ok(content.includes('href="/products/brass-double-female-connector-3642"'));
  assert.doesNotMatch(content, /brass-double-male-connector-3642/);
});

test("December 13 sitemap changes cover two commercial pages, the adapter guide and the resources index", () => {
  const revised = [...built("/sitemap.xml.body").matchAll(/<url>(.*?)<\/url>/gs)]
    .filter(m => m[1].includes("<lastmod>2026-12-13</lastmod>"))
    .map(m => m[1].match(/<loc>(.*?)<\/loc>/)[1]);
  assert.deepEqual(revised.sort(), [
    origin + couplings, origin + sourcing, origin + "/resources",
    origin + "/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide",
  ].sort());
});
