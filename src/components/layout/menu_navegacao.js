"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { textos } from "@/content/textos";

// "Sobre" é uma seção da Home, não uma página; por isso nunca fica marcado.
const itensMenu = [
  { rotulo: textos.menu.inicio, destino: "/", marcavel: true },
  { rotulo: textos.menu.sobre, destino: "/#sobre", marcavel: false },
  { rotulo: textos.menu.portfolio, destino: "/portfolio", marcavel: true },
  { rotulo: textos.menu.contato, destino: "/contato", marcavel: true },
];

// Menu principal. Roda no navegador só para destacar o item da página atual.
export default function MenuNavegacao() {
  const caminhoAtual = usePathname();

  return (
    <nav aria-label={textos.menu.rotulo}>
      <ul className="flex items-center gap-8">
        {itensMenu.map((item) => {
          const atual = item.marcavel && caminhoAtual === item.destino;

          return (
            <li key={item.destino}>
              <Link
                href={item.destino}
                aria-current={atual ? "page" : undefined}
                className={`text-corrido transition-colors hover:text-texto ${
                  atual ? "font-medium text-texto" : "text-texto-secundario"
                }`}
              >
                {item.rotulo}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
