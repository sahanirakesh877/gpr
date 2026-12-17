"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({ name: z.string().min(2, "Please enter your name."), email: z.email("Enter a valid email address."), phone: z.string().optional(), message: z.string().min(10, "Please add a little more detail.") });
type Values = z.infer<typeof schema>;

export function LeadForm({ appointment = false }: { appointment?: boolean }) {
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful } } = useForm<Values>({ resolver: zodResolver(schema) });
  const submit = () => undefined;
  return <form className="lead-form" onSubmit={handleSubmit(submit)} noValidate>
    <div className="form-row"><label>Your name<input autoComplete="name" {...register("name")} aria-invalid={!!errors.name} />{errors.name && <small role="alert">{errors.name.message}</small>}</label><label>Email address<input type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />{errors.email && <small role="alert">{errors.email.message}</small>}</label></div>
    <div className="form-row"><label>Phone number <span className="optional">Optional</span><input type="tel" autoComplete="tel" {...register("phone")} /></label>{appointment ? <label>What would you like to discuss?<select defaultValue=""><option value="" disabled>Select a topic</option><option>Accounting &amp; taxation</option><option>Business consulting</option><option>Tax planning</option><option>Company secretarial</option><option>Other enquiry</option></select></label> : <label>Enquiry type<select defaultValue=""><option value="" disabled>Select a topic</option><option>Accounting &amp; taxation</option><option>Business consulting</option><option>Tax planning</option><option>Company secretarial</option><option>Other enquiry</option></select></label>}</div>
    <label>How can we help?<textarea rows={5} {...register("message")} aria-invalid={!!errors.message} placeholder="Tell us briefly what you’d like help with." />{errors.message && <small role="alert">{errors.message.message}</small>}</label>
    <button className="button" type="submit">{appointment ? "Request an appointment" : "Send enquiry"}<span aria-hidden="true">↗</span></button>
    <p className="form-note" role={isSubmitSuccessful ? "status" : undefined}>{isSubmitSuccessful ? "This form is a frontend demonstration. Your details have not been sent. Please call or email GPR Accountants to get in touch." : "Frontend demonstration only. Your details will not be sent or stored. Please call or email us directly to get in touch."}</p>
  </form>;
}
