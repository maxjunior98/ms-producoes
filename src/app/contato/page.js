import ContactButtons from "@/components/contact/contact_buttons";
import ContactForm from "@/components/contact/contact_form";
import Container from "@/components/ui/container";
import { texts } from "@/content/texts";

export const metadata = {
  title: texts.metadata.contact.title,
  description: texts.metadata.contact.description,
};

// Página de contato: formulário à esquerda e contato direto à direita.
export default function Contact() {
  return (
    <Container className="py-section">
      <h1 className="text-page-title font-semibold">{texts.contact.title}</h1>
      <p className="mt-4 max-w-2xl text-subtitle text-muted">{texts.contact.support}</p>

      <div className="mt-12 grid grid-cols-3 items-start gap-12">
        <div className="col-span-2">
          <ContactForm />
        </div>
        <ContactButtons />
      </div>
    </Container>
  );
}
