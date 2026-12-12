"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/button";
import { WhatsappIcon } from "@/components/ui/icons";
import Field from "@/components/ui/field";
import { texts } from "@/content/texts";
import { sendContactEmail } from "@/lib/contact_submission";
import { validateContact } from "@/lib/contact_validation";
import { buildContactMessage, buildWhatsappLink } from "@/lib/whatsapp_link";

const emptyValues = { name: "", whatsapp: "", email: "", message: "" };

// Campos na ordem em que aparecem. A ordem também define qual campo
// inválido recebe o foco primeiro.
const fields = [
  { key: "name", required: true, autoComplete: "name", maxLength: 80 },
  { key: "whatsapp", required: true, type: "tel", inputMode: "tel", autoComplete: "tel" },
  { key: "email", required: false, type: "email", autoComplete: "email" },
  { key: "message", required: true, multiline: true, maxLength: 1000 },
];

// Formulário de contato. Ao enviar, abre o WhatsApp com a mensagem já
// escrita e manda os dados por e-mail pelo serviço de formulários.
export default function ContactForm() {
  const [values, setValues] = useState(emptyValues);
  // Campo oculto: visitantes não o veem; robôs costumam preenchê-lo.
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState({});
  // "idle", "submitting", "success" ou "error".
  const [status, setStatus] = useState("idle");

  const submittingRef = useRef(false);
  const fieldRefs = useRef({});
  const successRef = useRef(null);
  const focusFirstFieldRef = useRef(false);

  // Leva o foco à confirmação, para quem usa leitor de tela ou teclado.
  // Em "Enviar outra mensagem", o foco volta para o primeiro campo.
  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
    }
    if (status === "idle" && focusFirstFieldRef.current) {
      focusFirstFieldRef.current = false;
      fieldRefs.current.name?.focus();
    }
  }, [status]);

  function handleChange(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Evita o envio duplicado por clique repetido.
    if (submittingRef.current) {
      return;
    }

    const foundErrors = validateContact(values);
    setErrors(foundErrors);

    const firstInvalid = fields.find((field) => foundErrors[field.key]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid.key]?.focus();
      return;
    }

    // Robô: mostra a confirmação, mas nada é enviado.
    if (website !== "") {
      setStatus("success");
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");

    // O WhatsApp é aberto aqui, no mesmo gesto do clique. Se fosse aberto
    // depois da resposta do e-mail, o navegador bloquearia a nova aba.
    window.open(buildWhatsappLink(buildContactMessage(values)), "_blank", "noopener");

    try {
      await sendContactEmail(values);
      setStatus("success");
    } catch {
      setStatus("error");
      submittingRef.current = false;
    }
  }

  function handleReset() {
    setValues(emptyValues);
    setWebsite("");
    setErrors({});
    submittingRef.current = false;
    focusFirstFieldRef.current = true;
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div role="status">
        <p ref={successRef} tabIndex={-1} className="text-subtitle text-success outline-none">
          {texts.contact.success}
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button
            href={buildWhatsappLink(buildContactMessage(values))}
            external
            icon={WhatsappIcon}
          >
            {texts.contact.openWhatsapp}
          </Button>
          <Button variant="secondary" onClick={handleReset}>
            {texts.contact.anotherMessage}
          </Button>
        </div>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      <noscript>
        <p className="rounded-md border border-border bg-surface p-4">
          {texts.contact.noJavascript}{" "}
          <a
            href={buildWhatsappLink()}
            className="inline-flex items-center gap-2 align-bottom text-accent underline underline-offset-4"
          >
            <WhatsappIcon className="h-4 w-4" />
            {texts.general.whatsapp}
          </a>
        </p>
      </noscript>

      {fields.map(({ key, required, ...inputProps }) => (
        <Field
          key={key}
          id={`contact_${key}`}
          name={key}
          label={texts.contact.labels[key]}
          optionalText={required ? undefined : texts.contact.labels.optional}
          required={required}
          error={errors[key] ? texts.contact.errors[key] : undefined}
          value={values[key]}
          onChange={(event) => handleChange(key, event.target.value)}
          ref={(element) => {
            fieldRefs.current[key] = element;
          }}
          {...inputProps}
        />
      ))}

      {/* Campo oculto contra robôs: fora da tela, fora da ordem do Tab e
          ignorado por leitores de tela. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact_website">Website</label>
        <input
          id="contact_website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {/* Região anunciada por leitores de tela quando o envio falha. */}
      <div aria-live="polite">
        {status === "error" ? (
          <div className="flex flex-col gap-4 sm:items-start">
            <p className="text-error">{texts.contact.failure}</p>
            <Button
              variant="secondary"
              href={buildWhatsappLink(buildContactMessage(values))}
              icon={WhatsappIcon}
              external
            >
              {texts.contact.sendByWhatsapp}
            </Button>
          </div>
        ) : null}
      </div>

      <div className="flex flex-col sm:flex-row">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? texts.contact.submitting : texts.contact.submit}
        </Button>
      </div>

      <p className="text-small text-muted">{texts.contact.privacy}</p>
    </form>
  );
}
