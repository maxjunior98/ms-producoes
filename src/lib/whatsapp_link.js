import { companyData } from "@/content/company_data";
import { texts } from "@/content/texts";

// Link que abre a conversa com a empresa no WhatsApp, com a mensagem já escrita.
// Sem argumento, usa a mensagem padrão do site.
export function buildWhatsappLink(message = texts.general.whatsappMessage) {
  return `https://wa.me/${companyData.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Link do perfil da empresa no Instagram.
export function buildInstagramLink() {
  return `https://www.instagram.com/${companyData.instagram}/`;
}

// Mensagem de WhatsApp montada com os dados do formulário de contato.
// A linha do e-mail só entra quando o visitante informou um.
export function buildContactMessage({ name, message, email }) {
  const lines = [
    texts.contact.messageGreeting.replace("{name}", name.trim()),
    message.trim(),
  ];

  if (email && email.trim()) {
    lines.push(texts.contact.messageEmail.replace("{email}", email.trim()));
  }

  return lines.join("\n");
}
