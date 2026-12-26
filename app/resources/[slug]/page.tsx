import type { Metadata } from "next";
import Link from "next/link";
import { AdapterSelectionGuide, adapterGuideSlug, adapterClip } from "../../components/AdapterSelectionGuide";
import { HoseSizeGuide } from "../../components/HoseSizeGuide";
import { ConnectionTypeGuide } from "../../components/ConnectionTypeGuide";
import { CustomAdapterReview } from "../../components/CustomAdapterReview";
import { QuickConnectComparison } from "../../components/QuickConnectComparison";
import { notFound } from "next/navigation";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProductWhatsAppLink, WhatsAppFloat } from "../../components/WhatsAppFloat";
import { blogPosts } from "../../data/blogs";
import { products } from "../../data/products";
import { company } from "../../data/company";

type Props = { params: Promise<{ slug: string }> };
const siteUrl = company.url;
const sizeGuideSlug = "garden-hose-size-vs-thread-size";
const quickGuideSlug = "garden-hose-quick-connectors-flow-water-stop";
type SelectionGuide = {
  Content: typeof HoseSizeGuide;
  image: string;
  shortcuts: [string, string][];
  review: { heading: string; note: string; reference: string; label: string };
};
const selectionGuides: Partial<Record<string, SelectionGuide>> = {
  "brass-hose-barb-vs-threaded-adapter-vs-quick-connect": {
    Content: ConnectionTypeGuide,
    image: "/images/products/lh-3604z-brass-quick-connector.png",
    shortcuts: [["#connection-types", "Compare three connections"], ["#assembly-example", "See a quote example"]],
    review: {
      heading: "Which fitting will join your parts?",
      note: "Send a photo of the hose end and each tool inlet. Include measured hose dimensions, any thread markings and whether you want water to stop when a tool is removed.",
      reference: "Brass hose fitting selection — hose barb, threaded adapter or quick connect",
      label: "Send photos for selection",
    },
  },
  "custom-brass-adapter-sample-review": {
    Content: CustomAdapterReview,
    image: "/images/products/custom-brass-1in-ght-1in-npt-washer-end.jpg",
    shortcuts: [["#sample-photos", "Check the photos"], ["#approval-checks", "Review the sample"], ["#review-sheet", "Make a review sheet"]],
    review: {
      heading: "Ready to discuss your sample?",
      note: "Paste your review draft into the message and attach your marked drawing or photos. The worksheet does not transfer automatically.",
      reference: "Custom brass adapter — review my drawing and mating parts",
      label: "Open the enquiry form",
    },
  },
  [sizeGuideSlug]: {
    Content: HoseSizeGuide,
    image: "/images/products/lh-3604z-on-hose.png",
    shortcuts: [["#measure-hose", "See how to measure"], ["#hose-repair-end", "Replace a hose end"], ["#choose-fitting", "Choose a fitting"]],
    review: {
      heading: "Not sure which dimension you have?",
      note: "Send a hose marking, both end views and any measured ID or OD. Tell us which part you need to replace and the order quantity.",
      reference: "Brass hose fitting — review hose ID, OD and mating connection",
      label: "Send hose and fitting photos",
    },
  },
  [adapterGuideSlug]: {
    Content: AdapterSelectionGuide,
    image: adapterClip.poster,
    shortcuts: [["#choose-ends", "Find my adapter"], ["#thread-chart", "Thread chart"], ["#measure-thread", "Measure a thread"], ["#custom-adapter-video", "Watch the sample"]],
    review: {
      heading: "Have a drawing or mating sample?",
      note: "Include both ends, the seal location, target market and estimated quantity. We will review the fit before quoting.",
      reference: "Custom GHT to NPT brass adapter drawing review",
      label: "Send a drawing for review",
    },
  },
  [quickGuideSlug]: {
    Content: QuickConnectComparison,
    image: "/images/products/lh-3604z-on-hose.png",
    shortcuts: [["#quick-connect-comparison", "Compare three fittings"], ["#water-stop-operation", "How a water stop works"], ["#tap-installation", "Watch tap installation (0:25)"]],
    review: {
      heading: "Will your nozzle open the water stop?",
      note: "Send a profile photo or drawing of the nozzle plug, its insertion length and your hose dimensions. Include the flow and shut-off checks you need.",
      reference: "LH-3604 vs LH-3604Z — compare plug fit and water-stop requirements",
      label: "Request a connector review",
    },
  },
};
const relatedProductSlugs: Record<string, string[]> = {
  [quickGuideSlug]: ["brass-quick-connector-3603", "brass-quick-connector-3604", "brass-water-stop-connector-3604z"],
  "why-garden-hose-connectors-leak": ["brass-connector-set-3601", "brass-water-stop-connector-3604z", "brass-double-male-connector-3641"],
  "how-to-specify-a-durable-hose-nozzle-range": ["brass-two-way-splitter-3672a", "brass-hose-shut-off-valve-3001"],
  "choosing-a-garden-hose-splitter": ["brass-two-way-splitter-3672a", "brass-4-way-hose-splitter-3201", "brass-4-way-hose-splitter-3211"],
  "garden-hose-splitter-leaking-diagnostic-guide": ["brass-two-way-splitter-3672a", "brass-4-way-hose-splitter-3201", "brass-4-way-hose-splitter-3211"],
};

export async function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  const socialImage = selectionGuides[slug]?.image ?? (relatedProductSlugs[post.slug] || [])
    .map((productSlug) => products.find((item) => item.slug === productSlug))
    .find(Boolean)?.image;
  return {
    title: post.seoTitle || post.title,
    description: post.description,
    alternates: { canonical: `/resources/${post.slug}` },
    robots: post.slug === "how-to-specify-a-durable-hose-nozzle-range" ? { index: false, follow: true } : undefined,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `/resources/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      images: socialImage ? [{ url: socialImage, alt: post.title }] : undefined,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: socialImage ? [socialImage] : undefined },
  };
}

export default async function ResourceArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const guide = selectionGuides[slug];
  const related = (relatedProductSlugs[post.slug] || []).map((productSlug) => products.find((item) => item.slug === productSlug)).filter((item): item is (typeof products)[number] => Boolean(item));
  const decisionGroups = (post.decisionGroups || []).map((group) => ({
    ...group,
    products: group.productSlugs.map((productSlug) => products.find((item) => item.slug === productSlug)).filter((item): item is (typeof products)[number] => Boolean(item)),
  }));
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: `${siteUrl}/resources/${post.slug}`,
    author: { "@type": "Organization", "@id": company.organizationId, name: company.name, url: company.aboutUrl },
    publisher: { "@type": "Organization", "@id": company.organizationId, name: company.name, url: company.url, logo: { "@type": "ImageObject", url: company.logo } },
    image: guide ? siteUrl + guide.image : related[0] ? new URL(related[0].image, siteUrl).toString() : undefined,
    video: slug === adapterGuideSlug ? {
      "@type": "VideoObject",
      name: adapterClip.title,
      description: adapterClip.description,
      thumbnailUrl: siteUrl + adapterClip.poster,
      contentUrl: siteUrl + adapterClip.src,
      uploadDate: "2026-12-13",
      duration: "PT7.73S",
    } : undefined,
  };

  return <>
    <Header />
    <main className={guide ? "adapter-guide" : undefined}>
      <section className="article-hero">
        <div className="container">
          <Link className="guide-index" href="/resources" prefetch={false}>← Buyer Guides</Link>
          <span className="eyebrow eyebrow-light">{post.topic}</span>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          {guide && <nav aria-label="In this guide">
            {guide.shortcuts.map(([href, label], index) => (
              <a key={href} className={index === 0 ? "button button-gold" : undefined} href={href}>{label} ↓</a>
            ))}
          </nav>}
        </div>
      </section>
      <article className="article-content container">
        <p className="article-byline">Published <time dateTime={post.publishedAt}>{post.publishedAt}</time>
          {post.updatedAt && <> · Updated <time dateTime={post.updatedAt}>{post.updatedAt}</time></>}
          {" · "}Buyer Resources by <Link href="/about" prefetch={false}>{company.name}</Link></p>
        {guide && <guide.Content />}
        {post.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}
        {decisionGroups.length > 0 && <section><span className="eyebrow">Compatibility review</span><h2>Match the leak location to the connection job.</h2><p>Use the catalogue models below as a shortlist, then confirm the actual mating parts before approving a sample or production order.</p><div className="solution-benefits">{decisionGroups.map((group) => <article key={group.problem}><h3>{group.problem}</h3><p>{group.check}</p><p><strong>Catalogue models:</strong> {group.products.map((product, index) => <span key={product.slug}>{index > 0 ? ", " : ""}<a href={`/products/${product.slug}`}>{product.code}</a></span>)}</p><p><strong>Confirm before sampling:</strong> {group.confirm.join("; ")}.</p></article>)}</div></section>}
        {post.commercialLink && <section><span className="eyebrow">Commercial next step</span><h2>{post.commercialLink.label}</h2><p>{post.commercialLink.description}</p><a className="button button-secondary" href={post.commercialLink.href}>Open sourcing page →</a></section>}
        {post.sources && post.sources.length > 0 && <section className="article-sources">
          <h2>Sources and technical references</h2>
          {post.sources.some(({ href }) => href.includes("reddit.com/")) && <p>Community discussions illustrate buyer questions. They do not verify thread sizes or product performance.</p>}
          <ol>{post.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer noopener">{source.label}</a><p>{source.note}</p></li>)}</ol>
        </section>}
        {related.length > 0 && <section className="article-products"><span className="eyebrow">Related LH products</span><h2>Products referenced in this guide.</h2><div>{related.map((product) => <a href={`/products/${product.slug}`} key={product.slug}><span>{product.code}</span><strong>{product.name}</strong><em>View product details →</em></a>)}</div></section>}
        {guide ? <aside>
          <strong>{guide.review.heading}</strong>
          <p>{guide.review.note}</p>
          <div className="guide-actions">
            <a className="button" rel="nofollow" href={`/contact?product=${encodeURIComponent(guide.review.reference)}#quote-form`}>{guide.review.label}</a>
            <ProductWhatsAppLink reference={guide.review.reference} placement={`guide_${slug}`} />
          </div>
        </aside> : <aside><strong>Planning a hose fitting or watering range?</strong><p>Send your target market, product references and expected quantity for an OEM recommendation.</p><Link className="button" href="/contact" prefetch={false}>Request a quote</Link></aside>}
      </article>
    </main>
    <Footer />{!guide && <WhatsAppFloat />}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
  </>;
}
