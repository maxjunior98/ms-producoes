# MS Produções
O projeto *MS Produções* serve como página web para estúdio de fotos e vídeos feitos e editados por fotografos profissionais focados em eventos, artistas, pessoas e ambientes.

## Sobre


## Funcionalidades


## Tecnologias

- **Node.js 24 (LTS):** versão fixada em `.nvmrc` e no campo `engines` do `package.json`.
- **npm:** gerenciador de pacotes.
- **Next.js 16.4.6:** App Router, em JavaScript, com exportação estática (`output: "export"`).
- **React 19.3**
- **Tailwind CSS 4.3**
- **ESLint 9:** com a configuração `eslint-config-next`.
- **Firebase Hosting:** hospedagem do site estático, configurada em `firebase.json` e `.firebaserc` (projetos `ms-producoes-dev` e `ms-producoes`). Requer a CLI `firebase-tools` instalada e autenticada.

## Pré-requisitos


## Configurações


## Como Usar

Para ver o site no computador: `npm install` e depois `npm run dev`. O site abre em `http://localhost:3000`.

### Trocar textos

Todos os textos do site ficam em `src/content/texts.js`, separados por página (`home`, `about`, `portfolio`, `contact`, `notFound`) e por parte comum (`general`, `menu`, `footer`, `metadata`). Troque o texto entre aspas e mantenha o nome à esquerda dos dois-pontos. As linhas marcadas com `// PROVISÓRIO` ainda esperam o texto definitivo.

### Trocar dados da empresa

Nome, WhatsApp, Instagram, região e endereço do site ficam em `src/content/company_data.js`. O cabeçalho, o rodapé, os botões e o formulário leem desse arquivo.

- **`whatsapp`:** só dígitos, com código do país e DDD (exemplo: `5546999999999`).
- **`instagram`:** nome do perfil, sem `@`.
- **`provisional`:** fica `true` enquanto houver texto ou foto provisória. O site não deve ir para produção com esse valor em `true`.

### Trocar fotos

- **Foto de abertura:** dois arquivos em `public/photos/`. `hero.jpg` é a versão deitada (1920 x 1080 px), usada a partir de 640 px de largura; `hero_mobile.jpg` é a versão em pé (1080 x 1620 px), usada no celular. Substitua os dois, com os mesmos nomes.
- **Imagem de compartilhamento:** `public/photos/share.jpg` (1200 x 630 px), mostrada quando o endereço do site é enviado no WhatsApp ou em redes sociais.
- **Fotos do portfólio:** cada foto tem dois arquivos em `public/photos/portfolio/`: `<nome>_s.jpg` (800 px de largura, usada na grade) e `<nome>_l.jpg` (2000 px no lado maior, usada na foto ampliada). Depois de copiar os arquivos, inclua uma linha em `src/content/photo_list.js` com o `id` (o nome, sem `_s` ou `_l`), o `alt` (descrição da foto) e as medidas reais dos dois arquivos. A ordem da lista é a ordem de exibição; a Home mostra as primeiras.

### Ligar o formulário de contato

O formulário é entregue por e-mail pelo [Web3Forms](https://web3forms.com).

1. Crie uma chave de acesso no site do Web3Forms, informando o e-mail que vai receber as mensagens.
2. Coloque a chave em `formAccessKey`, em `src/content/company_data.js`.

A chave é pública e pode ficar no código. Com `formAccessKey` vazio, o envio fica desligado: em desenvolvimento ele é só simulado, e no site publicado o formulário mostra erro e orienta o visitante a usar o WhatsApp. O envio real só funciona em um navegador comum; o serviço recusa pedidos feitos por linha de comando.

### Trocar cores e tamanhos

Cores, tamanhos de texto e espaçamentos ficam no bloco `@theme` de `src/app/globals.css`. Os valores desse bloco são os do celular; os de notebook em diante ficam logo abaixo, no bloco `@media (min-width: 64rem)`.

### Voltar à paleta antiga

A paleta escura com destaque âmbar está guardada em `src/app/theme_backup_dark.css`, que não entra no site.

1. Copie as nove cores desse arquivo para o bloco `@theme` de `src/app/globals.css`, no lugar das atuais.
2. No mesmo bloco, dê a `--color-field-border` o valor de `--color-border` (`#2a2a31`).
3. Gere de novo `hero.jpg`, `hero_mobile.jpg` e `share.jpg` se forem as imagens provisórias, porque elas foram feitas em azul.

## Estrutura do Projeto

```
ms-producoes/
├── public/
│   └── photos/
│       ├── hero.jpg               foto de abertura (tablet em diante)
│       ├── hero_mobile.jpg        foto de abertura (celular)
│       ├── share.jpg              imagem de compartilhamento
│       └── portfolio/             fotos do portfólio (<nome>_s.jpg e <nome>_l.jpg)
├── src/
│   ├── app/                       páginas (cada pasta é um endereço)
│   │   ├── layout.js              estrutura comum: cabeçalho, rodapé, metadados
│   │   ├── page.js                Home (/)
│   │   ├── about/page.js          Sobre (/about)
│   │   ├── portfolio/page.js      Portfólio (/portfolio)
│   │   ├── contact/page.js        Contato (/contact)
│   │   ├── not-found.js           página 404
│   │   ├── globals.css            cores, tamanhos e espaçamentos do site
│   │   └── theme_backup_dark.css  paleta antiga, guardada e sem uso
│   ├── components/
│   │   ├── home/                  seções da Home
│   │   ├── about/                 seções da página Sobre
│   │   ├── portfolio/             grade de fotos e foto ampliada
│   │   ├── contact/               formulário e botões de contato
│   │   ├── layout/                cabeçalho, menus, rodapé
│   │   └── ui/                    botão, campo, ícones e outras peças comuns
│   ├── content/
│   │   ├── texts.js               todos os textos do site
│   │   ├── company_data.js        dados da empresa e chave do formulário
│   │   └── photo_list.js          lista de fotos do portfólio
│   └── lib/                       link de WhatsApp, validação e envio do formulário
├── .github/workflows/deploy.yml   lint, build e deploy a cada push
├── firebase.json                  configuração do Firebase Hosting
├── .firebaserc                    projetos dev e prd
├── next.config.mjs                exportação estática
└── package.json                   scripts e dependências
```

O site se adapta a quatro faixas de largura: celular (até 639 px), tablet (640 a 1023 px), notebook e computador (1024 a 1535 px) e tela grande (1536 px em diante).

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o servidor de desenvolvimento em `http://localhost:3000`. |
| `npm run build` | Gera o site estático na pasta `out`. |
| `npm run lint` | Verifica o código com o ESLint. |
| `npm run preview` | Gera o build e serve a pasta `out` localmente pelo emulador do Firebase Hosting, em `http://127.0.0.1:5000`. |
| `npm run deploy:dev` | Gera o build e publica manualmente no ambiente dev. |
| `npm run deploy:prd` | Gera o build e publica manualmente no ambiente prd. |
| `npm run start` | Não se aplica ao projeto: `next start` não funciona com exportação estática. Use `npm run preview`. |

## Deploy

O deploy é automático pelo GitHub Actions (`.github/workflows/deploy.yml`), a cada push:

| Branch | Ambiente | Endereço |
|---|---|---|
| `dev` | dev (projeto `ms-producoes-dev`) | https://ms-producoes-dev.web.app |
| `main` | prd (projeto `ms-producoes`) | https://ms-producoes.web.app |

O workflow instala as dependências, roda o lint, gera o build e publica no site do Firebase Hosting correspondente. O ambiente dev envia o cabeçalho `X-Robots-Tag: noindex` para não aparecer em buscadores.

Cada ambiente é um projeto Firebase separado e requer um segredo próprio no repositório do GitHub, com a chave JSON da conta de serviço do projeto: `FIREBASE_SERVICE_ACCOUNT_MS_PRODUCOES_DEV` (dev) e `FIREBASE_SERVICE_ACCOUNT_MS_PRODUCOES` (prd).

## Licença


## Contato