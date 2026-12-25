/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import styles from "./Header.module.css";

const navItems = [
  ["Products", "/products"],
  ["Custom Manufacturing", "/capabilities#custom-options"],
  ["Capabilities", "/capabilities"],
  ["Quality", "/about#quality"],
  ["Applications", "/products#applications"],
  ["Buyer Guides", "/resources"],
  ["About", "/about"],
] as const;

export function Header() {
  return (
    <header className="site-header">
      <div className="top-note">
        <div className="container top-note-inner">
          <span>Cixi Linhao Metal Product Co., Ltd. · Custom brass and aluminum components</span>
          <a href="/contact">Send a drawing or sample</a>
        </div>
      </div>
      <div className={`container nav-shell ${styles.navigation}`}>
        <Link className="brand" href="/" aria-label="CIXI LINHAO home">
          <img src="/images/cixi-linhao-logo.png" alt="CIXI LINHAO" />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <a href={href} key={href}>{label}</a>
          ))}
        </nav>
        <a className="button button-small nav-cta" href="/contact">Request a Quote</a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><span /><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {navItems.map(([label, href]) => (
              <a href={href} key={href}>{label}</a>
            ))}
            <a className="button" href="/contact">Request a Quote</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
