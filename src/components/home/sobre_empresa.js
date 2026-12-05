import Secao from "@/components/ui/secao";
import { textos } from "@/content/textos";

// Seção "Sobre a empresa" da Home. É o destino do item "Sobre" do menu.
export default function SobreEmpresa() {
  return (
    <Secao id="sobre" titulo={textos.home.sobre.titulo}>
      <div className="flex max-w-3xl flex-col gap-4">
        {textos.home.sobre.paragrafos.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </div>
    </Secao>
  );
}
