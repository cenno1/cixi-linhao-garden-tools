import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const origin = "https://linhaogarden.com";
const url = (path) => new URL("../.next/server/app/" + path, import.meta.url);
const read = (path) => readFileSync(url(path), "utf8");
const page = (path) => read(path + ".html").split("<script>self.__next_f")[0];
const main = (html) => html.match(/<main\b[^>]*>(.*?)<\/main>/s)[1];
const schemas = (html) => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
const size = "resources/garden-hose-size-vs-thread-size";
const adapter = "resources/ght-to-npt-brass-adapter-3-4-1-inch-guide";
const quick = "resources/garden-hose-quick-connectors-flow-water-stop";
const guides = [size, adapter, quick];

test("mobile, desktop, footer and homepage expose the same guide collection as the sitemap", () => {
  const home = page("index");
  const hub = page("resources");
  for (const label of ["Primary navigation", "Mobile navigation"]) {
    const nav = home.split('aria-label="' + label + '"')[1].split("</nav>")[0];
    assert.match(nav, /href="\/resources">Buyer Guides/);
  }
  assert.match(home.split("<footer")[1], /href="\/resources">Buyer Guides/);
  for (const slug of guides) assert.ok(main(home).includes('href="/' + slug + '"'), slug);
  const entries = schemas(hub).find(s => s["@type"] === "CollectionPage").mainEntity.itemListElement;
  const visible = [...main(hub).matchAll(/href="(\/resources\/[^"]+)"/g)].map(m => origin + m[1]);
  const sitemap = read("sitemap.xml.body");
  const submitted = [...sitemap.matchAll(/<loc>([^<]+\/resources\/[^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(entries.map(e => e.url), visible);
  assert.equal(visible.length, new Set(visible).size);
  assert.deepEqual(visible.sort(), submitted.sort());
  const revised = sitemap.split("</url>").filter(e => e.includes("<lastmod>2026-12-25</lastmod>"))
    .map(e => e.match(/<loc>([^<]+)<\/loc>/)[1]);
  assert.deepEqual(revised.sort(), [origin, origin + "/resources", ...guides.map(g => origin + "/" + g)].sort());
});

test("all three guide shortcuts resolve; contact and WhatsApp carry the same buyer question", () => {
  const directory = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");
  for (const slug of guides) {
    const html = page(slug);
    const body = main(html);
    assert.equal((body.match(/<h1\b/g) || []).length, 1);
    assert.ok(directory.includes(origin + "/" + slug));
    assert.ok(html.includes('rel="canonical" href="' + origin + "/" + slug + '"'));
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/);
    const article = schemas(html).find(s => s["@type"] === "Article");
    assert.equal(article.dateModified, "2026-12-25");
    assert.equal(article.mainEntityOfPage, origin + "/" + slug);
    assert.ok(body.includes('>' + article.dateModified + '</time>'));
    assert.ok(body.includes(new URL(article.image).pathname.split("/").pop()));
    const targets = [...body.matchAll(/href="#([^"]+)"/g)];
    assert.ok(targets.length >= 2);
    for (const [, target] of targets) assert.ok(body.includes('id="' + target + '"'), target);
    const aside = body.match(/<aside>(.*?)<\/aside>/s)[1];
    const ref = new URL(aside.match(/href="(\/contact\?product=[^"]+#quote-form)"/)[1], origin).searchParams.get("product");
    assert.ok(ref.length > 0 && ref.length <= 160);
    const chat = new URL(aside.match(/href="(https:\/\/wa.me\/[^"]+)"/)[1]);
    assert.ok(chat.searchParams.get("text").includes(ref));
    assert.doesNotMatch(html, /class="whatsapp-float"/);
  }
});

test("buyers can distinguish hose ID, thread pitch and water-stop function without scripts", () => {
  const sizing = main(page(size));
  assert.match(sizing, /Hose cross-section/);
  assert.match(sizing, /5\/8″<\/th><td>15.88<\/td><td>3\/4″ GHT/);
  for (const slug of [adapter, quick]) {
    assert.ok(sizing.includes('href="/' + slug));
    assert.ok(main(page(slug)).includes('href="/' + size + '"'));
  }
  const chart = main(page(adapter)).split("</table>")[0];
  for (const [thread, tpi] of [["3/4″ GHT", "11.5"], ["3/4″ NPT", "14"], ["1″ NPT", "11.5"], ["3/4″ BSPP", "14"], ["3/4″ BSPT", "14"]]) {
    assert.ok(chart.includes(thread + "</th><td>" + tpi + "</td>"), thread);
  }
  assert.doesNotMatch(chart, /1″ GHT<\/th>/);
  const flow = main(page(quick));
  for (const code of ["LH-3604", "LH-3604Z", "LH-3001"]) assert.ok(flow.includes(">" + code + "</a>"));
  assert.match(flow, /<video[^>]+preload="none"/);
  assert.match(flow, /not a shut-off test of LH-3604Z/);
  assert.doesNotMatch(flow, /<video[^>]+autoplay/i);
});

test("guide-linked model previews match the product, and structured answers are visible", () => {
  for (const slug of ["brass-water-stop-connector-3604z", "brass-two-way-splitter-3672a", "brass-quick-connector-3604"]) {
    const html = page("products/" + slug);
    const image = html.match(/property="og:image" content="([^"]+)"/)[1];
    assert.notEqual(image, origin + "/og.png");
    assert.ok(html.includes('name="twitter:image" content="' + image + '"'));
    const faq = schemas(html).find(s => s["@type"] === "FAQPage");
    if (slug === "brass-quick-connector-3604") {
      assert.equal(faq, undefined);
    } else {
      assert.ok(faq.mainEntity.length > 0);
      for (const question of faq.mainEntity) {
        assert.ok(main(html).includes("<summary>" + question.name + "</summary>"));
        assert.ok(main(html).includes("<p>" + question.acceptedAnswer.text + "</p>"));
      }
    }
  }
});
