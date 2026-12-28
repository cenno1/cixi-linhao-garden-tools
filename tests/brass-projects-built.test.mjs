import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const origin = "https://linhaogarden.com";
const water = "/products/materials/lead-free-brass";
const built = file => readFileSync(new URL("../.next/server/app/" + file, import.meta.url), "utf8");
const html = path => built((path.slice(1) || "index") + ".html").split("<script>self.__next_f")[0];
const main = page => page.match(/<main\b[^>]*>(.*?)<\/main>/s)[1];
const getSchemas = page => [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  .flatMap(m => JSON.parse(m[1])["@graph"] ?? [JSON.parse(m[1])]);

test("one material page, linked from all buying routes without relabelling models", () => {
  const page = html(water);
  assert.equal(page.match(/<h1[ >]/g)?.length, 1);
  assert.match(page, /<h1>Custom Lead-Free Brass Water Fittings<\/h1>/);
  assert.ok(page.includes('rel="canonical" href="' + origin + water + '"'));
  assert.doesNotMatch(page, /noindex|hasCertification|NSF.certified|certified lead.free/i);
  const schema = getSchemas(page);
  assert.deepEqual(schema.map(s => s["@type"]), ["WebPage", "BreadcrumbList"]);
  assert.equal(schema[0].url, origin + water);
  assert.equal(schema[1].itemListElement.at(-1).item, origin + water);
  for (const path of ["/", "/products", "/capabilities"]) {
    assert.ok(main(html(path)).includes('href="' + water + '"'), path);
  }
  assert.ok(getSchemas(html("/products")).find(s => s["@type"] === "CollectionPage")
    .mainEntity.itemListElement.some(i => i.url === origin + water));
  const sitemap = built("sitemap.xml.body");
  const revised = sitemap.split("</url>").filter(x => x.includes("<lastmod>2026-12-28</lastmod>"))
    .map(x => x.match(/<loc>([^<]+)<\/loc>/)[1]);
  assert.deepEqual(revised.sort(), ["", "/products", water, "/capabilities", "/contact"].map(p => origin + p).sort());
  assert.equal(sitemap.split("<loc>" + origin + water + "</loc>").length, 2);
  assert.doesNotMatch(sitemap, /\?project=/);
  assert.ok(existsSync(new URL("../public/images/products/brass-barb-port-section.svg", import.meta.url)));
});

test("all 13 values are sample-only, with original precision, no model or grade attribution", () => {
  const body = main(html(water));
  const sample = body.split('id="sample-analysis"')[1].split("</section>")[0].replaceAll("<!-- -->", "");
  const entries = [...sample.matchAll(/<th scope="row"><span>([A-Za-z]+)<\/span>[^<]+<\/th><td>([\d.]+)%<\/td>/g)];
  assert.equal(entries.length, 13);
  assert.deepEqual(Object.fromEntries(entries.map(m => [m[1], m[2]])), {
    Cu: "63.5408", Pb: "0.0000", Sn: "0.0017", Ni: "0.0029", As: "0.0000", Cr: "0.0070",
    Cd: "0.0032", Zn: "36.3977", Fe: "0.0287", Mn: "0.0046", Sb: "0.0031", Bi: "0.0000", Zr: "0.0002",
  });
  assert.doesNotMatch(sample, /LH-|C\d{4,}/);
  assert.match(sample, /detection limit/);
  assert.match(sample, /not tied to a model/);
  assert.match(body, /not claims of certification/);
  assert.match(body, /illustrate shape only/);
  assert.match(body, /https:\/\/wa.me\/\d+\?text=[^"]+lead-free/);
});

test("water and general machining pathways use distinct quote presets", () => {
  for (const [path, expected] of [
    [water, ["filter-adapter", "lead-free", "plumbing-elbow", "pump-barb"]],
    ["/capabilities", ["machined-bushing", "threaded-insert", "valve-nut"]],
  ]) {
    const keys = [...main(html(path)).matchAll(/href="\/contact\?project=([\w-]+)#quote-form"/g)].map(m => m[1]);
    assert.deepEqual([...new Set(keys)].sort(), expected);
  }
  assert.ok(main(html("/products")).includes('href="/capabilities#custom-brass-parts"'));
  assert.ok(main(html("/capabilities")).includes('id="custom-brass-parts"'));
});
