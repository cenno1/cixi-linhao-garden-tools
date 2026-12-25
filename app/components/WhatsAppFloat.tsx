import { TrackedWhatsAppLink } from "./TrackedWhatsAppLink";

function whatsAppHref(message: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8615088452259";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function ProductWhatsAppLink({ reference, placement = "product_overview" }: { reference: string; placement?: string }) {
  return (
    <TrackedWhatsAppLink className="button" placement={placement}
      href={whatsAppHref(`Hello Cixi Linhao, I would like to check compatibility for ${reference}.`)}>
      WhatsApp
    </TrackedWhatsAppLink>
  );
}

export function WhatsAppFloat() {
  return (
    <TrackedWhatsAppLink
      className="whatsapp-float"
      href={whatsAppHref("Hello Cixi Linhao, I would like to discuss a brass or aluminum valve or hose fitting.")}
      ariaLabel="Chat with CIXI LINHAO on WhatsApp"
      placement="floating_button"
    >
      <span className="whatsapp-icon">WA</span>
      <span>WhatsApp</span>
    </TrackedWhatsAppLink>
  );
}
