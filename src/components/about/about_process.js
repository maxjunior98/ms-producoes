import Section from "@/components/ui/section";
import { texts } from "@/content/texts";

// Seção "Como trabalhamos" da página Sobre: as etapas do atendimento, em
// lista numerada. A ordem vem do <ol>; o número desenhado é só visual.
export default function AboutProcess() {
  return (
    <Section id="process" title={texts.about.process.title}>
      <ol className="flex max-w-3xl flex-col gap-6">
        {texts.about.process.steps.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent font-semibold text-accent"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-subtitle font-semibold">{step.title}</h3>
              <p className="mt-1 text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
