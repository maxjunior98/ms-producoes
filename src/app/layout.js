import { Inter } from "next/font/google";
import "./globals.css";

// Fonte única do site, embutida no build (sem chamada externa na visita).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "MS Produções",
  description: "Fotografia de eventos e artistas.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
