import Image from "next/image";
import Link from "next/link";
import Botao from "@/components/ui/botao";
import Secao from "@/components/ui/secao";
import { caminhoPequena, listaFotos } from "@/content/lista_fotos";
import { textos } from "@/content/textos";

const quantidadePrevia = 8;

// Prévia do portfólio na Home: as primeiras fotos da lista, em células
// quadradas. A proporção original de cada foto aparece na página de portfólio.
export default function PreviaPortfolio() {
  const fotosPrevia = listaFotos.slice(0, quantidadePrevia);

  if (fotosPrevia.length === 0) {
    return null;
  }

  return (
    <Secao id="portfolio" titulo={textos.home.portfolio.titulo}>
      <ul className="grid grid-cols-4 gap-4">
        {fotosPrevia.map((foto) => (
          <li key={foto.id}>
            <Link href="/portfolio" className="block overflow-hidden rounded-md">
              <Image
                src={caminhoPequena(foto.id)}
                alt={foto.alt}
                width={foto.largura}
                height={foto.altura}
                className="aspect-square w-full object-cover transition-opacity hover:opacity-85"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Botao href="/portfolio">{textos.home.portfolio.botao}</Botao>
      </div>
    </Secao>
  );
}
