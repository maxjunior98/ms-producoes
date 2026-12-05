"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import { largePath } from "@/content/photo_list";
import { texts } from "@/content/texts";

const buttonStyle =
  "absolute flex h-12 w-12 items-center justify-center rounded-full bg-surface/80 text-foreground transition-colors hover:bg-surface";

const disabledStyle = "cursor-not-allowed opacity-30 hover:bg-surface/80";

// Foto ampliada do portfólio, sobre a página. Fecha pelo botão, pelo clique
// fora da foto, pela tecla Esc e pelo botão voltar do navegador.
export default function PhotoLightbox({ photos, index, onClose, onChange }) {
  const dialogRef = useRef(null);
  const closingRef = useRef(false);

  const photo = photos[index];
  const hasPrevious = index > 0;
  const hasNext = index < photos.length - 1;
  const hasNavigation = photos.length > 1;

  // Abre como janela modal: o navegador prende o foco aqui dentro e torna
  // o resto da página inerte.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  // Botão voltar: abrir a foto acrescenta uma entrada ao histórico; voltar
  // retira essa entrada e fecha a foto, sem sair da página.
  useEffect(() => {
    if (!window.history.state?.photoOpen) {
      window.history.pushState({ photoOpen: true }, "");
    }
    window.addEventListener("popstate", onClose);
    return () => window.removeEventListener("popstate", onClose);
  }, [onClose]);

  // Setas do teclado trocam de foto.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "ArrowLeft" && index > 0) {
        onChange(index - 1);
      }
      if (event.key === "ArrowRight" && index < photos.length - 1) {
        onChange(index + 1);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, photos.length, onChange]);

  // Todo fechamento passa pelo histórico: retirar a entrada dispara o
  // evento "popstate", que fecha a foto. Assim ela nunca fecha duas vezes.
  function requestClose() {
    if (closingRef.current) {
      return;
    }
    closingRef.current = true;

    if (window.history.state?.photoOpen) {
      window.history.back();
    } else {
      onClose();
    }
  }

  // Clique no fundo: o alvo é o próprio <dialog>, não a foto nem os botões.
  function handleDialogClick(event) {
    if (event.target === dialogRef.current) {
      requestClose();
    }
  }

  // A tecla Esc fecha o <dialog> por conta própria; aqui o estado acompanha.
  function handleNativeClose() {
    if (!dialogRef.current.open) {
      requestClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={photo.alt}
      onClick={handleDialogClick}
      onClose={handleNativeClose}
      className="m-0 h-screen max-h-none w-screen max-w-none items-center justify-center border-0 bg-transparent p-0 backdrop:bg-background/90 open:flex"
    >
      <Image
        key={photo.id}
        src={largePath(photo.id)}
        alt={photo.alt}
        width={photo.largeWidth}
        height={photo.largeHeight}
        className="h-auto max-h-[90vh] w-auto max-w-[90vw] object-contain"
      />

      <button
        type="button"
        aria-label={texts.portfolio.close}
        onClick={requestClose}
        className={`${buttonStyle} right-6 top-6`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {hasNavigation && (
        <>
          {/* aria-disabled em vez de disabled: o botão mantém o foco ao
              chegar na primeira ou na última foto. */}
          <button
            type="button"
            aria-label={texts.portfolio.previous}
            aria-disabled={!hasPrevious}
            onClick={() => hasPrevious && onChange(index - 1)}
            className={`${buttonStyle} left-6 top-1/2 -translate-y-1/2 ${hasPrevious ? "" : disabledStyle}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={texts.portfolio.next}
            aria-disabled={!hasNext}
            onClick={() => hasNext && onChange(index + 1)}
            className={`${buttonStyle} right-6 top-1/2 -translate-y-1/2 ${hasNext ? "" : disabledStyle}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </dialog>
  );
}
