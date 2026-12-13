import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/layout/mobile_menu";
import NavigationMenu from "@/components/layout/navigation_menu";
import Button from "@/components/ui/button";
import { WhatsappIcon } from "@/components/ui/icons";
import Container from "@/components/ui/container";
import { companyData } from "@/content/company_data";
import { texts } from "@/content/texts";
import { buildWhatsappLink } from "@/lib/whatsapp_link";

// Cabeçalho comum a todas as páginas, fixo no topo ao rolar.
// A logo (public/logo_inline.png) é a versão de fundo transparente e sem
// margens de public/ms-producoes-logo-inline.png; o nome da empresa vai no
// texto alternativo.
// No celular e no tablet, o menu fica atrás de um botão; a partir de
// notebook, aparece em linha, com o botão de WhatsApp.
export default function Header() {
  return (
    <header className="sticky top-0 z-40 h-header border-b border-border bg-surface">
      <Container className="flex h-full items-center justify-between gap-4 lg:gap-8">
        <Link href="/" className="flex min-h-11 shrink-0 items-center">
          <Image
            src="/logo_inline.png"
            alt={companyData.name}
            width={826}
            height={96}
            priority
            className="h-6 w-auto sm:h-7 lg:h-8"
          />
        </Link>

        <MobileMenu />

        <div className="hidden items-center gap-8 lg:flex">
          <NavigationMenu />
          <Button href={buildWhatsappLink()} external icon={WhatsappIcon} size="compact">
            {texts.general.whatsapp}
          </Button>
        </div>
      </Container>
    </header>
  );
}
