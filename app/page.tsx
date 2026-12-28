/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { GuideLinks } from "./components/GuideLinks";
import { InquiryForm } from "./components/InquiryForm";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { products } from "./data/products";
import { customManufacturingFaqs } from "./data/custom-manufacturing";
import { company, companyOrganization } from "./data/company";

const homeTitle = "Custom Brass Fittings & Machined Parts Manufacturer | LINHAO";
const homeDescription = "Source garden hose fittings, specify lead-free brass water fittings or send drawings for custom brass inserts, bushings and valve parts. Request an OEM quote.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    images: [{ url: "/images/custom-brass-fittings-cnc-hero.png", alt: "Custom brass garden hose fittings and CNC machining details" }],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/images/custom-brass-fittings-cnc-hero.png"],
  },
};

const highlights = [
  ["Flexible", "OEM / ODM programs"],
  ["Drawing-led", "Engineering quote review"],
  ["Export-ready", "Packaging & documentation"],
  ["Focused range", "Brass & aluminum fittings"],
];

const homepageProductCategories = [
  {
    name: "Lead-Free Brass Water Fittings",
    description: "Specify the alloy and documents for a custom water connection.",
    image: "/images/products/brass-barb-port-section.svg",
    imageAlt: "Illustration of a threaded port and hose barb in section",
    href: "/products/materials/lead-free-brass",
  },
  {
    name: "Machined Brass Parts",
    description: "Send an insert, bushing or valve nut drawing for review.",
    image: "/images/factory/automated-cnc-machining.png",
    imageAlt: "Automated loading at a machining station",
    href: "/capabilities#custom-brass-parts",
  },
  {
    name: "Quick Connectors",
    description: "Fast hose and accessory connection options.",
    image: "/images/products/brass-connectors.webp",
    href: "/products/categories/brass-quick-connectors",
  },
  {
    name: "Threaded Adapters",
    description: "Male, female and reducing thread combinations.",
    image: "/images/products/catalogue/lh-3617.jpg",
    href: "/products/categories/brass-hose-adapters",
  },
  {
    name: "Swivel Fittings",
    description: "Rotating fittings for movement and alignment.",
    image: "/images/products/hose-reel-brass-swivel-360-rotation.png",
    href: "/products/hose-reel-brass-swivel",
  },
  {
    name: "Hose Splitters & Valves",
    description: "Multi-outlet water distribution and flow control.",
    image: "/images/products/hose-splitters.webp",
    href: "/products/categories/brass-hose-splitters",
  },
  {
    name: "Hose Reel Fittings",
    description: "Swivel elbows and inlet fittings for reel assemblies.",
    image: "/images/products/hose-reel-brass-swivel.png",
    href: "/products/categories/hose-reel-brass-fittings",
  },
  {
    name: "Hose Couplings",
    description: "Hose ends, repair connections and coupling sets.",
    image: "/images/products/catalogue/lh-3601.jpg",
    href: "/products/categories/brass-hose-couplings",
  },
  {
    name: "Aluminum Hose Fittings",
    description: "Aluminum adapters, quick connectors, repair fittings and valves.",
    image: "/images/products/catalog-2026/lh-3902.webp",
    href: "/products/materials/aluminum",
  },
];

const customDevelopmentSteps = [
  {
    number: "01",
    title: "Drawing / Sample",
    text: "Send CAD files, PDF drawings, reference images or a physical sample.",
  },
  {
    number: "02",
    title: "Engineering Review",
    text: "Confirm dimensions, mating threads, material and sealing structure.",
  },
  {
    number: "03",
    title: "Prototype / Sample",
    text: "Produce and review a prototype or sample before approval.",
  },
  {
    number: "04",
    title: "Mass Production",
    text: "Run the approved specification in batch production.",
  },
  {
    number: "05",
    title: "Inspection",
    text: "Check dimensions, threads, sealing performance and surface appearance.",
  },
  {
    number: "06",
    title: "Packaging & Shipping",
    text: "Complete OEM packaging, export packing and shipment coordination.",
  },
];

const homepageProofPoints = [
  {
    value: String(products.length),
    title: "Valve & Hose Fitting References",
    text: "Brass and aluminum reference models for buyer review.",
  },
  {
    value: String(products.filter((product) => product.material === "Aluminum").length),
    title: "Aluminum References",
    text: "Connector, adapter, valve and hose-repair reference models.",
  },
  {
    value: "6",
    title: "Development Stages",
    text: "From drawing or sample review through inspection, packaging and shipment preparation.",
  },
  {
    value: "LH",
    title: "Drawing-Led Quotation",
    text: "Send the model, mating components, drawing or sample for review.",
  },
  {
    value: "NH",
    title: "Specified Adapter Threads",
    text: "Selected catalogued aluminum adapters list NH to NPT or NPS combinations.",
  },
  {
    value: "CAD",
    title: "Drawing / Sample Review",
    text: "CAD files, PDF drawings, reference images and physical samples can start the review.",
  },
  {
    value: "OEM",
    title: "Packaging Options",
    text: "Bulk, retail and buyer-specified packaging is reviewed for each approved order.",
  },
  {
    value: "SPEC",
    title: "Built to Approved Input",
    text: "Dimensions, threads, material, seal, finish and inspection follow approved technical input.",
  },
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    companyOrganization,
    { "@type": "WebSite", "@id": `${company.url}/#website`, url: company.url, name: company.brandName, publisher: { "@id": company.organizationId } },
  ],
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero hero-custom-projects">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Cixi Linhao Metal Product Co., Ltd. · OEM / ODM</span>
              <h1>Custom Brass Fittings &amp; Machined Parts</h1>
              <p className="hero-project-line">From drawing or sample to production.</p>
              <p>We manufacture garden hose fittings and custom brass components. Send your drawing for a pump connection, filter adapter or machined part. For water systems, <Link prefetch={false} className="text-link" href="/products/materials/lead-free-brass">specify lead-free brass →</Link></p>
              <ul className="hero-capabilities">
                <li>Custom dimensions</li>
                <li>Threads reviewed against your drawing</li>
                <li>Brass and aluminum options</li>
                <li>Natural / nickel plated finishes</li>
                <li>OEM packaging</li>
                <li>Custom tooling</li>
              </ul>
              <div className="hero-actions">
                <a className="button" rel="nofollow" href="/contact?product=Custom%20Brass%20Fitting%20Drawing">Send Drawing for Quote</a>
                <a className="button button-light" href="/capabilities">Explore Custom Manufacturing</a>
              </div>
            </div>
            <div className="hero-manufacturing-visual">
              <img className="hero-manufacturing-image" src="/images/custom-brass-fittings-cnc-hero.png" alt="Precision-machined brass garden hose fittings with CNC and thread details" />
              <div className="hero-manufacturing-note"><span>Precision-machined brass components</span><strong>DRAWING · SAMPLE · PRODUCTION</strong></div>
            </div>
          </div>
        </section>

        <section className="section home-product-categories">
          <div className="container">
            <div className="section-heading centered-heading">
              <span className="eyebrow">Catalogue and made-to-drawing projects</span>
              <h2>Brass parts, water connections and garden hose fittings</h2>
            </div>
            <div className="home-product-category-grid">
              {homepageProductCategories.map((category) => (
                <a className="home-product-category-card" href={category.href} key={category.name}>
                  <div className="home-product-category-image"><img src={category.image} alt={category.imageAlt ?? category.name} loading="lazy" /></div>
                  <div className="home-product-category-copy"><h3>{category.name}</h3><p>{category.description}</p><span>View category →</span></div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section custom-development-process" id="oem">
          <div className="container">
            <div className="section-heading centered-heading">
              <span className="eyebrow eyebrow-light">Custom manufacturing process</span>
              <h2>Built to Your Drawing, Sample or Specification</h2>
              <p>A mechanical component development workflow from technical input through production inspection and export packing.</p>
            </div>
            <div className="custom-process-grid">
              {customDevelopmentSteps.map((step) => (
                <article key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section home-proof-section" id="why-linhao">
          <div className="container">
            <div className="section-heading split-heading home-proof-heading">
              <div>
                <span className="eyebrow eyebrow-light">Why CIXI LINHAO</span>
                <h2>Manufacturing evidence buyers can verify.</h2>
              </div>
              <p>Review catalogue reference models, material, nominal size and the information needed for a custom quotation.</p>
            </div>
            <div className="home-proof-grid">
              {homepageProofPoints.map((point) => (
                <article className="home-proof-card" key={point.title}>
                  <strong className="home-proof-value">{point.value}</strong>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              ))}
            </div>
            <div className="home-proof-actions">
              <a className="button button-gold" href="/capabilities">Review Manufacturing Capabilities</a>
              <a className="button home-proof-secondary" href="/contact#quote-form">Send Drawing for Review</a>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-grid">
            {highlights.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </section>

        <section className="feature-story feature-story-dark">
          <div className="container feature-story-grid">
            <div className="feature-image"><img src="/images/products/brass-connectors.webp" alt="Brass quick-connect hose fittings" /></div>
            <div className="feature-copy">
              <span className="eyebrow eyebrow-light">Metal where reliability matters</span>
              <h2>Source garden hose connectors from a custom brass fittings manufacturer.</h2>
              <p>Plan a distributor range or develop a fitting for your own watering equipment. Start with the connection job: quick accessory changes, thread adaptation, hose repair, two-line watering or a hose-reel inlet.</p>
              <ul className="feature-list"><li>Review both mating connections and the sealing arrangement</li><li>Define brass grade, dimensions and required finish</li><li>Approve sample, inspection and OEM packaging requirements</li></ul>
              <Link prefetch={false} className="button button-gold" href="/solutions/brass-hose-connectors-manufacturer">View the Garden Hose Connector Sourcing Guide</Link>
            </div>
          </div>
        </section>

        <section className="section bestseller-section">
          <div className="container">
            <div className="section-heading split-heading"><div><span className="eyebrow">Buyer starting points</span><h2>Fitting references for custom enquiries</h2></div><Link prefetch={false} className="text-link" href="/products">View all products <span>→</span></Link></div>
            <div className="mini-product-grid">
              {products.filter((product) => ["LH-3672A", "LH-3603", "LH-3902"].includes(product.code) || product.slug === "hose-reel-brass-swivel").map((product) => (
                <article key={product.slug}>
                  <div><img src={product.image} alt={product.name} /></div>
                  <span>{product.code}</span><h3><a href={`/products/${product.slug}`}>{product.name}</a></h3><p>{product.summary}</p>
                  <a rel="nofollow" href={`/contact?product=${encodeURIComponent(product.name)}`}>Request details →</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quality-banner">
          <div className="container quality-grid">
            <div><span className="eyebrow eyebrow-light">Built for buyer confidence</span><h2>Clear specifications. Practical customization. Accountable follow-up.</h2></div>
            <div className="quality-points"><span>Material confirmation</span><span>Fit & function checks</span><span>Packaging validation</span><span>Shipment documentation</span></div>
            <a className="button button-light" href="/about#quality">See our approach</a>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="eyebrow">Fitting selection</span>
                <h2>Which connection do you need?</h2>
              </div>
              <Link prefetch={false} className="text-link" href="/resources">All buyer guides <span aria-hidden="true">→</span></Link>
            </div>
            <GuideLinks />
          </div>
        </section>

        <section className="section section-soft"><div className="container product-faq"><span className="eyebrow">Custom fitting procurement</span><h2>Before you choose a brass fittings manufacturer</h2>{customManufacturingFaqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}<p><a href="/capabilities#custom-options">Review the custom manufacturing specification checklist →</a></p></div></section>

        <section className="section inquiry-section" id="quote">
          <div className="container inquiry-layout">
            <div className="inquiry-side">
              <span className="eyebrow">Start a conversation</span>
              <h2>A useful quote starts with the right information.</h2>
              <p>Share seven essentials so our team can recommend the right products, assess customization and respond with fewer follow-up questions.</p>
              <ol><li>Your name</li><li>Company</li><li>Email</li><li>WhatsApp / phone</li><li>Product type</li><li>Estimated quantity</li><li>Requirements / reference file</li></ol>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
    </>
  );
}
