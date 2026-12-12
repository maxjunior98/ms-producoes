import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import Field from "@/components/ui/field";
import Section from "@/components/ui/section";

// Página temporária para conferir os padrões visuais. Deve ser removida.
export const metadata = { title: "Demonstração de estilos", robots: { index: false } };

const colors = [
  ["background", "bg-background"],
  ["surface", "bg-surface"],
  ["border", "bg-border"],
  ["field-border", "bg-field-border"],
  ["foreground", "bg-foreground"],
  ["muted", "bg-muted"],
  ["accent", "bg-accent"],
  ["on-accent", "bg-on-accent"],
  ["error", "bg-error"],
  ["success", "bg-success"],
];

export default function Demo() {
  return (
    <div>
      <Container className="pt-12">
        <h1 className="text-page-title font-semibold">Título de página (48 px)</h1>
        <p className="mt-4 text-subtitle text-muted">Subtítulo (20 px), em texto secundário</p>
      </Container>

      <Section id="textos" title="Título de seção (32 px)">
        <p className="text-body">Texto corrido (16 px) sobre o fundo.</p>
        <p className="text-small text-muted">Texto pequeno (14 px), secundário.</p>
        <div className="mt-6 rounded-md bg-surface p-6">
          <p className="text-body">Texto corrido sobre a superfície.</p>
          <p className="text-small text-muted">Texto secundário sobre a superfície.</p>
        </div>
      </Section>

      <Section id="cores" title="Cores">
        <ul className="grid grid-cols-3 gap-4">
          {colors.map(([name, colorClass]) => (
            <li key={name} className="flex items-center gap-4">
              <span className={`h-12 w-12 rounded-md border border-border ${colorClass}`} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="botoes" title="Botões">
        <div className="flex flex-wrap gap-4">
          <Button>Principal</Button>
          <Button variant="secondary">Secundário</Button>
          <Button disabled>Principal desabilitado</Button>
          <Button variant="secondary" disabled>
            Secundário desabilitado
          </Button>
          <Button href="/">Link interno</Button>
          <Button variant="secondary" href="https://www.instagram.com/" external>
            Link externo
          </Button>
        </div>
      </Section>

      <Section id="campos" title="Campos">
        <div className="grid max-w-xl gap-6">
          <Field id="demo_name" label="Nome" required placeholder="Seu nome" />
          <Field id="demo_email" label="E-mail" type="email" optionalText="(opcional)" />
          <Field id="demo_error" label="WhatsApp" type="tel" error="Informe um telefone com DDD." />
          <Field id="demo_disabled" label="Desabilitado" disabled defaultValue="Não editável" />
          <Field id="demo_message" label="Mensagem" multiline />
        </div>
      </Section>
    </div>
  );
}
