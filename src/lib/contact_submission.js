import { companyData } from "@/content/company_data";
import { texts } from "@/content/texts";

// Envio do formulário de contato por e-mail. Este é o único arquivo que
// conhece o serviço de formulários: para trocar de serviço, basta alterar
// a função abaixo.
//
// Serviço: Web3Forms (https://docs.web3forms.com). Conferido na documentação:
//   - o envio é um POST para o endereço abaixo, feito pelo navegador;
//   - `access_key` define a caixa de e-mail que recebe a mensagem;
//   - `email` vira o endereço de resposta; `subject` é o assunto e
//     `from_name` é o nome do remetente;
//   - os outros campos chegam no corpo do e-mail com o nome que têm aqui;
//   - a resposta traz `success: true` quando o e-mail foi aceito;
//   - o serviço só aceita pedidos de navegador comum: linha de comando e
//     navegador sem janela recebem recusa (403).
//
// Sem chave em `companyData.formAccessKey`, o envio fica desligado:
//   - em `npm run dev`, é simulado e dá certo depois de 1 segundo;
//   - no site gerado pelo build, falha, e o formulário orienta o visitante
//     a usar o WhatsApp.
const submissionUrl = "https://api.web3forms.com/submit";
const simulatedDelay = 1000;

// Recebe { name, whatsapp, email, message }. Termina sem valor quando o
// e-mail foi enviado e lança erro quando não foi.
export async function sendContactEmail(contactData) {
  const accessKey = companyData.formAccessKey;

  if (!accessKey) {
    if (process.env.NODE_ENV === "development") {
      await new Promise((resolve) => setTimeout(resolve, simulatedDelay));
      return;
    }

    throw new Error("Serviço de formulários não configurado.");
  }

  const name = contactData.name.trim();
  const email = contactData.email.trim();

  // Os nomes em português são os que aparecem no corpo do e-mail.
  const body = new FormData();
  body.append("access_key", accessKey);
  body.append("subject", texts.contact.emailSubject.replace("{name}", name));
  body.append("from_name", companyData.name);
  body.append("Nome", name);
  body.append("WhatsApp", contactData.whatsapp.trim());
  if (email) {
    body.append("email", email);
  }
  body.append("Mensagem", contactData.message.trim());

  // Erro de rede faz o `fetch` lançar; resposta sem sucesso lança abaixo.
  const response = await fetch(submissionUrl, { method: "POST", body });
  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.success) {
    throw new Error("O serviço de formulários recusou o envio.");
  }
}
