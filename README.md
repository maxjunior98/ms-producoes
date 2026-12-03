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


## Estrutura do Projeto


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