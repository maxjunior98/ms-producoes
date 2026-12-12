"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Button from "@/components/ui/button";
import { WhatsappIcon } from "@/components/ui/icons";
import PhotoLightbox from "@/components/portfolio/photo_lightbox";
import { largePath, smallPath } from "@/content/photo_list";
import { texts } from "@/content/texts";
import { buildWhatsappLink } from "@/lib/whatsapp_link";

// Grade de fotos do portfólio. As fotos são distribuídas em colunas e
// mantêm a proporção original. O clique amplia a foto sobre a página.
export default function PhotoGallery({ photos }) {
  const [openIndex, setOpenIndex] = useState(null);
  const openerRef = useRef(null);
  const isOpen = openIndex !== null;

  const closePhoto = useCallback(() => setOpenIndex(null), []);

  // Com a foto aberta, a página ao fundo não rola. Ao fechar, o foco volta
  // para a foto que foi clicada.
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  function handlePhotoClick(event, index) {
    // Clique com Ctrl, Shift ou botão do meio abre o arquivo em outra aba,
    // como qualquer link.
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }

    event.preventDefault();
    openerRef.current = event.currentTarget;
    setOpenIndex(index);
  }

  if (photos.length === 0) {
    return (
      <div>
        <p className="text-subtitle text-muted">{texts.portfolio.empty}</p>
        <div className="mt-8">
          <Button href={buildWhatsappLink()} external icon={WhatsappIcon}>
            {texts.general.whatsapp}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 2xl:columns-4">
        {photos.map((photo, index) => (
          <li key={photo.id} className="mb-4 break-inside-avoid">
            {/* Sem JavaScript, o link abre o arquivo grande direto. */}
            <a
              href={largePath(photo.id)}
              aria-label={`${texts.portfolio.openPhoto}: ${photo.alt}`}
              onClick={(event) => handlePhotoClick(event, index)}
              className="block overflow-hidden rounded-md"
            >
              <Image
                src={smallPath(photo.id)}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className="h-auto w-full transition-opacity hover:opacity-85"
              />
            </a>
          </li>
        ))}
      </ul>

      {isOpen && (
        <PhotoLightbox
          photos={photos}
          index={openIndex}
          onClose={closePhoto}
          onChange={setOpenIndex}
        />
      )}
    </>
  );
}
