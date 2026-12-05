import Section from "@/components/ui/section";
import { texts } from "@/content/texts";

// Seção "Sobre a empresa" da Home. É o destino do item "Sobre" do menu.
export default function AboutCompany() {
  return (
    <Section id="sobre" title={texts.home.about.title}>
      <div className="flex max-w-3xl flex-col gap-4">
        {texts.home.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
