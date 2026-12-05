import Container from "@/components/ui/container";

// Seção de página com espaçamento vertical e título padrão.
// O `id` serve de âncora; a margem de rolagem evita que o título fique
// escondido atrás do cabeçalho fixo.
export default function Section({ id, title, children }) {
  const titleId = `${id}_title`;

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-header py-section">
      <Container>
        <h2 id={titleId} className="mb-8 text-section-title font-semibold">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}
