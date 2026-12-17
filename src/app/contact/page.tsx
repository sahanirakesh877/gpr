import type { Metadata } from "next";
import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { SectionLabel } from "@/components/section-label";
import { locations, site } from "@/content/site";
export const metadata: Metadata = {
  title: "Contact Accountants in Coburg, Melbourne",
  description: "Contact GPR Accountants about accounting, tax and business consulting. Find our Coburg office address, phone number and enquiry form.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact GPR Accountants | Coburg, Melbourne", description: "Find our Coburg office details and contact GPR Accountants about accounting, tax or business advice.", url: "/contact" },
};
export default function ContactPage() {
  return <>
    <section className="simple-hero contact-hero wrap">
      <SectionLabel>Contact GPR Accountants</SectionLabel>
      <h1>Let’s <em>talk.</em></h1>
    </section>

    <section className="locations-section wrap">
      <div className="locations-heading">
        <div><SectionLabel>Visit us</SectionLabel><h2>Find your nearest <em>GPR office.</em></h2></div>
      </div>
      <div className="locations-grid">
        {locations.map((location, index) => <article className="location-card" key={location.name}>
          <div className="location-map"><iframe title={`${location.name} office map`} src={`https://maps.google.com/maps?q=${encodeURIComponent(location.address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
          <div className="location-card-content">
            <div className="location-card-heading"><span>0{index + 1}</span><h3>{location.name}</h3></div>
            <p><MapPin size={16} />{location.address}</p>
            <a className="location-phone" href={`tel:${location.phone.replaceAll(" ", "")}`}><Phone size={15} />{location.phone}</a>
            <a className="location-directions" href={`https://maps.google.com/?q=${encodeURIComponent(location.address)}`} target="_blank" rel="noreferrer">Open in Google Maps <ChevronRight size={15} aria-hidden="true" /></a>
          </div>
        </article>)}
      </div>
    </section>

    <section className="contact-layout wrap">
      <div className="contact-main"><h2>Send an enquiry</h2><LeadForm /></div>
      <aside className="contact-aside"><div className="office-primary">
        <SectionLabel>Head office</SectionLabel><h3>Melbourne</h3>
        <p className="office-address"><MapPin size={16} />{site.address}</p>
        <a href={`tel:${site.phoneHref}`}><Phone size={16} />{site.phone}</a>
        <a href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a>
        <a href={`https://maps.google.com/?q=${encodeURIComponent(site.address)}`} target="_blank" rel="noreferrer" className="text-link">Get directions <ChevronRight size={16} aria-hidden="true" /></a>
      </div></aside>
    </section>
  </>;
}
