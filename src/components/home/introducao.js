import Image from "next/image";
import Botao from "@/components/ui/botao";
import Container from "@/components/ui/container";
import { dadosEmpresa } from "@/content/dados_empresa";
import { textos } from "@/content/textos";
import { montarLinkInstagram, montarLinkWhatsapp } from "@/lib/link_whatsapp";

// Primeira tela da Home: foto em largura total, com nome, slogan e botões
// por cima. Ocupa a altura visível, descontado o cabeçalho.
export default function Introducao() {
  return (
    <section className="relative flex h-[calc(100svh-var(--spacing-cabecalho))] min-h-[32rem] items-center">
      {/* Foto decorativa: o conteúdo está no texto, por isso o alt fica vazio. */}
      <Image
        src="/fotos/introducao.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {/* Escurece a foto para manter o contraste do texto. */}
      <div className="absolute inset-0 bg-fundo/60" />

      <Container className="relative">
        <h1 className="text-titulo-pagina font-semibold">{dadosEmpresa.nome}</h1>
        <p className="mt-4 max-w-2xl text-subtitulo">{textos.home.slogan}</p>

        <div className="mt-8 flex gap-4">
          <Botao href={montarLinkWhatsapp()} externo>
            {textos.geral.whatsapp}
          </Botao>
          <Botao variante="secundario" href={montarLinkInstagram()} externo>
            {textos.geral.instagram}
          </Botao>
        </div>
      </Container>
    </section>
  );
}
