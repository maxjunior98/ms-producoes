const estiloCampo =
  "w-full rounded-md border bg-superficie px-4 text-corrido text-texto placeholder:text-texto-secundario disabled:cursor-not-allowed disabled:opacity-50";

// Campo de formulário padrão: rótulo visível acima e mensagem de erro abaixo.
// Não guarda estado; valor e eventos chegam pelas propriedades nativas.
export default function Campo({
  id,
  rotulo,
  tipo = "text",
  multilinha = false,
  erro,
  obrigatorio = false,
  textoOpcional,
  ...outras
}) {
  const idErro = `${id}_erro`;
  const classes = `${estiloCampo} ${erro ? "border-erro" : "border-borda"}`;
  const acessibilidade = {
    "aria-invalid": erro ? true : undefined,
    "aria-describedby": erro ? idErro : undefined,
    "aria-required": obrigatorio ? true : undefined,
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-corrido font-medium">
        {rotulo}
        {textoOpcional ? (
          <span className="ml-2 text-pequeno font-normal text-texto-secundario">
            {textoOpcional}
          </span>
        ) : null}
      </label>

      {multilinha ? (
        <textarea id={id} rows={5} className={`${classes} py-3`} {...acessibilidade} {...outras} />
      ) : (
        <input id={id} type={tipo} className={`${classes} h-12`} {...acessibilidade} {...outras} />
      )}

      {erro ? (
        <p id={idErro} className="text-pequeno text-erro">
          {erro}
        </p>
      ) : null}
    </div>
  );
}
