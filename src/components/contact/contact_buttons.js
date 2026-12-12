import Button from "@/components/ui/button";
import { InstagramIcon, WhatsappIcon } from "@/components/ui/icons";
import { companyData } from "@/content/company_data";
import { texts } from "@/content/texts";
import { buildInstagramLink, buildWhatsappLink } from "@/lib/whatsapp_link";

// Contato direto, ao lado do formulário: WhatsApp, Instagram e região.
export default function ContactButtons() {
  return (
    <aside className="rounded-md border border-border bg-surface p-6">
      <h2 className="text-subtitle font-semibold">{texts.contact.directTitle}</h2>

      <div className="mt-6 flex flex-col gap-4">
        <Button href={buildWhatsappLink()} external icon={WhatsappIcon}>
          {texts.general.whatsapp}
        </Button>
        <Button variant="secondary" href={buildInstagramLink()} external icon={InstagramIcon}>
          {texts.general.instagram}
        </Button>
      </div>

      <p className="mt-6 text-small text-muted">{companyData.region}</p>
    </aside>
  );
}
