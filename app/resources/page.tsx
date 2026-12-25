import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { featuredGuides, GuideLinks } from "../components/GuideLinks";
import { WhatsAppFloat } from "../components/WhatsAppFloat";
import { blogPosts } from "../data/blogs";
import { company } from "../data/company";
import styles from "./page.module.css";

const title = "Garden Hose Fitting Buyer Guides";
const description = "Compare brass hose fittings, identify GHT and NPT threads, troubleshoot leaks and review a real custom adapter sample before ordering.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resources" },
  openGraph: { title, description, url: "/resources", type: "website" },
};

const workshop = [
  {
    slug: "brass-hose-barb-vs-threaded-adapter-vs-quick-connect",
    photo: "/images/products/lh-3604z-brass-quick-connector.png",
    alt: "LH-3604Z brass quick connector with a hose retaining nut and ribbed release sleeve",
    action: "Compare fitting types",
  },
  {
    slug: "custom-brass-adapter-sample-review",
    photo: "/images/products/custom-brass-1in-ght-1in-npt-washer-end.jpg",
    alt: "Two custom brass adapter samples showing black washers inside the threaded openings",
    action: "Review the sample",
  },
].map((item) => {
  const post = blogPosts.find(({ slug }) => slug === item.slug);
  if (!post) throw new Error(`Missing workshop guide: ${item.slug}`);
  return { ...item, title: post.title, description: post.description };
});

const highlightedGuides = [...featuredGuides, ...workshop];
const otherGuides = blogPosts.filter((post) =>
  post.slug !== "how-to-specify-a-durable-hose-nozzle-range" &&
  !highlightedGuides.some((guide) => guide.slug === post.slug)
);

const sourcing = [
  ["Choose a garden hose connector range", "/solutions/brass-hose-connectors-manufacturer"],
  ["Compare splitter layouts and outlet controls", "/products/categories/brass-hose-splitters"],
  ["Prepare a custom fitting specification", "/capabilities#custom-options"],
  ["Review and approve a sample", "/capabilities#project-process"],
] as const;

const collection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  url: `${company.url}/resources`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [...highlightedGuides, ...otherGuides].map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.title,
      url: `${company.url}/resources/${guide.slug}`,
    })),
  },
};

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`resources-hero ${styles.intro}`}>
          <div className="container">
            <span className="eyebrow eyebrow-light">Fitting selection</span>
            <h1>{title}</h1>
            <p>Start with the parts you need to connect. Check the hose, identify the threads, then decide how the water should stop.</p>
            <GuideLinks />
          </div>
        </section>

        <section className={`container ${styles.workshop}`} aria-labelledby="workshop-heading">
          <span className="eyebrow">Brass fittings in detail</span>
          <h2 id="workshop-heading">Choose the connection, then check the sample</h2>
          <div className={styles.spotlights}>
            {workshop.map((guide) => (
              <article className={styles.spotlight} key={guide.slug}>
                <div className={styles.photo}>
                  <Image src={guide.photo} alt={guide.alt} fill
                    sizes="(max-width: 520px) 90vw, (max-width: 930px) 30vw, 200px" />
                </div>
                <div className={styles.summary}>
                  <h3>{guide.title}</h3>
                  <p>{guide.description}</p>
                  <Link href={`/resources/${guide.slug}`} prefetch={false}>
                    {guide.action} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className={`container ${styles.library}`}>
          <section aria-labelledby="field-guides">
            <span className="eyebrow">More buyer guides</span>
            <h2 id="field-guides">Leaks, materials and splitters</h2>
            {otherGuides.map((post) => (
              <article className={styles.entry} key={post.slug}>
                <h3><a href={`/resources/${post.slug}`}>{post.title} <span aria-hidden="true">→</span></a></h3>
                <p>{post.description}</p>
              </article>
            ))}
          </section>
          <aside className={styles.sourcing} aria-labelledby="oem-guides">
            <span className="eyebrow">OEM sourcing</span>
            <h2 id="oem-guides">From selection to sample</h2>
            {sourcing.map(([label, href]) => (
              <a key={href} href={href}>{label} <span aria-hidden="true">→</span></a>
            ))}
          </aside>
        </div>

        <section className="resource-cta">
          <div className="container">
            <h2>Need help matching two parts?</h2>
            <p>Send photos of both ends or a drawing, the target market and the quantity you need.</p>
            <a className="button button-gold" href="/contact#quote-form">Send a drawing for review</a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }} />
    </>
  );
}
