import { Inter } from "next/font/google";
import Cabecalho from "@/components/layout/cabecalho";
import LinkPular from "@/components/layout/link_pular";
import Rodape from "@/components/layout/rodape";
import { dadosEmpresa } from "@/content/dados_empresa";
import { textos } from "@/content/textos";
import "./globals.css";

// Fonte única do site, embutida no build (sem chamada externa na visita).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Metadados padrão. Cada página define só o próprio título e descrição;
// o modelo acrescenta o nome da empresa ao título.
export const metadata = {
  metadataBase: new URL(dadosEmpresa.urlSite),
  title: {
    default: textos.metadados.home.titulo,
    template: `%s - ${dadosEmpresa.nome}`,
  },
  description: textos.metadados.home.descricao,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: dadosEmpresa.nome,
    images: ["/fotos/compartilhamento.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <LinkPular />
        <Cabecalho />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Rodape />
      </body>
    </html>
  );
}
