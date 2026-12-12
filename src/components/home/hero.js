import Image from "next/image";
import Button from "@/components/ui/button";
import { InstagramIcon, WhatsappIcon } from "@/components/ui/icons";
import Container from "@/components/ui/container";
import { companyData } from "@/content/company_data";
import { texts } from "@/content/texts";
import { buildInstagramLink, buildWhatsappLink } from "@/lib/whatsapp_link";

// Primeira tela da Home: foto em largura total, com nome, slogan e botões
// por cima. Ocupa a altura visível, descontado o cabeçalho.
export default function Hero() {
  return (
    <section className="relative flex h-[calc(100svh-var(--spacing-header))] min-h-[32rem] items-center">
      {/* Foto decorativa: o conteúdo está no texto, por isso o alt fica vazio. */}
      <Image
        src="/photos/hero.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {/* Escurece a foto para manter o contraste do texto. */}
      <div className="absolute inset-0 bg-background/60" />

      <Container className="relative">
        <h1 className="text-page-title font-semibold">{companyData.name}</h1>
        <p className="mt-4 max-w-2xl text-subtitle">{texts.home.slogan}</p>

        <div className="mt-8 flex gap-4">
          <Button href={buildWhatsappLink()} external icon={WhatsappIcon}>
            {texts.general.whatsapp}
          </Button>
          <Button variant="secondary" href={buildInstagramLink()} external icon={InstagramIcon}>
            {texts.general.instagram}
          </Button>
        </div>
      </Container>
    </section>
  );
}
