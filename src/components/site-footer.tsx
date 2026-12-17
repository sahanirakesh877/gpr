import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { services, site } from "@/content/site";

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-top wrap">
    <div className="footer-brand"><Link href="/" aria-label="GPR Accountants home"><Image src="/logos/logo-transparent.png" alt="GPR Accountants logo" width={232} height={116} /></Link><p>Accountants and business advisors for Melbourne’s small and medium businesses.</p></div>
    <div className="footer-column"><h2>Explore</h2><Link href="/about">About us <ChevronRight className="footer-chevron" size={15} aria-hidden="true" /></Link><Link href="/services">Our services <ChevronRight className="footer-chevron" size={15} aria-hidden="true" /></Link><Link href="/clients">Clients <ChevronRight className="footer-chevron" size={15} aria-hidden="true" /></Link><Link href="/tax-form">Tax form <ChevronRight className="footer-chevron" size={15} aria-hidden="true" /></Link><Link href="/contact">Contact <ChevronRight className="footer-chevron" size={15} aria-hidden="true" /></Link></div>
    <div className="footer-column"><h2>Services</h2>{services.map(s => <Link key={s.slug} href={`/services#${s.slug}`}>{s.title} <ChevronRight className="footer-chevron" size={15} aria-hidden="true" /></Link>)}</div>
    <div className="footer-column footer-contact"><h2>Visit or call</h2><a href={`https://maps.google.com/?q=${encodeURIComponent(site.address)}`} target="_blank" rel="noreferrer"><MapPin size={16} />{site.address}<ChevronRight className="footer-chevron" size={15} aria-hidden="true" /></a><a href={`tel:${site.phoneHref}`}><Phone size={16} />{site.phone}<ChevronRight className="footer-chevron" size={15} aria-hidden="true" /></a><a href={`mailto:${site.email}`}><Mail size={16} />{site.email}<ChevronRight className="footer-chevron" size={15} aria-hidden="true" /></a></div>
  </div><div className="footer-bottom wrap"><span>{site.copyright}</span></div></footer>;
}
