import Botao from "@/components/ui/botao";
import Campo from "@/components/ui/campo";
import Container from "@/components/ui/container";
import Secao from "@/components/ui/secao";

// Página temporária para conferir os padrões da T008. Deve ser removida.
export const metadata = { title: "Demonstração de estilos", robots: { index: false } };

const cores = [
  ["fundo", "bg-fundo"],
  ["superficie", "bg-superficie"],
  ["borda", "bg-borda"],
  ["texto", "bg-texto"],
  ["texto-secundario", "bg-texto-secundario"],
  ["destaque", "bg-destaque"],
  ["sobre-destaque", "bg-sobre-destaque"],
  ["erro", "bg-erro"],
  ["sucesso", "bg-sucesso"],
];

export default function Demonstracao() {
  return (
    <main>
      <Container className="pt-12">
        <h1 className="text-titulo-pagina font-semibold">Título de página (48 px)</h1>
        <p className="mt-4 text-subtitulo text-texto-secundario">Subtítulo (20 px), em texto secundário</p>
      </Container>

      <Secao id="textos" titulo="Título de seção (32 px)">
        <p className="text-corrido">Texto corrido (16 px) sobre o fundo.</p>
        <p className="text-pequeno text-texto-secundario">Texto pequeno (14 px), secundário.</p>
        <div className="mt-6 rounded-md bg-superficie p-6">
          <p className="text-corrido">Texto corrido sobre a superfície.</p>
          <p className="text-pequeno text-texto-secundario">Texto secundário sobre a superfície.</p>
        </div>
      </Secao>

      <Secao id="cores" titulo="Cores">
        <ul className="grid grid-cols-3 gap-4">
          {cores.map(([nome, classe]) => (
            <li key={nome} className="flex items-center gap-4">
              <span className={`h-12 w-12 rounded-md border border-borda ${classe}`} />
              <span>{nome}</span>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao id="botoes" titulo="Botões">
        <div className="flex flex-wrap gap-4">
          <Botao>Principal</Botao>
          <Botao variante="secundario">Secundário</Botao>
          <Botao desabilitado>Principal desabilitado</Botao>
          <Botao variante="secundario" desabilitado>
            Secundário desabilitado
          </Botao>
          <Botao href="/">Link interno</Botao>
          <Botao variante="secundario" href="https://www.instagram.com/" externo>
            Link externo
          </Botao>
        </div>
      </Secao>

      <Secao id="campos" titulo="Campos">
        <div className="grid max-w-xl gap-6">
          <Campo id="demo_nome" rotulo="Nome" obrigatorio placeholder="Seu nome" />
          <Campo id="demo_email" rotulo="E-mail" tipo="email" textoOpcional="(opcional)" />
          <Campo id="demo_erro" rotulo="WhatsApp" tipo="tel" erro="Informe um telefone com DDD." />
          <Campo id="demo_desabilitado" rotulo="Desabilitado" disabled defaultValue="Não editável" />
          <Campo id="demo_mensagem" rotulo="Mensagem" multilinha />
        </div>
      </Secao>
    </main>
  );
}
