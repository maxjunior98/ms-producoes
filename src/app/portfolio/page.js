import PhotoGallery from "@/components/portfolio/photo_gallery";
import Container from "@/components/ui/container";
import { photoList } from "@/content/photo_list";
import { texts } from "@/content/texts";

export const metadata = {
  title: texts.metadata.portfolio.title,
  description: texts.metadata.portfolio.description,
};

// Página de portfólio: todas as fotos da lista, em uma grade única.
export default function Portfolio() {
  return (
    <Container className="py-section">
      <h1 className="text-page-title font-semibold">{texts.portfolio.title}</h1>
      <p className="mt-4 max-w-2xl text-subtitle text-muted">{texts.portfolio.support}</p>

      <div className="mt-8 lg:mt-12">
        <PhotoGallery photos={photoList} />
      </div>
    </Container>
  );
}
