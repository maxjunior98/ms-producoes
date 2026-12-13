import Link from "next/link";
import PhotoTrio from "@/components/home/photo_trio";
import Section from "@/components/ui/section";
import { aboutPhotoIds, findPhotos } from "@/content/home_photos";
import { texts } from "@/content/texts";

// Resumo "Sobre a empresa" da Home, com link para a página Sobre e três
// fotos. No celular e no tablet, as fotos ficam abaixo do texto; a partir
// de notebook, ao lado.
export default function AboutCompany() {
  return (
    <Section id="about" title={texts.home.about.title}>
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="max-w-3xl">{texts.home.about.summary}</p>
          <p className="mt-4">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 hover:no-underline"
            >
              {texts.home.about.link}
            </Link>
          </p>
        </div>

        <PhotoTrio photos={findPhotos(aboutPhotoIds)} />
      </div>
    </Section>
  );
}
