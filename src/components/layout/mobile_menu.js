"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menuItems } from "@/components/layout/menu_items";
import Button from "@/components/ui/button";
import { CloseIcon, MenuIcon, WhatsappIcon } from "@/components/ui/icons";
import { texts } from "@/content/texts";
import { buildWhatsappLink } from "@/lib/whatsapp_link";

// Largura a partir da qual o menu em linha substitui este (prefixo `lg`).
const wideScreenQuery = "(min-width: 64rem)";

// Menu do celular e do tablet: um botão que abre um painel abaixo do
// cabeçalho. É um <details>, que abre e fecha mesmo sem JavaScript; o
// código abaixo só acrescenta o fechamento automático e a trava de rolagem.
export default function MobileMenu() {
  const currentPath = usePathname();
  const detailsRef = useRef(null);
  const summaryRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  // Fecha pelo próprio <details>; o evento "toggle" atualiza o estado.
  function closeMenu() {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  }

  // Fecha ao mudar de página.
  useEffect(() => {
    closeMenu();
  }, [currentPath]);

  // Enquanto aberto: a página ao fundo não rola, Esc fecha e devolve o foco
  // ao botão, e passar para uma tela larga fecha o painel.
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeMenu();
        summaryRef.current?.focus();
      }
    }

    const wideScreen = window.matchMedia(wideScreenQuery);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    wideScreen.addEventListener("change", closeMenu);

    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      wideScreen.removeEventListener("change", closeMenu);
    };
  }, [isOpen]);

  return (
    <details
      ref={detailsRef}
      onToggle={(event) => setIsOpen(event.currentTarget.open)}
      className="group lg:hidden"
    >
      <summary
        ref={summaryRef}
        className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-md text-foreground hover:bg-foreground/10 [&::-webkit-details-marker]:hidden"
      >
        <MenuIcon className="h-6 w-6 group-open:hidden" />
        <CloseIcon className="hidden h-6 w-6 group-open:block" />
        <span className="sr-only group-open:hidden">{texts.menu.open}</span>
        <span className="sr-only hidden group-open:inline">{texts.menu.close}</span>
      </summary>

      <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto border-b border-border bg-surface px-4 pb-6 pt-2 sm:px-6">
        <nav aria-label={texts.menu.label}>
          <ul className="flex flex-col">
            {menuItems.map((item) => {
              const isCurrent = currentPath === item.href;

              return (
                <li key={item.href} className="border-b border-border">
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={closeMenu}
                    className={`flex min-h-12 items-center text-body transition-colors hover:text-foreground ${
                      isCurrent ? "font-medium text-foreground" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Button
          href={buildWhatsappLink()}
          external
          icon={WhatsappIcon}
          className="mt-6 w-full"
        >
          {texts.general.whatsapp}
        </Button>
      </div>
    </details>
  );
}
