import Hero from "@/components/home/hero";
import PortfolioPreview from "@/components/home/portfolio_preview";
import ContactSection from "@/components/home/contact_section";
import AboutCompany from "@/components/home/about_company";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutCompany />
      <PortfolioPreview />
      <ContactSection />
    </>
  );
}
