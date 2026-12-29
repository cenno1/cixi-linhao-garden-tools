import type { Metadata } from "next";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { InquiryForm } from "../components/InquiryForm";
import { TrackedWhatsAppLink } from "../components/TrackedWhatsAppLink";
import { WhatsAppFloat } from "../components/WhatsAppFloat";
import { getBrassProject } from "../data/brass-projects";

const title = "Request a Custom Brass Parts & Fittings Quote";
const description = "Send your drawing or sample for an OEM quote on water fittings, machined brass parts, garden hose connectors or aluminum components.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact" },
};

type ContactQuery = { product?: string | string[]; project?: string | string[] };

export default async function ContactPage({ searchParams }: { searchParams: Promise<ContactQuery> }) {
  const { product, project: key } = await searchParams;
  const initialProduct = typeof product === "string" ? product.slice(0, 160) : "";
  const project = initialProduct ? undefined : getBrassProject(key);
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8615088452259";
  const message = project
    ? `Hello Cixi Linhao, I would like to discuss a drawing for this project: ${project.name}.`
    : "Hello Cixi Linhao, I would like a quote for a custom component or fitting.";
  return (
    <>
      <Header />
      <main>
        <section className="page-hero contact-hero">
          <div className="container">
            <span className="eyebrow eyebrow-light">Engineering quotation</span>
            <h1>Send your part or fitting drawing.</h1>
            <p>Include the target material, mating connection, nominal size, quantity and packaging requirements. A sample photo can also start the review.</p>
          </div>
        </section>
        <section className="section">
          <div className="container contact-layout">
            <div className="contact-aside">
              <span className="eyebrow">Direct contact</span>
              <h2>Discuss the part on WhatsApp</h2>
              <p>Send the LH reference code or your drawing with the intended application and target market.</p>
              <TrackedWhatsAppLink className="button whatsapp-button" href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} placement="contact_page_primary">Chat on WhatsApp</TrackedWhatsAppLink>
              <div className="contact-expect">
                <strong>What happens next</strong>
                <span>1. We review the drawing or sample</span>
                <span>2. We clarify material, threads and tolerances</span>
                <span>3. We discuss a sample and quotation</span>
              </div>
            </div>
            <InquiryForm key={project?.name || initialProduct} compact initialProduct={initialProduct} project={project} />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
