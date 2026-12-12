import Container from "@/components/ui/container";
import { InstagramIcon, WhatsappIcon } from "@/components/ui/icons";
import { companyData } from "@/content/company_data";
import { texts } from "@/content/texts";
import { buildInstagramLink, buildWhatsappLink } from "@/lib/whatsapp_link";

// No celular, cada link tem 44 px de altura, para o toque.
const linkStyle =
  "inline-flex min-h-11 items-center gap-2 transition-colors hover:text-foreground sm:min-h-0";

// Rodapé comum a todas as páginas.
export default function Footer() {
  // Calculado quando o site é gerado, não a cada visita.
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-10 text-small text-muted">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:gap-8">
        <div>
          <p className="text-body font-semibold text-foreground">{companyData.name}</p>
          <p className="mt-1">{companyData.region}</p>
        </div>

        <ul className="flex gap-6">
          <li>
            <a
              href={buildWhatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              <WhatsappIcon className="h-4 w-4" />
              {texts.general.whatsapp}
            </a>
          </li>
          <li>
            <a
              href={buildInstagramLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              <InstagramIcon className="h-4 w-4" />
              {texts.general.instagram}
            </a>
          </li>
        </ul>
      </Container>

      <Container className="mt-8">
        <p>
          © {currentYear} {companyData.name}. {texts.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
