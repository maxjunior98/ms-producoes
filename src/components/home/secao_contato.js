import Link from "next/link";
import Botao from "@/components/ui/botao";
import Secao from "@/components/ui/secao";
import { textos } from "@/content/textos";
import { montarLinkInstagram, montarLinkWhatsapp } from "@/lib/link_whatsapp";

// Seção de contato da Home: botões diretos e link para a página de contato.
export default function SecaoContato() {
  return (
    <Secao id="contato" titulo={textos.home.contato.titulo}>
      <p className="max-w-3xl">{textos.home.contato.chamada}</p>

      <div className="mt-8 flex items-center gap-4">
        <Botao href={montarLinkWhatsapp()} externo>
          {textos.geral.whatsapp}
        </Botao>
        <Botao variante="secundario" href={montarLinkInstagram()} externo>
          {textos.geral.instagram}
        </Botao>
        <Link
          href="/contato"
          className="ml-4 text-destaque underline underline-offset-4 hover:no-underline"
        >
          {textos.home.contato.link}
        </Link>
      </div>
    </Secao>
  );
}
