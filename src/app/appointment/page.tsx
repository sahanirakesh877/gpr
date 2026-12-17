import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { SectionLabel } from "@/components/section-label";
export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Request a conversation with GPR Accountants about accounting, taxation or business advice for your business.",
  alternates: { canonical: "/appointment" },
  openGraph: { title: "Book an Appointment | GPR Accountants", description: "Request a conversation with GPR Accountants about accounting, taxation or business advice.", url: "/appointment" },
};
export default function AppointmentPage() { return <section className="appointment-page wrap"><div className="appointment-intro"><SectionLabel><CalendarDays size={15} /> Book an appointment</SectionLabel><h1>Pick up the <em>conversation.</em></h1><p>Share a few details about what you’d like to discuss and GPR Accountants can follow up to arrange a time.</p><div className="booking-note"><span>01</span><p>Send a request. We’ll follow up to coordinate a suitable time.</p></div><p className="source-note">This is an enquiry form, not a live appointment calendar. The source website did not show available booking slots during review.</p></div><div className="appointment-form"><h2>Appointment enquiry</h2><LeadForm appointment /></div></section>; }
