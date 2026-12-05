import { Inter } from "next/font/google";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import SkipLink from "@/components/layout/skip_link";
import { companyData } from "@/content/company_data";
import { texts } from "@/content/texts";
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
  metadataBase: new URL(companyData.siteUrl),
  title: {
    default: texts.metadata.home.title,
    template: `%s - ${companyData.name}`,
  },
  description: texts.metadata.home.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: companyData.name,
    images: ["/photos/share.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <SkipLink />
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
