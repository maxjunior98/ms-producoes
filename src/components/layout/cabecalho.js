import Link from "next/link";
import MenuNavegacao from "@/components/layout/menu_navegacao";
import Botao from "@/components/ui/botao";
import Container from "@/components/ui/container";
import { dadosEmpresa } from "@/content/dados_empresa";
import { textos } from "@/content/textos";
import { montarLinkWhatsapp } from "@/lib/link_whatsapp";

// Cabeçalho comum a todas as páginas, fixo no topo ao rolar.
// O nome em texto ocupa o lugar da logo, que ainda não existe.
export default function Cabecalho() {
  return (
    <header className="sticky top-0 z-40 h-cabecalho border-b border-borda bg-superficie">
      <Container className="flex h-full items-center justify-between gap-8">
        <Link href="/" className="text-subtitulo font-semibold">
          {dadosEmpresa.nome}
        </Link>

        <div className="flex items-center gap-8">
          <MenuNavegacao />
          <Botao href={montarLinkWhatsapp()} externo className="h-10">
            {textos.geral.whatsapp}
          </Botao>
        </div>
      </Container>
    </header>
  );
}
