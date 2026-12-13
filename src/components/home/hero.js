import Image from "next/image";
import PhotoTrio from "@/components/home/photo_trio";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import { InstagramIcon, WhatsappIcon } from "@/components/ui/icons";
import { companyData } from "@/content/company_data";
import { findPhotos, heroPhotoIds } from "@/content/home_photos";
import { texts } from "@/content/texts";
import { buildInstagramLink, buildWhatsappLink } from "@/lib/whatsapp_link";

// Primeira tela da Home: logo, slogan e botões, com três fotos. No celular
// e no tablet, as fotos ficam abaixo do texto; a partir de notebook, ao lado.
// Ocupa pelo menos a altura visível, descontado o cabeçalho.
export default function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-var(--spacing-header))] items-center py-12">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          {/* A logo é o título da página: o nome da empresa vai no texto
              alternativo, para leitores de tela e buscadores. */}
          <h1>
            <Image
              src="/logo_inline.png"
              alt={companyData.name}
              width={826}
              height={96}
              priority
              className="h-auto w-full max-w-xs sm:max-w-sm lg:max-w-md"
            />
          </h1>
          <p className="mt-6 max-w-2xl text-subtitle">{texts.home.slogan}</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href={buildWhatsappLink()} external icon={WhatsappIcon}>
              {texts.general.whatsapp}
            </Button>
            <Button variant="secondary" href={buildInstagramLink()} external icon={InstagramIcon}>
              {texts.general.instagram}
            </Button>
          </div>
        </div>

        <PhotoTrio photos={findPhotos(heroPhotoIds)} priority />
      </Container>
    </section>
  );
}
