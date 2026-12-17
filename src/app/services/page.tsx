import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/site";
import { SectionLabel } from "@/components/section-label";

export const metadata: Metadata = {
  title: "Accounting, Tax & Business Advisory Services",
  description: "Explore GPR Accountants’ accounting and taxation, business consulting, NDIS plan management, proactive tax, company secretarial and SMSF services.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Accounting, Tax & Business Advisory Services | GPR Accountants",
    description: "Explore accounting, taxation, business consulting, NDIS plan management, company secretarial and SMSF services.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return <>
    <section className="simple-hero services-page-hero wrap">
      <div className="services-page-intro">
        <SectionLabel>Our services</SectionLabel>
        <h1>Good advice.<br /><em>Clear next steps.</em></h1>
        <p>Practical accounting, tax and business support, shaped around the people and businesses we work with.</p>
      </div>
      <div className="services-page-note" aria-label="Service overview">
        <span>GPR ACCOUNTANTS</span>
        <strong>Support for every<br />stage of business.</strong>
        <span className="services-page-note-rule" />
        <small>Melbourne · Australia</small>
      </div>
    </section>

    <nav className="service-jump wrap" aria-label="Jump to a service">
      {services.map((service, index) => <a href={`#${service.slug}`} key={service.slug}><span>0{index + 1}</span>{service.title}</a>)}
    </nav>

    <section className="services-catalog wrap" aria-label="GPR Accountants services">
      {services.map((service, index) => <article className={`service-showcase${index % 2 ? " is-reversed" : ""}`} id={service.slug} key={service.slug}>
        <div className="service-showcase-visual">
          <div className="service-showcase-image">
            <Image src={service.image} alt={`GPR Accountants ${service.title.toLowerCase()} service`} fill quality={90} sizes="(max-width: 800px) 100vw, 48vw" />
          </div>
          <span className="service-visual-index">0{index + 1}</span>
          <span className="service-visual-caption">GPR ACCOUNTANTS <i /> {service.title.toUpperCase()}</span>
        </div>
        <div className="service-showcase-copy">
          <span className="service-showcase-number"><i /> SERVICE 0{index + 1}</span>
          <h2>{service.title}</h2>
          <p className="service-showcase-lead">{service.short}</p>
          {service.description.split("\n\n").map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
          {"details" in service && service.details && <ul className="service-showcase-details">
            {service.details.map(detail => <li key={detail}>{detail}</li>)}
          </ul>}
        </div>
      </article>)}
    </section>

    <section className="end-cta wrap services-page-cta">
      <h2>Need help choosing<br /><em>where to begin?</em></h2>
      <Link className="button" href="/contact">Talk to our team <span aria-hidden="true">↗</span></Link>
    </section>
  </>;
}
