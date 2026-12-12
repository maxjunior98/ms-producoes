import Section from "@/components/ui/section";
import { texts } from "@/content/texts";

// Seção "Onde atuamos" da página Sobre.
export default function AboutRegion() {
  return (
    <Section id="region" title={texts.about.region.title}>
      <div className="flex max-w-3xl flex-col gap-4">
        {texts.about.region.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
