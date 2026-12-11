import { notFound } from "next/navigation";
import { PublicPage } from "@/components/public-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PAGE_SLUGS, type PageSlug } from "@/lib/content";

export function generateStaticParams() {
  return PAGE_SLUGS.filter((slug) => slug !== "home").map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!PAGE_SLUGS.includes(slug as PageSlug) || slug === "home") notFound();
  return (
    <>
      <SiteHeader />
      <PublicPage slug={slug as PageSlug} />
      <SiteFooter />
    </>
  );
}
