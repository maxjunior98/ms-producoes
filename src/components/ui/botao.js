import Link from "next/link";

const estiloBase =
  "inline-flex h-12 items-center justify-center rounded-md px-6 text-corrido font-medium transition-colors";

const estiloVariante = {
  principal: "bg-destaque text-sobre-destaque hover:bg-destaque/85",
  secundario: "border border-texto text-texto hover:bg-texto/10",
};

const estiloDesabilitado = "cursor-not-allowed opacity-50";

// Botão padrão do site. Com `href` vira link (interno ou externo);
// sem `href`, é um <button>.
export default function Botao({
  variante = "principal",
  href,
  externo = false,
  desabilitado = false,
  tipo = "button",
  className = "",
  children,
  ...outras
}) {
  const classes = [
    estiloBase,
    estiloVariante[variante],
    desabilitado ? estiloDesabilitado : "",
    className,
  ].join(" ");

  if (href && externo) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...outras}>
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} {...outras}>
        {children}
      </Link>
    );
  }

  return (
    <button type={tipo} disabled={desabilitado} className={classes} {...outras}>
      {children}
    </button>
  );
}
