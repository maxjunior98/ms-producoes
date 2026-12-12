// Dados da empresa. Este é o único lugar onde eles são definidos:
// cabeçalho, rodapé, botões e formulário leem daqui.
export const companyData = {
  name: "MS Produções",
  // Só dígitos: código do país (55) + DDD + número.
  whatsapp: "5546999408953",
  // Nome do perfil, sem @.
  instagram: "ms.studio.fotos",
  // Chave pública do Web3Forms, o serviço que entrega o formulário por
  // e-mail. A chave está ligada à caixa ms.studio.fotos@gmail.com; o endereço
  // fica só neste comentário, para não ir junto com o código do site.
  // Com o valor vazio, o envio por e-mail fica desligado.
  formAccessKey: "743bed4a-302e-499a-aeb4-9586c4e92702",
  region: "Sudoeste do Paraná, atendimento em todo o estado",
  siteUrl: "https://ms-producoes.web.app",
  // Fica `true` enquanto houver texto ou foto provisória no site.
  // O site não deve ir para produção com este valor em `true`.
  provisional: true,
};
