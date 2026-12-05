import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/button";
import Section from "@/components/ui/section";
import { photoList, smallPath } from "@/content/photo_list";
import { texts } from "@/content/texts";

const previewCount = 8;

// Prévia do portfólio na Home: as primeiras fotos da lista, em células
// quadradas. A proporção original de cada foto aparece na página de portfólio.
export default function PortfolioPreview() {
  const previewPhotos = photoList.slice(0, previewCount);

  if (previewPhotos.length === 0) {
    return null;
  }

  return (
    <Section id="portfolio" title={texts.home.portfolio.title}>
      <ul className="grid grid-cols-4 gap-4">
        {previewPhotos.map((photo) => (
          <li key={photo.id}>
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
