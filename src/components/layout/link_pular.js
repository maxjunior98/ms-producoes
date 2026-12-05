import { textos } from "@/content/textos";

// Primeiro link da página: aparece só ao receber foco pelo teclado
// e leva direto ao conteúdo, pulando o cabeçalho.
export default function LinkPular() {
  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-destaque focus:px-4 focus:py-2 focus:text-sobre-destaque"
    >
      {textos.geral.pularConteudo}
    </a>
  );
}
