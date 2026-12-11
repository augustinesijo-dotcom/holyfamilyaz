import { PublicPage } from "@/components/public-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <PublicPage slug="home" />
      <SiteFooter />
    </>
  );
}
