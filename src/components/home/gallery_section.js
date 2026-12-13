import Button from "@/components/ui/button";
import Section from "@/components/ui/section";
import { texts } from "@/content/texts";

// Seção da galeria na Home: só o título e o botão que leva à página da
// galeria. No celular, o botão ocupa a largura toda.
export default function GallerySection() {
  return (
    <Section id="gallery" title={texts.home.gallery.title}>
      <Button href="/gallery" className="w-full sm:w-auto">
        {texts.home.gallery.button}
      </Button>
    </Section>
  );
}
