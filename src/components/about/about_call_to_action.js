import Link from "next/link";
import Button from "@/components/ui/button";
import { WhatsappIcon } from "@/components/ui/icons";
import Section from "@/components/ui/section";
import { texts } from "@/content/texts";
import { buildWhatsappLink } from "@/lib/whatsapp_link";

// Chamada final da página Sobre: WhatsApp e link para a página de contato.
export default function AboutCallToAction() {
  return (
    <Section id="contact" title={texts.about.callToAction.title}>
      <p className="max-w-3xl">{texts.about.callToAction.text}</p>

      <div className="mt-8 flex items-center gap-4">
        <Button href={buildWhatsappLink()} external icon={WhatsappIcon}>
          {texts.general.whatsapp}
        </Button>
        <Link
          href="/contact"
          className="ml-4 text-accent underline underline-offset-4 hover:no-underline"
        >
          {texts.about.callToAction.contactLink}
        </Link>
      </div>
    </Section>
  );
}
