import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SectionLabel } from "@/components/section-label";
import { clientSectors, industries } from "@/content/site";
export const metadata: Metadata = {
  title: "Industries We Support",
  description: "Explore the industries and business sectors GPR Accountants supports with accounting, tax and business advisory services.",
  alternates: { canonical: "/clients" },
  openGraph: { title: "Industries We Support | GPR Accountants", description: "Explore the industries and sectors supported by GPR Accountants.", url: "/clients" },
};
export default function ClientsPage() { const photos=["/images/medical-practice.png","/images/construction-business.png","/images/service-station-business.png","/images/education-business.png"];return <><section className="simple-hero clients-hero wrap"><SectionLabel>Who we work with</SectionLabel><h1>Advice that understands <em>your industry.</em></h1><p>Tailored accounting, tax and business advice for the needs of your sector.</p></section><section className="client-industries"><div className="wrap"><SectionLabel>Areas of experience</SectionLabel><div className="industry-feature-list">{industries.map((name, i) => <div key={name}><span>0{i + 1}</span><h2>{name}</h2><div className="industry-photo"><Image src={photos[i]} alt={`Illustrative image representing ${name.toLowerCase()}`} fill quality={90} sizes="(max-width: 520px) 180px, 440px" /></div></div>)}</div></div></section><section className="sector-section wrap"><div><SectionLabel>Additional sectors</SectionLabel><h2>We also work with clients from:</h2></div><ul className="sector-list">{clientSectors.map((sector, i) => <li key={sector}><span>0{i + 1}</span>{sector}</li>)}</ul></section><section className="end-cta wrap"><h2>Every business has<br /><em>its own story.</em></h2><Link href="/appointment" className="button">Talk with an advisor <span aria-hidden="true">↗</span></Link></section></>; }
