import type { Metadata } from "next";
import Link from "next/link";
import { AdapterSelectionGuide, adapterGuideSlug, adapterClip } from "../../components/AdapterSelectionGuide";
import { notFound } from "next/navigation";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { WhatsAppFloat } from "../../components/WhatsAppFloat";
import { blogPosts } from "../../data/blogs";
import { products } from "../../data/products";
import { company } from "../../data/company";

type Props = { params: Promise<{ slug: string }> };
const siteUrl = company.url;
const relatedProductSlugs: Record<string, string[]> = {
  "garden-hose-quick-connectors-flow-water-stop": ["brass-quick-connector-3603", "brass-quick-connector-3604", "brass-water-stop-connector-3604z"],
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
  const socialImage = slug === adapterGuideSlug ? adapterClip.poster : (relatedProductSlugs[post.slug] || [])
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
  const isAdapterGuide = slug === adapterGuideSlug;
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
    image: isAdapterGuide ? siteUrl + adapterClip.poster : related[0] ? new URL(related[0].image, siteUrl).toString() : undefined,
    video: isAdapterGuide ? {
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
    <main className={isAdapterGuide ? "adapter-guide" : undefined}>
      <section className="article-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">{post.topic}</span>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          {isAdapterGuide && <nav aria-label="Adapter selection shortcuts">
            <a className="button button-gold" href="#choose-ends">Find my adapter ↓</a>
            <a href="#custom-adapter-video">Watch the 1″ GHT × 1″ NPT sample ↓</a>
          </nav>}
        </div>
      </section>
      <article className="article-content container">
        <p className="article-byline">Published <time dateTime={post.publishedAt}>{post.publishedAt}</time>
          {isAdapterGuide && post.updatedAt && <> · Updated <time dateTime={post.updatedAt}>{post.updatedAt}</time></>}
          {" · "}Buyer Resources by <Link href="/about" prefetch={false}>{company.name}</Link></p>
        {isAdapterGuide && <AdapterSelectionGuide />}
        {post.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}
        {decisionGroups.length > 0 && <section><span className="eyebrow">Compatibility review</span><h2>Match the leak location to the connection job.</h2><p>Use the catalogue models below as a shortlist, then confirm the actual mating parts before approving a sample or production order.</p><div className="solution-benefits">{decisionGroups.map((group) => <article key={group.problem}><h3>{group.problem}</h3><p>{group.check}</p><p><strong>Catalogue models:</strong> {group.products.map((product, index) => <span key={product.slug}>{index > 0 ? ", " : ""}<a href={`/products/${product.slug}`}>{product.code}</a></span>)}</p><p><strong>Confirm before sampling:</strong> {group.confirm.join("; ")}.</p></article>)}</div></section>}
        {post.commercialLink && <section><span className="eyebrow">Commercial next step</span><h2>{post.commercialLink.label}</h2><p>{post.commercialLink.description}</p><a className="button button-secondary" href={post.commercialLink.href}>Open sourcing page →</a></section>}
        {post.sources && post.sources.length > 0 && <section className="article-sources"><span className="eyebrow">Research sources</span><h2>Discussion signals and technical references.</h2><p>Reddit links identify recurring user questions; engineering guidance comes from the standards, technical and university sources listed below.</p><ol>{post.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer noopener">{source.label}</a><p>{source.note}</p></li>)}</ol></section>}
        {related.length > 0 && <section className="article-products"><span className="eyebrow">Related LH products</span><h2>Products referenced in this guide.</h2><div>{related.map((product) => <a href={`/products/${product.slug}`} key={product.slug}><span>{product.code}</span><strong>{product.name}</strong><em>View product details →</em></a>)}</div></section>}
        {isAdapterGuide ? <aside>
          <strong>Have a drawing or mating sample?</strong>
          <p>Include both ends, the seal location, target market and estimated quantity. We will review the fit before quoting.</p>
          <a className="button" rel="nofollow" href="/contact?product=Custom%20GHT%20to%20NPT%20brass%20adapter%20drawing%20review#quote-form">Send a drawing for review</a>
        </aside> : <aside><strong>Planning a hose fitting or watering range?</strong><p>Send your target market, product references and expected quantity for an OEM recommendation.</p><Link className="button" href="/contact" prefetch={false}>Request a quote</Link></aside>}
      </article>
    </main>
    <Footer /><WhatsAppFloat />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
  </>;
}
