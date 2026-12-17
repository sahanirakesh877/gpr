import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { services } from "@/content/site";

type Props = { params: Promise<{ service: string }> };
const aliases: Record<string, string> = {
  "tax-planning": "pro-active-tax",
  "financial-reporting": "ndis-plan-management",
};

export function generateStaticParams() {
  return [...services.map(({ slug }) => ({ service: slug })), ...Object.keys(aliases).map(service => ({ service }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const resolvedSlug = aliases[slug] ?? slug;
  const service = services.find(item => item.slug === resolvedSlug);
  return service ? {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services#${service.slug}` },
    robots: { index: false, follow: true },
  } : { robots: { index: false, follow: false } };
}

export default async function ServiceRedirect({ params }: Props) {
  const { service: slug } = await params;
  const resolvedSlug = aliases[slug] ?? slug;
  const service = services.find(item => item.slug === resolvedSlug);
  if (!service) notFound();
  redirect(`/services#${service.slug}`);
}
