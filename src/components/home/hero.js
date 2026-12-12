import { getImageProps } from "next/image";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import { InstagramIcon, WhatsappIcon } from "@/components/ui/icons";
import { companyData } from "@/content/company_data";
import { texts } from "@/content/texts";
import { buildInstagramLink, buildWhatsappLink } from "@/lib/whatsapp_link";

// Largura até a qual a foto em pé é usada (abaixo do prefixo `sm`).
const mobileQuery = "(max-width: 639px)";

// Primeira tela da Home: foto em largura total, com nome, slogan e botões
// por cima. Ocupa a altura visível, descontado o cabeçalho.
export default function Hero() {
  // Duas versões da mesma foto: em pé para o celular e deitada para as
  // outras telas. O navegador baixa só a que vai usar. A foto é decorativa
  // (o conteúdo está no texto), por isso o alt fica vazio.
  const { props: imageProps } = getImageProps({
    src: "/photos/hero.jpg",
    alt: "",
    fill: true,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
    className: "object-cover",
  });

  return (
    <section className="relative flex min-h-[calc(100svh-var(--spacing-header))] items-center py-12">
      <picture>
        <source media={mobileQuery} srcSet="/photos/hero_mobile.jpg" />
        <img {...imageProps} alt="" />
      </picture>
      {/* Escurece a foto para manter o contraste do texto. */}
      <div className="absolute inset-0 bg-background/60" />

      <Container className="relative">
        <h1 className="text-page-title font-semibold">{companyData.name}</h1>
        <p className="mt-4 max-w-2xl text-subtitle">{texts.home.slogan}</p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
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
