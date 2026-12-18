"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { services } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeMobileMenu = () => {
    const toggle = document.getElementById("mobile-menu-toggle") as HTMLInputElement | null;
    if (toggle) toggle.checked = false;
    setServicesOpen(false);
  };
  return <header className="site-header">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="header-inner">
      <Link href="/" className="brand" aria-label="GPR Accountants home"><Image src="/logos/logo-transparent.png" alt="GPR Accountants logo" width={240} height={120} priority /></Link>
      <input className="mobile-menu-checkbox" type="checkbox" id="mobile-menu-toggle" aria-label="Toggle navigation menu" />
      <label className="menu-toggle" htmlFor="mobile-menu-toggle"><Menu className="menu-open-icon" aria-hidden="true" /><X className="menu-close-icon" aria-hidden="true" /></label>
      <nav id="main-navigation" className="main-nav" aria-label="Main navigation">
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={closeMobileMenu}>Home</Link><Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} onClick={closeMobileMenu}>About</Link>
        <div className="nav-services" onMouseEnter={() => { if (window.matchMedia("(min-width: 801px)").matches) setServicesOpen(true); }} onMouseLeave={() => { if (window.matchMedia("(min-width: 801px)").matches) setServicesOpen(false); }}>
          <div className="nav-services-heading">
            <Link className="nav-services-link" href="/services" aria-current={pathname === "/services" ? "page" : undefined} onClick={closeMobileMenu}>Services</Link>
            <button type="button" className="nav-dropdown-trigger" aria-label={servicesOpen ? "Close services menu" : "Open services menu"} aria-expanded={servicesOpen} aria-controls="services-dropdown" onClick={() => setServicesOpen(isOpen => !isOpen)}><ChevronDown className="nav-arrow" size={15} aria-hidden="true" /></button>
          </div>
          <div id="services-dropdown" className={`dropdown${servicesOpen ? " is-open" : ""}`}>{services.map(s => <Link key={s.slug} href={`/services#${s.slug}`} onClick={closeMobileMenu}>{s.title}<ChevronRight size={15} aria-hidden="true" /></Link>)}</div>
        </div>
        <Link href="/clients" aria-current={pathname === "/clients" ? "page" : undefined} onClick={closeMobileMenu}>Clients</Link><Link href="/tax-form" aria-current={pathname === "/tax-form" ? "page" : undefined} onClick={closeMobileMenu}>Tax form</Link><Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={closeMobileMenu}>Contact</Link>
        <Link className="button button-small header-cta" href="/appointment" onClick={closeMobileMenu}>Book appointment <ChevronRight size={16} aria-hidden="true" /></Link>
      </nav>
    </div>
  </header>;
}
