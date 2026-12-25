import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const path = "/products/brass-water-stop-connector-3604z";
const canonical = "https://linhaogarden.com" + path;
const built = (file) => readFileSync(new URL("../.next/server/app" + file, import.meta.url), "utf8");
const page = built(path + ".html").split("<script>self.__next_f")[0];
const overview = page.match(/<main\b[^>]*>(.*?)<\/main>/s)[1].split("product-engineering")[0];

test("LH-3604Z has a single canonical, verified photos, matching size and a quote for this model", () => {
  assert.deepEqual([...page.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [canonical]);
  assert.match(page, /name="robots" content="index, follow"/);
  assert.equal((overview.match(/<h1\b/g) || []).length, 1);
  assert.match(overview, /1\/2-inch nominal brass connector/);
  assert.match(page, /No thread standard is specified for LH-3604Z/);
  assert.ok(built("/sitemap.xml.body").split("</url>").some(entry =>
    entry.includes("<loc>" + canonical + "</loc>") && entry.includes("<lastmod>2026-12-15</lastmod>")));
  const names = ["lh-3604z-brass-quick-connector", "quick-connect-open-vs-water-stop", "lh-3604z-on-hose"];
  const pictures = overview.match(/<img\b[^>]*>/g);
  for (const name of names) {
    const src = "/images/products/" + name + ".png";
    assert.ok(pictures.some(img => img.includes('src="' + src + '"') && /alt="[^"]+"/.test(img)), src);
    assert.ok(existsSync(new URL("../public" + src, import.meta.url)), src);
  }
  const href = overview.match(/href="(\/contact\?product=[^"]+#quote-form)"/)[1];
  const reference = new URL(href, canonical).searchParams.get("product");
  assert.match(reference, /^LH-3604Z .*Water Stop \(1\/2" nominal\)$/);
  const chats = [...page.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)];
  assert.equal(chats.length, 1);
  assert.ok(new URL(chats[0][1]).searchParams.get("text").includes(reference));
  assert.doesNotMatch(page, /class="whatsapp-float"/);
});

test("tap-end footage has controls, an English description and no shut-off test claim", () => {
  const video = overview.match(/<video\b[^>]*>/)[0];
  for (const attr of ["controls", "muted", "playsinline", 'preload="none"']) {
    assert.ok(video.toLowerCase().includes(attr), attr);
  }
  assert.doesNotMatch(video, /autoplay/i);
  for (const field of ["poster", "src"]) {
    const src = video.match(new RegExp(field + '="([^"]+)"'))[1];
    assert.ok(existsSync(new URL("../public" + src, import.meta.url)), src);
  }
  assert.match(overview, /id="installation-description"/);
  assert.match(overview, /href="#hose-installation"/);
  assert.match(overview, /<figure id="hose-installation"[^>]*><video/);
  assert.match(overview, /not a shut-off test of LH-3604Z/);
  assert.match(overview, /href="\/resources\/garden-hose-quick-connectors-flow-water-stop"/);
  const regular = built("/products/brass-quick-connector-3604.html");
  assert.match(regular, /class="whatsapp-float"/);
  assert.doesNotMatch(regular, /id="hose-installation"|lh-3604z-on-hose\.png/);
});
