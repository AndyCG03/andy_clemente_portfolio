import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case/CaseStudy";
import { caseBySlug, cases } from "@/content/cases";
import { caseMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/es/proyectos/[slug]">): Promise<Metadata> {
  const item = caseBySlug((await params).slug);
  return item ? caseMetadata("es", item) : {};
}

export default async function Page({ params }: PageProps<"/es/proyectos/[slug]">) {
  const item = caseBySlug((await params).slug);
  if (!item) notFound();
  return <CaseStudy locale="es" item={item} />;
}
