import Link from "next/link";
import PhotoTrio from "@/components/home/photo_trio";
import Button from "@/components/ui/button";
import Section from "@/components/ui/section";
import { aboutPhotoIds, findPhotos } from "@/content/home_photos";
import { texts } from "@/content/texts";

// Resumo "Sobre a empresa" da Home, com link para a página Sobre, três
// fotos e, abaixo delas, o botão que leva à galeria. No celular e no tablet,
// as fotos ficam abaixo do texto; a partir de notebook, ao lado.
export default function AboutCompany() {
  return (
    <Section id="about" title={texts.home.about.title}>
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="max-w-3xl space-y-4">
            {texts.home.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-4">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 hover:no-underline"
            >
              {texts.home.about.link}
            </Link>
          </p>
        </div>

        <div>
          <PhotoTrio photos={findPhotos(aboutPhotoIds)} />
          <Button href="/gallery" className="mt-6 w-full sm:w-auto">
            {texts.home.gallery.button}
          </Button>
        </div>
      </div>
    </Section>
  );
}
