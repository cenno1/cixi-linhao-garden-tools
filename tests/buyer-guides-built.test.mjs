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
const connection = "resources/brass-hose-barb-vs-threaded-adapter-vs-quick-connect";
const sample = "resources/custom-brass-adapter-sample-review";
const homeGuides = [size, adapter, quick];
const guides = [...homeGuides, connection, sample];
const modelChecks = [
  ["brass-female-nipple-adapter-3619", adapter, "measure-thread"],
  ["brass-female-connector-3681", size, "hose-repair-end"],
  ["brass-female-connector-3682", size, "hose-repair-end"],
  ["brass-water-stop-connector-3604z", quick, "water-stop-operation"],
];

test("mobile, desktop, footer and homepage expose the same guide collection as the sitemap", () => {
  const home = page("index");
  const hub = page("resources");
  for (const label of ["Primary navigation", "Mobile navigation"]) {
    const nav = home.split('aria-label="' + label + '"')[1].split("</nav>")[0];
    assert.match(nav, /href="\/resources">Buyer Guides/);
  }
  assert.match(home.split("<footer")[1], /href="\/resources">Buyer Guides/);
  for (const slug of homeGuides) assert.ok(main(home).includes('href="/' + slug + '"'), slug);
  const entries = schemas(hub).find(s => s["@type"] === "CollectionPage").mainEntity.itemListElement;
  const visible = [...main(hub).matchAll(/href="(\/resources\/[^"]+)"/g)].map(m => origin + m[1]);
  const sitemap = read("sitemap.xml.body");
  const submitted = [...sitemap.matchAll(/<loc>([^<]+\/resources\/[^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(entries.map(e => e.url), visible);
  assert.equal(visible.length, new Set(visible).size);
  assert.deepEqual(visible.sort(), submitted.sort());
  const revised = sitemap.split("</url>").filter(e => e.includes("<lastmod>2026-12-25</lastmod>"))
    .map(e => e.match(/<loc>([^<]+)<\/loc>/)[1]);
  assert.deepEqual(revised.sort(), [
    origin, origin + "/resources", ...guides.map(g => origin + "/" + g),
    origin + "/products/categories/brass-hose-adapters",
    ...modelChecks.map(([slug]) => origin + "/products/" + slug),
  ].sort());
});

test("product checklists link to the correct illustrated decision without assigning unverified threads", () => {
  for (const [slug, article, anchor] of modelChecks) {
    const product = page("products/" + slug);
    if (slug.startsWith("brass-female-")) assert.ok(main(product).includes("<h1>LH-" + slug.split("-").pop() + " Brass"));
    assert.ok(main(product).includes('href="/' + article + "#" + anchor + '"'), slug);
    assert.ok(main(page(article)).includes('id="' + anchor + '"'), anchor);
    assert.ok(product.includes('rel="canonical" href="' + origin + '/products/' + slug + '"'));
    assert.match(product, /name="robots" content="index, follow"/);
    assert.match(main(product), /Not specified in the catalogue; confirm both mating interfaces/);
  }
  const hose = main(page(size));
  assert.match(hose, /Neither catalog entry confirms a GHT thread/);
  assert.match(main(page(quick)), /not plug compatibility with LH-3604Z/);
});

test("a five-gap pitch estimate never selects a thread from pitch alone", () => {
  const body = main(page(adapter));
  const section = body.split('id="measure-thread"')[1].split("</section>")[0];
  assert.equal((section.match(/<svg\b/g) || []).length, 2);
  for (const tpi of [14, 11.5, 11]) {
    const span = (5 * 25.4 / tpi).toFixed(2);
    assert.ok(section.includes(tpi + " TPI</dt><dd>5 gaps ≈ " + span + " mm"));
  }
  assert.match(section, /not production drawings/);
  assert.match(body, /NPTF identifies a Dryseal pipe thread/);
  assert.match(body, /#custom-female-ght-male-npt/);
  assert.match(main(page(sample)), /export a dimensioned PDF/);
});

test("all guide shortcuts resolve; contact and WhatsApp carry the same buyer question", () => {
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

test("the connection guide links five brass models and distinguishes examples from tested assemblies", () => {
  const body = main(page(connection));
  for (const from of [size, sample]) assert.ok(main(page(from)).includes('href="/' + connection + '"'), from);
  for (const target of [size + "#measure-hose", adapter + "#thread-chart", quick, sample]) {
    assert.ok(body.includes('href="/' + target + '"'), target);
  }
  const models = new Map([...body.matchAll(/<a\b[^>]*href="\/products\/([^"]+)"[^>]*>(LH-[A-Z0-9]+)<\/a>/g)]
    .map(([, slug, code]) => [code, slug]));
  for (const [code, slug] of [
    ["LH-3652A", "brass-male-connector-3652a"],
    ["LH-3681", "brass-female-connector-3681"],
    ["LH-3682", "brass-female-connector-3682"],
    ["LH-3641", "brass-double-male-connector-3641"],
    ["LH-3604Z", "brass-water-stop-connector-3604z"],
  ]) assert.equal(models.get(code), slug, code);
  const comparison = body.match(/<table\b.*?<\/table>/s)[0];
  for (const filename of ["lh-3652a.jpg", "lh-3641.jpg", "lh-3604z-brass-quick-connector.png"]) {
    assert.ok(comparison.includes("/" + filename + '"'), filename);
  }
  assert.match(body, /not a tested combination/);
  assert.doesNotMatch(body, /<video\b/);
});

test("the custom adapter review shows three original photos, links the existing clip and renders a blank review sheet", () => {
  const html = page(sample);
  const body = main(html);
  for (const from of [adapter, connection]) assert.ok(main(page(from)).includes('href="/' + sample + '"'), from);
  assert.ok(main(page("products/categories/brass-hose-adapters")).includes('href="/' + sample + '#review-sheet"'));
  for (const view of ["body", "washer-end", "opposite-end"]) {
    const photo = "/images/products/custom-brass-1in-ght-1in-npt-" + view + ".jpg";
    assert.ok(body.includes('href="' + photo + '"'), photo);
    assert.ok(body.includes('src="' + photo + '"'), photo);
  }
  assert.ok(body.includes('href="/' + adapter + '#custom-adapter-video"'));
  assert.match(main(page(adapter)), /id="custom-adapter-video"/);
  assert.doesNotMatch(html, /<video\b|VideoObject/);
  const sheet = body.match(/<section\b[^>]*id="review-sheet"[^>]*>(.*?)<\/section>/s)[1];
  for (const field of ["End A", "End B", "Sealing details", "Acceptance criteria"]) {
    assert.ok(sheet.includes(field + ": To confirm"), field);
  }
  assert.match(sheet, /<button\b[^>]*type="button"[^>]*>Copy review draft<\/button>/);
  assert.doesNotMatch(sheet, /<form\b|type="submit"/);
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
