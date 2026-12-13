import Hero from "@/components/home/hero";
import GallerySection from "@/components/home/gallery_section";
import ContactSection from "@/components/home/contact_section";
import AboutCompany from "@/components/home/about_company";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutCompany />
      <GallerySection />
      <ContactSection />
    </>
  );
}
