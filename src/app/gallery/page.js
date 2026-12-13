import PhotoGallery from "@/components/gallery/photo_gallery";
import Container from "@/components/ui/container";
import { photoList } from "@/content/photo_list";
import { texts } from "@/content/texts";

export const metadata = {
  title: texts.metadata.gallery.title,
  description: texts.metadata.gallery.description,
};

// Página da galeria: todas as fotos da lista, em uma grade única.
export default function Gallery() {
  return (
    <Container className="py-section">
      <h1 className="text-page-title font-semibold">{texts.gallery.title}</h1>
      <p className="mt-4 max-w-2xl text-subtitle text-muted">{texts.gallery.support}</p>

      <div className="mt-8 lg:mt-12">
        <PhotoGallery photos={photoList} />
      </div>
    </Container>
  );
}
