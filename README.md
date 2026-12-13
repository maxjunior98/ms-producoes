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

Todos os textos do site ficam em `src/content/texts.js`, separados por página (`home`, `about`, `gallery`, `contact`, `notFound`) e por parte comum (`general`, `menu`, `footer`, `metadata`). Troque o texto entre aspas e mantenha o nome à esquerda dos dois-pontos. As linhas marcadas com `// PROVISÓRIO` ainda esperam o texto definitivo.

### Trocar dados da empresa

Nome, WhatsApp, Instagram, região e endereço do site ficam em `src/content/company_data.js`. O cabeçalho, o rodapé, os botões e o formulário leem desse arquivo.

- **`whatsapp`:** só dígitos, com código do país e DDD (exemplo: `5546999999999`).
- **`instagram`:** nome do perfil, sem `@`.
- **`provisional`:** fica `true` enquanto houver texto ou foto provisória. O site não deve ir para produção com esse valor em `true`.

### Trocar fotos

- **Fotos da Home:** a abertura e a seção "Sobre a empresa" mostram três fotos cada. Elas são escolhidas em `src/content/home_photos.js`, pelo nome que a foto tem na galeria; a primeira de cada lista aparece maior. Para trocar uma foto, troque o nome nesse arquivo.
- **Imagem de compartilhamento:** `public/photos/share.jpg` (1200 x 630 px), mostrada quando o endereço do site é enviado no WhatsApp ou em redes sociais.
- **Fotos da galeria:** os arquivos originais da câmera são grandes demais para o site e não ficam no projeto. Para incluir fotos novas:
  1. Copie os originais para a pasta `new_photos/`, na raiz do projeto (ela não vai para o repositório nem para o site). O nome do arquivo vira o nome da foto no site: `dj_crowd.jpg` gera `dj_crowd`.
  2. Rode `npm run photos`. O comando gera, em `public/photos/gallery/`, `<nome>_s.jpg` (800 px de largura, usada na grade) e `<nome>_l.jpg` (2000 px no lado maior, usada na foto ampliada), e inclui a foto no início de `src/content/photo_list.js`.
  3. Abra `src/content/photo_list.js` e escreva o `alt` (descrição da foto) nas linhas marcadas com `DESCREVER A FOTO`.

  A ordem da lista é a ordem de exibição na galeria. Para tirar uma foto do site, apague a entrada dela na lista e os dois arquivos.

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
3. Gere de novo `share.jpg` se for a imagem provisória, porque ela foi feita em azul.

## Estrutura do Projeto

```
ms-producoes/
├── public/
│   └── photos/
│       ├── share.jpg              imagem de compartilhamento
│       └── gallery/               fotos da galeria (<nome>_s.jpg e <nome>_l.jpg)
├── scripts/
│   └── compress_photos.mjs        comando `npm run photos`
├── src/
│   ├── app/                       páginas (cada pasta é um endereço)
│   │   ├── layout.js              estrutura comum: cabeçalho, rodapé, metadados
│   │   ├── page.js                Home (/)
│   │   ├── about/page.js          Sobre (/about)
│   │   ├── gallery/page.js        Galeria (/gallery)
│   │   ├── contact/page.js        Contato (/contact)
│   │   ├── not-found.js           página 404
│   │   ├── globals.css            cores, tamanhos e espaçamentos do site
│   │   └── theme_backup_dark.css  paleta antiga, guardada e sem uso
│   ├── components/
│   │   ├── home/                  seções da Home
│   │   ├── about/                 seções da página Sobre
│   │   ├── gallery/               grade de fotos e foto ampliada
│   │   ├── contact/               formulário e botões de contato
│   │   ├── layout/                cabeçalho, menus, rodapé
│   │   └── ui/                    botão, campo, ícones e outras peças comuns
│   ├── content/
│   │   ├── texts.js               todos os textos do site
│   │   ├── company_data.js        dados da empresa e chave do formulário
│   │   ├── photo_list.js          lista de fotos da galeria
│   │   └── home_photos.js         fotos mostradas na Home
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
| `npm run photos` | Comprime as fotos de `new_photos/` e as inclui na galeria. |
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