"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/ui/icons";
import { largePath } from "@/content/photo_list";
import { texts } from "@/content/texts";

const buttonStyle =
  "absolute flex h-12 w-12 items-center justify-center rounded-full bg-surface/80 text-foreground transition-colors hover:bg-surface";

const sideStyle = "bottom-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2";

const disabledStyle = "cursor-not-allowed opacity-30 hover:bg-surface/80";

// Deslocamento mínimo do dedo, em pixels, para o gesto trocar de foto.
const swipeThreshold = 50;

// Foto ampliada do portfólio, sobre a página. Fecha pelo botão, pelo clique
// fora da foto, pela tecla Esc e pelo botão voltar do navegador. Troca de
// foto pelos botões, pelas setas do teclado e, no toque, arrastando para os
// lados.
export default function PhotoLightbox({ photos, index, onClose, onChange }) {
  const dialogRef = useRef(null);
  const closingRef = useRef(false);
  const touchStartRef = useRef(null);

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

  // Gesto de arrastar, só para toque. Guarda onde o dedo encostou...
  function handlePointerDown(event) {
    touchStartRef.current =
      event.pointerType === "touch" ? { x: event.clientX, y: event.clientY } : null;
  }

  // ...e, ao soltar, troca de foto se o movimento foi para o lado e passou
  // do mínimo. Toque sem arrasto e movimento vertical não fazem nada.
  function handlePointerUp(event) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) {
      return;
    }

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < swipeThreshold || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0 && hasNext) {
      onChange(index + 1);
    }
    if (deltaX > 0 && hasPrevious) {
      onChange(index - 1);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={photo.alt}
      onClick={handleDialogClick}
      onClose={handleNativeClose}
      className="m-0 h-dvh max-h-none w-screen max-w-none items-center justify-center border-0 bg-transparent p-0 backdrop:bg-background/90 open:flex"
    >
      <Image
        key={photo.id}
        src={largePath(photo.id)}
        alt={photo.alt}
        width={photo.largeWidth}
        height={photo.largeHeight}
        draggable={false}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          touchStartRef.current = null;
        }}
        // No celular, a foto usa toda a largura e deixa livre a faixa dos
        // botões, em cima e embaixo. touch-pan-y e touch-pinch-zoom: o
        // navegador cuida do zoom com dois dedos e deixa o arrasto lateral
        // para o gesto acima.
        className="h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full touch-pan-y touch-pinch-zoom select-none object-contain sm:max-h-[90dvh] sm:max-w-[90vw]"
      />

      <button
        type="button"
        aria-label={texts.portfolio.close}
        onClick={requestClose}
        className={`${buttonStyle} right-4 top-4 sm:right-6 sm:top-6`}
      >
        <CloseIcon className="h-6 w-6" />
      </button>

      {hasNavigation && (
        <>
          {/* aria-disabled em vez de disabled: o botão mantém o foco ao
              chegar na primeira ou na última foto. No celular, os dois
              ficam embaixo, para não cobrir a foto; nas outras telas, nas
              laterais. */}
          <button
            type="button"
            aria-label={texts.portfolio.previous}
            aria-disabled={!hasPrevious}
            onClick={() => hasPrevious && onChange(index - 1)}
            className={`${buttonStyle} ${sideStyle} left-4 sm:left-6 ${hasPrevious ? "" : disabledStyle}`}
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label={texts.portfolio.next}
            aria-disabled={!hasNext}
            onClick={() => hasNext && onChange(index + 1)}
            className={`${buttonStyle} ${sideStyle} right-4 sm:right-6 ${hasNext ? "" : disabledStyle}`}
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </>
      )}
    </dialog>
  );
}
