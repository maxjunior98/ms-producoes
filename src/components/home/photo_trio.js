import Image from "next/image";
import { smallPath } from "@/content/photo_list";

// Bloco de três fotos da Home: a primeira ocupa a linha inteira e as outras
// duas ficam lado a lado embaixo. As fotos são cortadas para preencher o
// espaço; a proporção original aparece na galeria.
// `priority` carrega as fotos de imediato (usado na abertura, que é a
// primeira coisa que o visitante vê); sem ele, carregam ao se aproximar.
export default function PhotoTrio({ photos, priority = false }) {
  const shownPhotos = photos.slice(0, 3);

  if (shownPhotos.length === 0) {
    return null;
  }

  return (
    <ul className="grid grid-cols-2 gap-2 sm:gap-4">
      {shownPhotos.map((photo, index) => (
        <li key={photo.id} className={index === 0 ? "col-span-2" : undefined}>
          <Image
            src={smallPath(photo.id)}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={index === 0 ? "(min-width: 64rem) 40vw, 100vw" : "(min-width: 64rem) 20vw, 50vw"}
            priority={priority}
            className={`w-full rounded-md object-cover ${index === 0 ? "aspect-[3/2]" : "aspect-square"}`}
          />
        </li>
      ))}
    </ul>
  );
}
