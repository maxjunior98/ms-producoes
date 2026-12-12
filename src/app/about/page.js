import AboutCallToAction from "@/components/about/about_call_to_action";
import AboutProcess from "@/components/about/about_process";
import AboutRegion from "@/components/about/about_region";
import AboutServices from "@/components/about/about_services";
import Container from "@/components/ui/container";
import { texts } from "@/content/texts";

export const metadata = {
  title: texts.metadata.about.title,
  description: texts.metadata.about.description,
};

// Página Sobre: o que a empresa faz, como trabalha e onde atende.
export default function About() {
  return (
    <>
      <Container className="pt-section">
        <h1 className="text-page-title font-semibold">{texts.about.title}</h1>
        <p className="mt-4 max-w-3xl text-subtitle text-muted">{texts.about.support}</p>
      </Container>

      <AboutServices />
      <AboutProcess />
      <AboutRegion />
      <AboutCallToAction />
    </>
  );
}
