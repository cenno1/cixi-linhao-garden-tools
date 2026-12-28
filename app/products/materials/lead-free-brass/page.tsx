import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Footer } from "../../../components/Footer";
import { Header } from "../../../components/Header";
import { TrackedWhatsAppLink } from "../../../components/TrackedWhatsAppLink";
import { brassQuoteHref } from "../../../data/brass-projects";
import { company } from "../../../data/company";
import styles from "./page.module.css";

const path = "/products/materials/lead-free-brass";
const origin = (process.env.NEXT_PUBLIC_SITE_URL || company.url).replace(/\/$/, "");
const title = "Custom Lead-Free Brass Water Fittings";
const description = "Request OEM lead-free brass water fittings for filters, plumbing or pumps. Compare port and hose ends, review sample chemistry and specify the evidence you need.";
const diagram = "/images/products/brass-barb-port-section.svg";
const drawingAlt = "Section of a male threaded adapter showing the port thread, hose barb and through-bore";

export const metadata: Metadata = {
  title: title + " | OEM Drawing Review",
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [{ url: "/og.png", alt: "Cixi Linhao fittings" }] },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage", url: origin + path, name: title, description,
      publisher: { "@id": company.organizationId, "@type": "Organization", name: company.name },
      breadcrumb: { "@id": origin + path + "#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList", "@id": origin + path + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: origin },
        { "@type": "ListItem", position: 2, name: "Products", item: origin + "/products" },
        { "@type": "ListItem", position: 3, name: title, item: origin + path },
      ],
    },
  ],
};

const applications = [
  {
    project: "filter-adapter", market: "Water filtration", part: "Filter housing adapters",
    need: "Connecting a filter head to a supply line? Specify the thread and gender at both ports. Mark the sealing face and the maximum depth the adapter can enter the housing.",
    reference: "Double male adapter", href: "/products/brass-double-male-connector-3641",
    action: "Quote a filter adapter",
  },
  {
    project: "plumbing-elbow", market: "Plumbing & fixtures", part: "90° water supply elbows",
    need: "Routing a pipe under a sink or behind a fixture? Show the centreline distance to each end, the direction of the outlet and room for a wrench.",
    reference: "Right-angle connection", href: "/products/brass-90-degree-elbow-3638",
    action: "Quote a water elbow",
  },
  {
    project: "pump-barb", market: "Pumps & valves", part: "Threaded hose barbs",
    need: "Taking a hose off a pump or valve? Mark the port thread and seal on end A. For end B, send the hose inside diameter, wall thickness, material and clamp style.",
    reference: "Male hose barb", href: "/products/brass-male-connector-3652a",
    action: "Quote a hose barb",
  },
] as const;

// Transcribed as strings from the owner's anonymized analysis. Preserve the displayed precision.
const elements = [
  ["Cu", "Copper", "63.5408"], ["Zn", "Zinc", "36.3977"], ["Pb", "Lead", "0.0000"],
  ["Fe", "Iron", "0.0287"], ["Sn", "Tin", "0.0017"], ["Mn", "Manganese", "0.0046"],
  ["Ni", "Nickel", "0.0029"], ["Sb", "Antimony", "0.0031"], ["As", "Arsenic", "0.0000"],
  ["Bi", "Bismuth", "0.0000"], ["Cr", "Chromium", "0.0070"], ["Zr", "Zirconium", "0.0002"],
  ["Cd", "Cadmium", "0.0032"],
];

const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8615088452259";
const chat = "Hello Cixi Linhao, I would like to review a custom lead-free brass water fitting. Can I share my drawing and material requirements?";

export default function LeadFreeBrassPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={`container ${styles.split}`}>
            <div>
              <span className="eyebrow eyebrow-light">OEM manufacturing · Made to drawing</span>
              <h1>{title}</h1>
              <p>Send us a drawing or a photo of both ends. Cixi Linhao reviews custom brass pipe adapters, elbows and hose barbs against your mating parts, alloy requirements and target market.</p>
              <p>We confirm the grade and documentation for each project. A lead-free material request alone does not establish drinking-water approval.</p>
              <div className={styles.actions}>
                <a className="button button-gold" rel="nofollow" href={brassQuoteHref("lead-free")}>Request a custom quote</a>
                <a className={styles.link} href="#sample-analysis">View sample chemistry ↓</a>
              </div>
            </div>
            <figure>
              <Image src={diagram} width={600} height={388} priority alt={drawingAlt} />
              <figcaption>Example: a pump outlet to a flexible hose. Specify the two ends separately and mark the minimum clear bore.</figcaption>
            </figure>
          </div>
        </section>

        <section className={`container ${styles.block}`} id="applications">
          <span className="eyebrow">Choose an application</span>
          <h2>What does the fitting connect?</h2>
          <p className={styles.note}>The catalogue links below illustrate shape only. They do not identify lead-free or certified models.</p>
          <div className={styles.cards}>
            {applications.map(item => (
              <article key={item.project}>
                <span className="eyebrow">{item.market}</span>
                <h3>{item.part}</h3>
                <p>{item.need}</p>
                <a className={styles.link} href={item.href}>{item.reference} example</a>
                <a className="button" rel="nofollow" href={brassQuoteHref(item.project)}>{item.action} →</a>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.sample} id="sample-analysis" aria-labelledby="sample-title">
          <div className={`container ${styles.block} ${styles.split}`}>
            <div>
              <span className="eyebrow">Material analysis · One anonymous sample</span>
              <h2 id="sample-title">What does a reported Pb value of 0.0000% mean?</h2>
              <p>The sample record shows <strong>0.0000% lead at the precision displayed</strong>. The excerpt does not identify the test method or detection limit. It cannot establish absolute zero lead.</p>
              <p>This example is not tied to a model, production lot or alloy grade. It is not a certificate for a finished fitting or a specification for future orders.</p>
              <p><strong>For your order:</strong> tell us the alloy designation or lead limit, the test method you require and whether the report must identify the material lot or the finished part.</p>
            </div>
            <table>
              <caption>Reported composition · single sample</caption>
              <thead><tr><th scope="col">Element</th><th scope="col">Content</th></tr></thead>
              <tbody>
                {elements.map(([symbol, name, value]) => (
                  <tr key={symbol}>
                    <th scope="row"><span>{symbol}</span>{name}</th>
                    <td>{value}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={`container ${styles.block} ${styles.split}`}>
          <div>
            <span className="eyebrow">Documentation for water contact</span>
            <h2>Is this for a drinking-water system?</h2>
            <p>Tell us where the assembly will be sold and which parts touch the water. Include seals, inserts and coatings as well as the brass body. Specify whether the evidence must cover a component or the complete assembly.</p>
            <p>For example, <a className={styles.link} href="https://www.nsf.org/knowledge-library/nsf-ansi-can-372-technical-requirements">NSF/ANSI/CAN 372</a> addresses lead content. <a className={styles.link} href="https://www.nsf.org/knowledge-library/nsf-ansi-standard-61-drinking-water-system-components-health-effects">NSF/ANSI/CAN 61</a> addresses health effects from substances that can enter water from components. These are reference standards, not claims of certification.</p>
            <p>Need help describing the part? <Link prefetch={false} className={styles.link} href="/resources/custom-brass-adapter-sample-review#drawing-review">See how to mark a sample for review</Link>.</p>
          </div>
          <div className={styles.brief}>
            <span className="eyebrow">Example enquiry · Filter inlet</span>
            <h3>What to send with a photo</h3>
            <p>“We need an adapter between a filter head and a supply line. The photos show both ports. Please check the thread forms and seal locations before quoting. Our drawing specifies a lead limit. Can you confirm the proposed alloy and what evidence is available for this part?”</p>
            <p>Add your operating pressure, temperature, market, sample quantity and expected order volume.</p>
            <div className={styles.actions}>
              <a className="button" rel="nofollow" href={brassQuoteHref("lead-free")}>Send fitting requirements</a>
              <TrackedWhatsAppLink placement="lead_free_brass_review" className={styles.link}
                href={`https://wa.me/${number}?text=${encodeURIComponent(chat)}`}>Discuss on WhatsApp</TrackedWhatsAppLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
