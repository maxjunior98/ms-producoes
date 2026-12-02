import "./globals.css";

export const metadata = {
  title: "MS Produções",
  description: "Fotografia de eventos e artistas.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
