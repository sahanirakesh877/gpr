import Image from "next/image";
import Link from "next/link";
import { BriefcaseBusiness, ChartNoAxesCombined, FileCheck2, Landmark } from "lucide-react";
import { industries, services, site } from "@/content/site";
import { SectionLabel } from "@/components/section-label";
import { CountUpValue } from "@/components/count-up";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accountants & Business Advisors in Melbourne",
  description: "GPR Accountants provides accounting, taxation and business consulting for Melbourne businesses, from its Coburg office.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Accountants & Business Advisors in Melbourne | GPR Accountants",
    description: "Accounting, taxation and business consulting for Melbourne businesses, based in Coburg.",
    url: "/",
  },
};

const icons = [<FileCheck2 key="a" />, <ChartNoAxesCombined key="b" />, <Landmark key="c" />, <BriefcaseBusiness key="d" />];

export default function HomePage() {
  return <>
    <section className="hero"><div className="hero-image"><Image src="/images/gpr-home-hero.png" alt="A Melbourne business owner and accountant reviewing plans together in a modern office" fill priority sizes="100vw" /></div><div className="hero-copy"><SectionLabel>Accountants &amp; business advisors</SectionLabel><h1>Clear advice.<br /><em>Confident decisions.</em></h1><p>Accounting, tax and business advice for Melbourne businesses.</p><div className="hero-actions"><Link className="button" href="/appointment">Book an appointment</Link><Link className="text-link" href="/services">Explore our services <span aria-hidden="true">→</span></Link></div></div></section>

    <section className="intro-section wrap" id="intro"><div className="intro-aside"><SectionLabel>Who we are</SectionLabel></div><div className="intro-copy"><h2>More than accounting.<br /><em>A partner in your next move.</em></h2><p>{site.introduction}</p><Link className="text-link" href="/about">Meet GPR Accountants <span aria-hidden="true">→</span></Link></div><div className="intro-side"><div className="side-mark">G<span>.</span></div><p>From numbers to strategy — we help you decide with confidence.</p><span className="side-line" /></div></section>

    <section className="services-section"><div className="wrap"><div className="section-heading"><div><SectionLabel>What we do</SectionLabel><h2>Practical advice.<br /><em>Clear next steps.</em></h2></div><div className="section-heading-side"><p>We provide affordable tax accounting services in Australia for businesses and individuals, and notify them of statutory laws and regulations.</p><div className="services-visual"><Image src="/images/advisor-at-desk.png" alt="Accountant reviewing a client’s business documents" fill sizes="(max-width: 800px) 35vw, 180px" /><span>Business advice · Melbourne</span></div></div></div><div className="service-list">{services.map((service, index) => <Link href={`/services#${service.slug}`} className="service-row" key={service.slug}><span className="service-number">0{index + 1}</span><span className="service-title">{service.title}</span><span className="service-desc">{service.short}</span><span className="service-arrow"><span aria-hidden="true">↗</span></span></Link>)}</div><div className="services-foot"><Link className="text-link" href="/services">View all services <span aria-hidden="true">→</span></Link></div></div></section>

    <section className="mission-section"><div className="mission-image"><Image src="/images/gpr-mission.png" alt="An accountant and client reviewing business accounts together" fill quality={90} sizes="(max-width: 760px) 100vw, 50vw" /></div><div className="mission-copy"><SectionLabel>Our mission</SectionLabel><span className="quote-mark">“</span><blockquote>{site.mission}</blockquote><p>GPR Accountants</p><Link href="/about" className="text-link light-link">Our approach <span aria-hidden="true">→</span></Link></div></section>

    <section className="expertise-section wrap"><div className="expertise-heading"><SectionLabel>Built around your business</SectionLabel><h2>Advice shaped by<br />how <em>you work.</em></h2><p>We work with businesses across industries, with a particular focus on:</p></div><div className="industry-list">{industries.map((industry, i) => <div className="industry-row" key={industry}><span className="industry-icon">{icons[i]}</span><span className="industry-num">0{i + 1}</span><span>{industry}</span><span aria-hidden="true">↗</span></div>)}</div></section>

    <section className="proof-section"><div className="wrap proof-inner"><div><SectionLabel>Why GPR</SectionLabel><h2>Experienced people.<br /><em>Personal advice.</em></h2></div><p>We have 10 + Years of Experience in Accounting, business consulting &amp; Taxation</p><div className="proof-stats"><div><strong><CountUpValue value={100} /><span>+</span></strong><span>Businesses supported</span></div><div><strong><CountUpValue value={300} /><span>+</span></strong><span>Cases completed</span></div><div><strong><CountUpValue value={10} /><span>+</span></strong><span>Years of experience</span></div><div><strong><CountUpValue value={9} /><span>+</span></strong><span>Team members</span></div></div></div></section>

    <section className="home-cta wrap"><div><SectionLabel>Start a conversation</SectionLabel><h2>Let’s make the next<br />business decision <em>clearer.</em></h2></div><Link className="button" href="/appointment">Book an appointment <span aria-hidden="true">↗</span></Link></section>
  </>;
}
