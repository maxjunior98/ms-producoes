// Área de conteúdo com a largura máxima e as margens laterais padrão do site.
export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-conteudo px-6 ${className}`}>
      {children}
    </div>
  );
}
