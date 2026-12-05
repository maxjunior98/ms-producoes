// Dados da empresa. Este é o único lugar onde eles são definidos:
// cabeçalho, rodapé, botões e formulário leem daqui.
export const dadosEmpresa = {
  nome: "MS Produções",
  // Só dígitos: código do país (55) + DDD + número.
  whatsapp: "5546999990000", // PROVISÓRIO
  // Nome do perfil, sem @.
  instagram: "msproducoes", // PROVISÓRIO
  // E-mail que recebe as mensagens do formulário de contato.
  email: "contato@example.com", // PROVISÓRIO
  regiao: "Sudoeste do Paraná, atendimento em todo o estado",
  urlSite: "https://ms-producoes.web.app",
  // Fica `true` enquanto houver dado provisório acima.
  // O site não deve ir para produção com este valor em `true`.
  provisorio: true,
};
