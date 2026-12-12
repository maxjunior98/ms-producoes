// Textos do site. Todo texto visível sai daqui; para trocar um texto,
// basta alterar este arquivo. Os marcados com PROVISÓRIO ainda não foram
// definidos pela empresa.
export const texts = {
  general: {
    whatsappMessage: "Olá! Vi o site da MS Produções e gostaria de mais informações.", // PROVISÓRIO
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    skipToContent: "Pular para o conteúdo",
  },

  menu: {
    label: "Principal",
    home: "Início",
    about: "Sobre",
    portfolio: "Portfólio",
    contact: "Contato",
  },

  home: {
    slogan: "Fotografia de eventos e artistas no Paraná.", // PROVISÓRIO
    about: {
      title: "Sobre a empresa", // PROVISÓRIO
      paragraphs: [
        "A MS Produções fotografa eventos e artistas: shows, festivais, espetáculos, apresentações e ensaios de divulgação.", // PROVISÓRIO
        "Somos dois fotógrafos com base no sudoeste do Paraná e atendemos em todo o estado.", // PROVISÓRIO
      ],
    },
    portfolio: {
      title: "Portfólio", // PROVISÓRIO
      button: "Ver portfólio",
    },
    contact: {
      title: "Contato", // PROVISÓRIO
      callToAction: "Conte sobre o seu evento ou projeto. Respondemos pelo WhatsApp.", // PROVISÓRIO
      link: "Enviar mensagem",
    },
  },

  portfolio: {
    title: "Portfólio", // PROVISÓRIO
    support: "Uma seleção de trabalhos em eventos e com artistas.", // PROVISÓRIO
    empty: "Em breve, novos trabalhos por aqui",
    close: "Fechar",
    previous: "Foto anterior",
    next: "Próxima foto",
    openPhoto: "Ampliar foto",
  },

  contact: {
    title: "Contato", // PROVISÓRIO
    support: "Conte sobre o seu evento ou projeto. Respondemos pelo WhatsApp.", // PROVISÓRIO
    labels: {
      name: "Nome",
      whatsapp: "WhatsApp",
      email: "E-mail",
      message: "Mensagem",
      optional: "(opcional)",
    },
    submit: "Enviar",
    submitting: "Enviando...",
    privacy:
      "Seus dados são enviados por um serviço de formulários e usados apenas para responder ao seu contato.",
    errors: {
      name: "Informe seu nome, com 2 a 80 caracteres.",
      whatsapp: "Informe um WhatsApp com DDD, com 10 ou 11 dígitos.",
      email: "Informe um e-mail válido ou deixe o campo em branco.",
      message: "Escreva uma mensagem com 10 a 1.000 caracteres.",
    },
    success: "Mensagem enviada. Vamos responder pelo WhatsApp.",
    openWhatsapp: "Abrir conversa no WhatsApp",
    anotherMessage: "Enviar outra mensagem",
    failure: "Não foi possível enviar a mensagem pelo site. Envie pelo WhatsApp.",
    sendByWhatsapp: "Enviar pelo WhatsApp",
    noJavascript: "O formulário precisa de JavaScript. Fale com a gente pelo WhatsApp:",
    directTitle: "Fale direto", // PROVISÓRIO
    // Modelo da mensagem de WhatsApp montada com os dados do formulário.
    // {name} e {email} são trocados pelo que o visitante digitou.
    messageGreeting: "Olá! Meu nome é {name}.",
    messageEmail: "E-mail: {email}",
    // Assunto do e-mail que a empresa recebe. {name} é o nome do visitante.
    emailSubject: "Contato pelo site - {name}",
  },

  notFound: {
    title: "Página não encontrada",
    message: "A página que você procura não existe ou foi movida.",
    button: "Retornar para Home Page",
  },

  footer: {
    rights: "Todos os direitos reservados.",
  },

  metadata: {
    home: {
      title: "MS Produções: fotografia de eventos e artistas no Paraná",
      description:
        "Fotografia de eventos e artistas, com base no sudoeste do Paraná e atendimento em todo o estado.", // PROVISÓRIO
    },
    portfolio: {
      title: "Portfólio",
      description:
        "Fotos de eventos e de artistas feitas pela MS Produções no Paraná.", // PROVISÓRIO
    },
    contact: {
      title: "Contato",
      description:
        "Fale com a MS Produções pelo formulário, pelo WhatsApp ou pelo Instagram.", // PROVISÓRIO
    },
    notFound: {
      title: "Página não encontrada",
    },
  },
};
