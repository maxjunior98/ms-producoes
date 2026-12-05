import { dadosEmpresa } from "@/content/dados_empresa";
import { textos } from "@/content/textos";

// Link que abre a conversa com a empresa no WhatsApp, com a mensagem já escrita.
// Sem argumento, usa a mensagem padrão do site.
export function montarLinkWhatsapp(mensagem = textos.geral.mensagemWhatsapp) {
  return `https://wa.me/${dadosEmpresa.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

// Link do perfil da empresa no Instagram.
export function montarLinkInstagram() {
  return `https://www.instagram.com/${dadosEmpresa.instagram}/`;
}
