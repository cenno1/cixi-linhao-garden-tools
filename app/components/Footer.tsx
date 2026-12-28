/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export function Footer() {
  const salesEmail = process.env.NEXT_PUBLIC_SALES_EMAIL || "Info@lh-industrial.com";
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand"><img src="/images/cixi-linhao-logo.png" alt="CIXI LINHAO" /><p>Cixi Linhao Metal Product Co., Ltd. · Custom brass components, water fittings and aluminum hose fittings.</p></div>
        <div>
          <h3>Products</h3>
          <Link prefetch={false} href="/products/materials/lead-free-brass">Lead-Free Brass Water Fittings</Link>
          <Link prefetch={false} href="/capabilities#custom-brass-parts">Machined Brass Parts</Link>
          <Link prefetch={false} href="/products/categories/brass-quick-connectors">Brass Quick Connectors</Link>
          <Link prefetch={false} href="/products/categories/brass-hose-adapters">Brass Hose Adapters</Link>
          <Link prefetch={false} href="/products/categories/brass-hose-splitters">Brass Hose Splitters</Link>
          <Link prefetch={false} href="/products/materials/aluminum">Aluminum Fittings</Link>
        </div>
        <div>
          <h3>Work With Us</h3>
          <Link prefetch={false} href="/resources">Buyer Guides</Link>
          <Link prefetch={false} href="/capabilities">Custom Brass Fittings Manufacturing</Link>
          <Link prefetch={false} href="/solutions/brass-hose-connectors-manufacturer">Garden Hose Connector Sourcing</Link>
          <Link prefetch={false} href="/products/categories/hose-reel-brass-fittings">Hose Reel Fittings</Link>
          <Link prefetch={false} href="/contact">Request an OEM Quote</Link>
        </div>
        <div><h3>Cixi Linhao Metal Product Co., Ltd.</h3><p>Cixi, Ningbo, Zhejiang, China</p><a href={`mailto:${salesEmail}`}>{salesEmail}</a><p className="footer-note">WhatsApp: +86 150 8845 2259</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} CIXI LINHAO. All rights reserved.</span><span>Built for international B2B trade.</span></div>
    </footer>
  );
}
