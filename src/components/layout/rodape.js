import Container from "@/components/ui/container";
import { dadosEmpresa } from "@/content/dados_empresa";
import { textos } from "@/content/textos";
import { montarLinkInstagram, montarLinkWhatsapp } from "@/lib/link_whatsapp";

const estiloLink = "transition-colors hover:text-texto";

// Rodapé comum a todas as páginas.
export default function Rodape() {
  // Calculado quando o site é gerado, não a cada visita.
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="border-t border-borda bg-superficie py-10 text-pequeno text-texto-secundario">
      <Container className="flex items-start justify-between gap-8">
        <div>
          <p className="text-corrido font-semibold text-texto">{dadosEmpresa.nome}</p>
          <p className="mt-1">{dadosEmpresa.regiao}</p>
        </div>

        <ul className="flex gap-6">
          <li>
            <a
              href={montarLinkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className={estiloLink}
            >
              {textos.geral.whatsapp}
            </a>
          </li>
          <li>
            <a
              href={montarLinkInstagram()}
              target="_blank"
              rel="noopener noreferrer"
              className={estiloLink}
            >
              {textos.geral.instagram}
            </a>
          </li>
        </ul>
      </Container>

      <Container className="mt-8">
        <p>
          © {anoAtual} {dadosEmpresa.nome}. {textos.rodape.direitos}
        </p>
      </Container>
    </footer>
  );
}
