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
    gallery: "Galeria",
    contact: "Contato",
    open: "Abrir menu",
    close: "Fechar menu",
  },

  home: {
    slogan: "Registre seus melhores momentos",
    about: {
      title: "Sobre a empresa", // PROVISÓRIO
      // Um parágrafo por item, na ordem em que aparecem.
      paragraphs: [
        "A MS Produções vem com uma missão clara: registrar os melhores momentos para nossos clientes.",
        "A MS Produções trabalha com fotografias de eventos, artistas, fotos profissionais e perfil, buscando qualidade e eficiência na entrega e satisfação de seus clientes.",
        "Contamos com fotógrafos especializados no cenário de eventos e profissional, buscando atender todo o estado do Paraná.",
      ],
      link: "Saiba mais",
    },
    gallery: {
      button: "Ver Galeria Completa",
    },
    contact: {
      title: "Contato", // PROVISÓRIO
      callToAction: "Conte sobre o seu evento ou projeto. Respondemos pelo WhatsApp.", // PROVISÓRIO
      link: "Enviar mensagem",
    },
  },

  // PROVISÓRIO: todos os textos da página Sobre foram escritos a partir do
  // plano de negócio e ainda precisam ser revistos pela empresa.
  about: {
    title: "Sobre",
    support: "Fotografia de eventos e de artistas, do primeiro contato à entrega das fotos.",
    services: {
      title: "O que fazemos",
      items: [
        {
          title: "Eventos",
          text: "Aniversários, festas de 15 anos, casamentos civis, confraternizações e eventos de empresas, com cobertura do início ao fim.",
        },
        {
          title: "Shows e apresentações",
          text: "Cobertura de palco e de bastidor para músicos, bandas e DJs, com fotos prontas para divulgar o trabalho.",
        },
        {
          title: "Espetáculos",
          text: "Dança e teatro: fotos de cena para escolas, companhias e grupos, feitas durante a apresentação.",
        },
        {
          title: "Ensaios de divulgação",
          text: "Retratos para artistas, atores e modelos usarem em redes sociais, material de imprensa e inscrições em editais.",
        },
      ],
    },
    process: {
      title: "Como trabalhamos",
      steps: [
        {
          title: "Contato",
          text: "Você conta a data, o local e o tipo de trabalho pelo WhatsApp ou pelo formulário do site.",
        },
        {
          title: "Combinado",
          text: "Enviamos a proposta com o que está incluído, o valor e o prazo de entrega, e a data fica reservada.",
        },
        {
          title: "Dia do trabalho",
          text: "Chegamos antes do horário marcado e fotografamos conforme o que foi combinado.",
        },
        {
          title: "Entrega",
          text: "As fotos são selecionadas, tratadas e entregues em uma galeria online, dentro do prazo combinado.",
        },
      ],
    },
    region: {
      title: "Onde atuamos",
      paragraphs: [
        "Nossa base fica no sudoeste do Paraná, na região de Pato Branco, Francisco Beltrão e Dois Vizinhos.",
        "Atendemos em todo o estado. Para trabalhos fora da região, o deslocamento é combinado na proposta.",
      ],
    },
    callToAction: {
      title: "Vamos conversar",
      text: "Conte sobre o seu evento ou projeto. Respondemos pelo WhatsApp.",
      contactLink: "Enviar mensagem pelo site",
    },
  },

  gallery: {
    title: "Galeria",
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
      title: "MS Produções",
      description:
        "Fotografia de eventos e artistas, com base no sudoeste do Paraná e atendimento em todo o estado.", // PROVISÓRIO
    },
    about: {
      title: "Sobre",
      description:
        "O que a MS Produções faz, como trabalha e onde atende: fotografia de eventos e artistas no Paraná.", // PROVISÓRIO
    },
    gallery: {
      title: "Galeria",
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
