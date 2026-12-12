import Link from "next/link";

const baseStyle =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-2 text-center text-body font-medium transition-colors";

// Altura mínima, e não fixa: no celular o texto pode quebrar em duas linhas.
// O tamanho padrão tem 48 px, acima do mínimo de 44 px para toque.
const sizeStyle = {
  regular: "min-h-12",
  compact: "min-h-10",
};

const variantStyle = {
  primary: "bg-accent text-on-accent hover:bg-accent/85",
  secondary: "border border-foreground text-foreground hover:bg-foreground/10",
};

const disabledStyle = "cursor-not-allowed opacity-50";

// Botão padrão do site. Com `href` vira link (interno ou externo);
// sem `href`, é um <button>. `icon` recebe um componente de ícone, que é
// desenhado antes do texto.
export default function Button({
  variant = "primary",
  size = "regular",
  href,
  external = false,
  disabled = false,
  type = "button",
  icon: IconComponent,
  className = "",
  children,
  ...rest
}) {
  const classes = [
    baseStyle,
    sizeStyle[size],
    variantStyle[variant],
    disabled ? disabledStyle : "",
    className,
  ].join(" ");

  const content = (
    <>
      {IconComponent ? <IconComponent /> : null}
      {children}
    </>
  );

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {content}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  );
}
