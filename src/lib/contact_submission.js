// Envio do formulário de contato por e-mail. Este é o único arquivo que
// conhece o serviço de formulários: para ligar ou trocar o serviço, basta
// alterar a função abaixo.
//
// PROVISÓRIO: o serviço ainda não foi escolhido. Enquanto isso:
//   - em `npm run dev`, o envio é simulado e dá certo depois de 1 segundo;
//   - no site gerado pelo build, o envio falha, e o formulário orienta o
//     visitante a usar o WhatsApp.
const simulatedDelay = 1000;

// Recebe { name, whatsapp, email, message }. Termina sem valor quando o
// e-mail foi enviado e lança erro quando não foi.
export async function sendContactEmail(contactData) {
  if (process.env.NODE_ENV === "development") {
    await new Promise((resolve) => setTimeout(resolve, simulatedDelay));
    return;
  }

  throw new Error("Serviço de formulários não configurado.");
}
