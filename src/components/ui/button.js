import Link from "next/link";

const baseStyle =
  "inline-flex h-12 items-center justify-center rounded-md px-6 text-body font-medium transition-colors";

const variantStyle = {
  primary: "bg-accent text-on-accent hover:bg-accent/85",
  secondary: "border border-foreground text-foreground hover:bg-foreground/10",
};

const disabledStyle = "cursor-not-allowed opacity-50";

// Botão padrão do site. Com `href` vira link (interno ou externo);
// sem `href`, é um <button>.
export default function Button({
  variant = "primary",
  href,
  external = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}) {
  const classes = [
    baseStyle,
    variantStyle[variant],
    disabled ? disabledStyle : "",
    className,
  ].join(" ");

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  );
}
