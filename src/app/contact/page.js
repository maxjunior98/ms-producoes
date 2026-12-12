import ContactButtons from "@/components/contact/contact_buttons";
import ContactForm from "@/components/contact/contact_form";
import Container from "@/components/ui/container";
import { texts } from "@/content/texts";

export const metadata = {
  title: texts.metadata.contact.title,
  description: texts.metadata.contact.description,
};

// Página de contato: formulário e contato direto. No celular e no tablet
// ficam em coluna, com o formulário primeiro; a partir de notebook, lado a lado.
export default function Contact() {
  return (
    <Container className="py-section">
      <h1 className="text-page-title font-semibold">{texts.contact.title}</h1>
      <p className="mt-4 max-w-2xl text-subtitle text-muted">{texts.contact.support}</p>

      <div className="mt-8 lg:mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-12">
        <div className="lg:col-span-2">
          <ContactForm />
        </div>
        <ContactButtons />
      </div>
    </Container>
  );
}
