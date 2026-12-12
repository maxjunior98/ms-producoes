import Section from "@/components/ui/section";
import { texts } from "@/content/texts";

// Seção "O que fazemos" da página Sobre: um cartão por tipo de trabalho.
export default function AboutServices() {
  return (
    <Section id="services" title={texts.about.services.title}>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
        {texts.about.services.items.map((item) => (
          <li key={item.title} className="rounded-md border border-border bg-surface p-6">
            <h3 className="text-subtitle font-semibold">{item.title}</h3>
            <p className="mt-2 text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
