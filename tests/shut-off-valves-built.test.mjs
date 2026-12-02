import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const built = "../.next/server/app";
const route = "/products/categories/brass-shut-off-valves";
const html = read(built + route + ".html").split('<script>self.__next_f')[0];
const catalogue = JSON.parse(read("../app/data/catalog-2026.json"));
const selection = html.split("Choose the connection and control requirement before ordering.")[1].split("</section>")[0];

test("shut-off selection distinguishes nominal size, control function and unverified engineering claims", () => {
  const rows = catalogue.filter(p => p.material === "Brass" && ["Shut-Off Valves", "Pressure Regulators"].includes(p.family));
  assert.equal(rows.length, 19);
  assert.ok(rows.every(p => p.size === '3/4"' && !p.thread));
  assert.equal(rows.find(p => p.code === "LH-6601").detail, "With pressure gauge");
  assert.equal(rows.find(p => p.code === "LH-6601NP").detail, "Nickel-plated");
  for (const text of ["not interchangeable with shut-off valves", "catalogue does not specify their thread standard", "Do not assume GHT, NPT or BSP compatibility", "LH-6601", "LH-6601NP", "do not establish a pressure range", "not confirmed by the catalogue photographs"]) {
    assert.ok(selection.includes(text), text);
  }
  assert.doesNotMatch(selection, /\b\d+\s*(?:psi|bar)\b/i);
});

test("existing category retains its canonical, crawlable guides, quotation path and scoped sitemap date", () => {
  assert.ok(html.includes('rel="canonical" href="https://linhaogarden.com' + route + '"'));
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  for (const href of ["/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide", "/capabilities#project-process"]) {
    assert.ok(selection.includes('href="' + href + '"'));
    assert.ok(existsSync(new URL(built + href.split("#")[0] + ".html", import.meta.url)));
  }
  assert.ok(read(built + "/capabilities.html").includes('id="project-process"'));
  assert.ok(html.includes("#quote-form"));
  assert.doesNotMatch(html, /Shortlist a garden hose quick connector|Specify and inspect the splitter/);
  const sitemap = read(built + "/sitemap.xml.body");
  const entry = sitemap.split("</url>").find(part => part.includes("https://linhaogarden.com" + route + "</loc>"));
  assert.ok(entry.includes("<lastmod>2026-12-02</lastmod>"));
  assert.equal((sitemap.match(/<lastmod>2026-12-02<\/lastmod>/g) || []).length, 1);
});
