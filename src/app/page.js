import Introducao from "@/components/home/introducao";
import PreviaPortfolio from "@/components/home/previa_portfolio";
import SecaoContato from "@/components/home/secao_contato";
import SobreEmpresa from "@/components/home/sobre_empresa";

export default function Home() {
  return (
    <>
      <Introducao />
      <SobreEmpresa />
      <PreviaPortfolio />
      <SecaoContato />
    </>
  );
}
