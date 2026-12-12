import Link from "next/link";
import Section from "@/components/ui/section";
import { texts } from "@/content/texts";

// Resumo "Sobre a empresa" da Home, com link para a página Sobre.
export default function AboutCompany() {
  return (
    <Section id="about" title={texts.home.about.title}>
      <p className="max-w-3xl">{texts.home.about.summary}</p>
      <p className="mt-6">
        <Link
          href="/about"
          className="text-accent underline underline-offset-4 hover:no-underline"
        >
          {texts.home.about.link}
        </Link>
      </p>
    </Section>
  );
}
