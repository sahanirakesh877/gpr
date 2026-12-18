import serviceData from "./services.json";

export const site = {
  name: "GPR Accountants",
  description: "Accountants and business advisors supporting Melbourne small and medium businesses.",
  phone: "+61 416 807 146",
  phoneHref: "+61416807146",
  email: "info@gpraccountants.com.au",
  address: "Office 8, 95 Bell Street, Coburg VIC 3058, Australia",
  copyright: "Copyright 2026. All rights reserved.",
  mission: "Our mission is to support clients in reaching their goals and strategically growing, protecting, and optimizing their wealth in an ever-evolving economic landscape.",
  vision: "We provide perfect solution for all business advisory, accounting and taxation services. To continue to grow our quality client base and be the preferred accounting, taxation, business advisory and financial management advisory firm. Simplifying income tax and providing the best possible personalized accounting and taxation service and advice with professional and timely manner. We will assist all our clients to achieve their goals as well as grow, protect and maximize their wealth in today’s challenging economic environment.",
  introduction: "GPR Accountants is more than just an accounting firm — we’re your dedicated business growth partner. With deep local knowledge and years of expertise, we work closely with Melbourne businesses to simplify the complex and make confident decisions with clarity.",
  homeLead: "At GPR Accountants, we help businesses grow smarter — with tailored financial strategies, proactive accounting advice, and hands-on business consulting designed to unlock long-term success.",
};

export type Service = (typeof serviceData)[number];
export const services: Service[] = serviceData;

export const industries = ["Medical practitioners and specialists", "Building and construction", "Service stations", "Education providers"];
export const locations = [
  { name: "Melbourne", address: "Office 8, 95 Bell Street, Coburg VIC 3058", phone: "+61 416 807 146" },
  { name: "Tasmania", address: "79 Crosby Road, Rosetta TAS 7010", phone: "+61 416 807 146" },
  { name: "Nepal", address: "9 Devnagar Margha, Nagarjun Municipality, Kathmandu", phone: "+61 416 807 146" },
  { name: "Darwin", address: "15/16 Charlton Ct, Woolner NT 0810", phone: "+61 416 807 146" },
];

export const clientSectors = ["Agriculture and farming", "Community and religious based organizations", "Engineering services", "Facility services", "Finance brokers", "Foreign companies", "Hairdressing", "High net worth individuals", "Import/export", "Lawyers and professionals", "Manufacturing and wholesaling", "Migration and education", "Not-for-profit organizations", "Transport and logistics", "Travel and tourism", "Hospitality"];
