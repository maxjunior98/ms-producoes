import Container from "@/components/ui/container";

// Seção de página com espaçamento vertical e título padrão.
// O `id` serve de âncora; a margem de rolagem evita que o título fique
// escondido atrás do cabeçalho fixo.
export default function Secao({ id, titulo, children }) {
  const idTitulo = `${id}_titulo`;

  return (
    <section id={id} aria-labelledby={idTitulo} className="scroll-mt-cabecalho py-secao">
      <Container>
        <h2 id={idTitulo} className="mb-8 text-titulo-secao font-semibold">
          {titulo}
        </h2>
        {children}
      </Container>
    </section>
  );
}
