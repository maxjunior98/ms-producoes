const fieldStyle =
  "w-full rounded-md border bg-surface px-4 text-body text-foreground placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-50";

// Campo de formulário padrão: rótulo visível acima e mensagem de erro abaixo.
// Não guarda estado; valor e eventos chegam pelas propriedades nativas.
export default function Field({
  id,
  label,
  type = "text",
  multiline = false,
  error,
  required = false,
  optionalText,
  ...rest
}) {
  const errorId = `${id}_error`;
  const classes = `${fieldStyle} ${error ? "border-error" : "border-field-border"}`;
  const accessibility = {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    "aria-required": required ? true : undefined,
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-body font-medium">
        {label}
        {optionalText ? (
          <span className="ml-2 text-small font-normal text-muted">{optionalText}</span>
        ) : null}
      </label>

      {multiline ? (
        <textarea id={id} rows={5} className={`${classes} py-3`} {...accessibility} {...rest} />
      ) : (
        <input id={id} type={type} className={`${classes} h-12`} {...accessibility} {...rest} />
      )}

      {error ? (
        <p id={errorId} className="text-small text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
