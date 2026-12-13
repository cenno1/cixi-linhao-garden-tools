import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const origin = "https://linhaogarden.com";
const path = "/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide";
const html = readFileSync(new URL("../.next/server/app" + path + ".html", import.meta.url), "utf8")
  .split("<script>self.__next_f")[0];
const photo = "/images/products/custom-brass-1in-ght-1in-npt-body.jpg";
const clip = "/videos/custom-brass-1in-ght-1in-npt.mp4";
const asset = (src) => readFileSync(new URL("../public" + src, import.meta.url));

test("the GHT to NPT guide has one canonical, one headline and the real sample photo", () => {
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.deepEqual([...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [origin + path]);
  assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/);
  const article = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map(m => JSON.parse(m[1])).find(s => s["@type"] === "Article");
  assert.equal(article?.mainEntityOfPage, origin + path);
  assert.ok([article.image].flat().includes(origin + photo));
  assert.ok(html.includes('property="og:image" content="' + origin + photo + '"'));
  assert.ok(asset(photo).length > 0);
});

test("all eight adapter enquiries reverse the existing hose and pipe genders independently", () => {
  const matrix = html.match(/<table\b[^>]*\bid="adapter-matrix"[^>]*>(.*?)<\/table>/s)?.[1];
  assert.ok(matrix, "Missing adapter matrix");
  const body = matrix.match(/<tbody\b[^>]*>(.*?)<\/tbody>/s)?.[1];
  assert.ok(body, "Missing adapter matrix body");
  const rows = [...body.matchAll(/<tr\b([^>]*)>(.*?)<\/tr>/gs)];
  assert.equal(rows.length, 4);
  const opposite = { female: "male", male: "female" };
  for (const hose of Object.keys(opposite)) {
    for (const pipe of Object.keys(opposite)) {
      const row = rows.find(([, attrs]) =>
        attrs.includes('data-hose="' + hose + '"') && attrs.includes('data-pipe="' + pipe + '"'));
      assert.ok(row, "Missing existing pair: " + hose + " GHT / " + pipe + " NPT");
      const quotes = [...row[2].matchAll(/href="(\/contact\?[^"]+)"/g)].map(m => new URL(m[1], origin));
      assert.equal(quotes.length, 2);
      for (const [index, size] of ["3/4", "1"].entries()) {
        assert.equal(quotes[index].hash, "#quote-form");
        assert.equal(quotes[index].searchParams.get("product"),
          "Custom brass adapter: 3/4-inch GHT " + opposite[hose] + " x " + size + "-inch NPT " + opposite[pipe] + " — drawing review");
      }
    }
  }
  assert.doesNotMatch(matrix, /1-inch GHT|LH-3619|custom-1-inch-ght-npt-sample/);
  assert.ok(html.includes('href="/products/categories/brass-hose-adapters#custom-1-inch-ght-npt-sample"'));
});

test("the separate custom sample uses an on-demand MP4 with browser controls", () => {
  const video = html.match(/<video\b([^>]*)>(.*?)<\/video>/s);
  assert.ok(video, "Missing sample video");
  assert.match(video[1], /\scontrols(?:=|\s|$)/);
  assert.match(video[1], /\spreload="none"/);
  assert.doesNotMatch(video[1], /\sautoplay\b/i);
  assert.ok(video[0].includes('src="' + clip + '"'));
  assert.equal(asset(clip).toString("ascii", 4, 8), "ftyp");
});
