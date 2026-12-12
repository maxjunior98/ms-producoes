import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/button";
import Section from "@/components/ui/section";
import { photoList, smallPath } from "@/content/photo_list";
import { texts } from "@/content/texts";

const previewCount = 8;
const tabletCount = 6;

// Prévia do portfólio na Home: as primeiras fotos da lista, em células
// quadradas. A proporção original de cada foto aparece na página de portfólio.
// Colunas: 2 no celular, 3 no tablet e 4 a partir de notebook. No tablet, as
// duas últimas fotos ficam escondidas, para a grade fechar em duas linhas.
export default function PortfolioPreview() {
  const previewPhotos = photoList.slice(0, previewCount);

  if (previewPhotos.length === 0) {
    return null;
  }

  return (
    <Section id="portfolio" title={texts.home.portfolio.title}>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {previewPhotos.map((photo, index) => (
          <li key={photo.id} className={index >= tabletCount ? "sm:max-lg:hidden" : undefined}>
            <Link href="/portfolio" className="block overflow-hidden rounded-md">
              <Image
                src={smallPath(photo.id)}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className="aspect-square w-full object-cover transition-opacity hover:opacity-85"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button href="/portfolio">{texts.home.portfolio.button}</Button>
      </div>
    </Section>
  );
}
