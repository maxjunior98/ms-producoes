import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import { texts } from "@/content/texts";

// O Next já acrescenta a marcação "noindex" às páginas de erro; por isso
// ela não é repetida aqui.
export const metadata = {
  title: texts.metadata.notFound.title,
};

// Página de erro para endereços que não existem. Não redireciona sozinha:
// o visitante volta para a Home pelo botão. Fica como componente de servidor
// porque este arquivo é enviado junto com todas as rotas.
export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-section text-center">
      <h1 className="text-page-title font-semibold">{texts.notFound.title}</h1>
      <p className="mt-4 text-subtitle text-muted">{texts.notFound.message}</p>

      <div className="mt-8">
        <Button href="/">{texts.notFound.button}</Button>
      </div>
    </Container>
  );
}
