import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const built = "../.next/server/app";
const categoryPath = "/products/categories/brass-hose-adapters";
const guidePath = "/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide";
const anchor = "custom-1-inch-ght-npt-sample";
const html = read(built + categoryPath + ".html").split('<script>self.__next_f')[0];
const guide = read(built + guidePath + ".html").split('<script>self.__next_f')[0];
const sample = html.split('id="' + anchor + '"')[1].split("</section>")[0];
const audit = JSON.parse(read("../docs/custom-adapter-sample-2026-12-09.json"));

test("custom sample preserves owner-confirmed interfaces without replacing catalogue facts", () => {
  assert.ok(sample.includes("1-inch GHT × 1-inch NPT brass adapter"));
  for (const phrase of ["internal threads at both ends", "black washer", "alloy grade is to be specified", "different from the 3/4-inch GHT", "not a catalogue stock-model listing", "approved thread drawing"]) assert.ok(sample.includes(phrase), phrase);
  assert.ok(sample.includes(encodeURIComponent("Custom brass sample: 1-inch GHT x 1-inch NPT — drawing review") + "#quote-form"));
  assert.doesNotMatch(sample, /LH-3619|NBR|EPDM|\b\d+\s*(?:psi|bar)\b|\"@type\":\"(?:Offer|Product)\"/);
  assert.match(html, /not a listed brass stock item/);
  assert.ok(guide.includes('href="' + categoryPath + "#" + anchor + '"'));
  assert.ok(guide.includes("standard-thread pitch figures in this guide are not a production specification for the custom 1-inch GHT end"));
  assert.ok(sample.includes('href="' + guidePath + '"'));
});

test("three original photos are unmodified, accessible and descriptive", () => {
  assert.equal(audit.images.length, 3);
  for (const photo of audit.images) {
    const bytes = readFileSync(new URL("../public" + photo.publicPath, import.meta.url));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), photo.sha256);
    assert.ok(sample.includes('href="' + photo.publicPath + '"'));
  }
  const images = [...sample.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  assert.equal(images.length, 3);
  for (const tag of images) {
    assert.match(tag, /alt="[^"]{30,}"/);
    assert.match(tag, /width="\d+"/);
    assert.match(tag, /height="\d+"/);
    assert.match(tag, /loading="lazy"/);
  }
});

test("only changed URLs gain the sample revision date; original publication and canonical remain", () => {
  const sitemap = read(built + "/sitemap.xml.body");
  for (const path of [categoryPath, guidePath]) {
    const entry = sitemap.split("</url>").find(x => x.includes("https://linhaogarden.com" + path + "</loc>"));
    const revision = path === guidePath ? "2026-12-13" : "2026-12-09";
    assert.ok(entry.includes(`<lastmod>${revision}</lastmod>`));
  }
  const unchangedHome = sitemap.split("</url>").find(x => x.includes("https://linhaogarden.com</loc>"));
  assert.ok(unchangedHome.includes("<lastmod>2026-10-20</lastmod>"));
  assert.ok(html.includes('rel="canonical" href="https://linhaogarden.com' + categoryPath + '"'));
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  assert.match(guide, /"datePublished":"2026-10-26"/);
  assert.match(guide, /"dateModified":"2026-12-13"/);
  assert.doesNotMatch(read(built + "/products/categories/brass-quick-connectors.html"), /id="custom-1-inch-ght-npt-sample"/);
});
