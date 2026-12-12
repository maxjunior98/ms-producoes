import Link from "next/link";
import NavigationMenu from "@/components/layout/navigation_menu";
import Button from "@/components/ui/button";
import { WhatsappIcon } from "@/components/ui/icons";
import Container from "@/components/ui/container";
import { companyData } from "@/content/company_data";
import { texts } from "@/content/texts";
import { buildWhatsappLink } from "@/lib/whatsapp_link";

// Cabeçalho comum a todas as páginas, fixo no topo ao rolar.
// O nome em texto ocupa o lugar da logo, que ainda não existe.
export default function Header() {
  return (
    <header className="sticky top-0 z-40 h-header border-b border-border bg-surface">
      <Container className="flex h-full items-center justify-between gap-8">
        <Link href="/" className="text-subtitle font-semibold">
          {companyData.name}
        </Link>

        <div className="flex items-center gap-8">
          <NavigationMenu />
          <Button href={buildWhatsappLink()} external icon={WhatsappIcon} className="h-10">
            {texts.general.whatsapp}
          </Button>
        </div>
      </Container>
    </header>
  );
}
