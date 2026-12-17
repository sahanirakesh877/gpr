import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { TaxReturnForm } from "@/components/tax-return-form";
import { SectionLabel } from "@/components/section-label";
export const metadata: Metadata = {
  title: "Individual Tax Return Form",
  description: "Preview the individual tax return form fields used by GPR Accountants.",
  alternates: { canonical: "/tax-form" },
  robots: { index: false, follow: true },
};
export default function TaxFormPage() { return <><section className="simple-hero wrap"><SectionLabel>Tax form</SectionLabel><h1>Individual tax <em>return details.</em></h1><p>The reference site provides an individual tax return form. This frontend version reflects its sections and fields for review only.</p><div className="sensitive-notice"><ShieldAlert /> <span>This demonstration does not securely submit or store personal information. Do not enter real tax or identity details.</span></div></section><section className="tax-form-wrap wrap"><TaxReturnForm /></section></>; }
