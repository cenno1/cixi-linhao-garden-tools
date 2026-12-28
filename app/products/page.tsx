import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ProductGrid } from "../components/ProductGrid";
import { WhatsAppFloat } from "../components/WhatsAppFloat";
import { company } from "../data/company";
import { brassSeoCategories } from "../data/brass-seo-categories";
import { brassProducts, products } from "../data/products";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://linhaogarden.com").replace(/\/$/, "");
// Collection markup: category hubs first, then the indexable model pages.
const listedPages = [
  ...brassSeoCategories
    .filter((category) => brassProducts.some((product) => product.brassCategory === category.category))
    .map((category) => ({ name: category.label, url: `${siteUrl}/products/categories/${category.slug}` })),
  { name: "Aluminum Hose Fittings & Valves", url: `${siteUrl}/products/materials/aluminum` },
  { name: "Lead-Free Brass Water Fittings", url: `${siteUrl}/products/materials/lead-free-brass` },
  ...products.filter((product) => product.indexable).map((product) => ({ name: `${product.code} ${product.name}`, url: `${siteUrl}/products/${product.slug}` })),
];
const collectionSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Brass Water Fittings, Garden Hose Connectors & OEM Parts",
      url: `${siteUrl}/products`,
      publisher: { "@id": company.organizationId },
      mainEntity: { "@type": "ItemList", itemListElement: listedPages.map((page, index) => ({ "@type": "ListItem", position: index + 1, ...page })) },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Valves and Hose Fittings", item: `${siteUrl}/products` },
      ],
    },
  ],
};

export const metadata: Metadata = {
  title: "Brass Water Fittings & Garden Hose Connectors",
  description:
    "Compare brass garden hose fittings, valves and aluminum adapters. Request custom lead-free brass water fittings or machined OEM parts from a drawing.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Brass Water Fittings & Garden Hose Connectors",
    description: "Explore custom water connections, machined parts and catalogue valves and hose fittings.",
    url: "/products",
    images: [{ url: "/images/products/brass-connectors.webp", alt: "Brass garden hose fittings and connectors" }],
  },
};

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero page-hero-products">
          <div className="container">
            <span className="eyebrow eyebrow-light">Cixi Linhao Metal Product Co., Ltd.</span>
            <h1>Brass Water Fittings &amp; Garden Hose Connectors</h1>
            <p>Choose a connection for your equipment, send a custom part drawing or compare our brass and aluminum catalogue models.</p>
            <div className="hero-actions">
              <Link prefetch={false} className="button button-gold" href="/products/materials/lead-free-brass">Lead-Free Brass Water Fittings</Link>
              <a className="button button-light" href="#catalogue">Browse the catalogue ↓</a>
            </div>
          </div>
        </section>
        <section className="section" id="applications" aria-labelledby="application-title">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Choose by application</span>
              <h2 id="application-title">What are you building?</h2>
            </div>
            <div className="capability-overview-grid">
              <article>
                <h3>Water systems</h3>
                <p>Specify a filter housing adapter, supply elbow or pump outlet. Tell us if the part will touch drinking water and which documents you need.</p>
                <Link prefetch={false} className="text-link" href="/products/materials/lead-free-brass#applications">Plan a lead-free brass fitting →</Link>
              </article>
              <article>
                <h3>Equipment &amp; valve assemblies</h3>
                <p>For a threaded insert, bushing or valve nut, send the mating dimensions, tolerance and assembly method. No catalogue number required.</p>
                <a className="text-link" href="/capabilities#custom-brass-parts">Review machined brass parts →</a>
              </article>
              <article>
                <h3>Garden hose assemblies</h3>
                <p>Choose a connector, coupling or valve by what it joins. Check the hose diameter and mating thread separately.</p>
                <Link prefetch={false} className="text-link" href="/solutions/brass-hose-connectors-manufacturer">Compare hose connections →</Link>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-soft" id="catalogue" aria-label="Valve and hose fitting catalogue">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Catalogue references</span>
              <h2>Valves &amp; hose fittings</h2>
              <p>“Brass” identifies the material family, not a lead-free grade. <a className="text-link" href="/capabilities#custom-options">Check custom options →</a></p>
            </div>
            <ProductGrid />
          </div>
        </section>
        <section className="catalog-cta">
          <div className="container">
            <div>
              <span className="eyebrow eyebrow-light">Custom brass and aluminum components</span>
              <h2>Need a non-standard fitting or valve?</h2>
              <p>Send a drawing, sample or specification for review of dimensions, connection, material, finish, seal and packaging.</p>
            </div>
            <a className="button button-gold" rel="nofollow" href="/contact?product=Custom%20Valve%20or%20Hose%20Fitting#quote-form">Send your drawing</a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
    </>
  );
}
