import Link from "next/link";
import Button from "@/components/ui/button";
import { InstagramIcon, WhatsappIcon } from "@/components/ui/icons";
import Section from "@/components/ui/section";
import { texts } from "@/content/texts";
import { buildInstagramLink, buildWhatsappLink } from "@/lib/whatsapp_link";

// Seção de contato da Home: botões diretos e link para a página de contato.
export default function ContactSection() {
  return (
    <Section id="contact" title={texts.home.contact.title}>
      <p className="max-w-3xl">{texts.home.contact.callToAction}</p>

      <div className="mt-8 flex items-center gap-4">
        <Button href={buildWhatsappLink()} external icon={WhatsappIcon}>
          {texts.general.whatsapp}
        </Button>
        <Button variant="secondary" href={buildInstagramLink()} external icon={InstagramIcon}>
          {texts.general.instagram}
        </Button>
        <Link
          href="/contact"
          className="ml-4 text-accent underline underline-offset-4 hover:no-underline"
        >
          {texts.home.contact.link}
        </Link>
      </div>
    </Section>
  );
}
