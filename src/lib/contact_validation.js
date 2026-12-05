// Formato mínimo de e-mail: algo@dominio.tld, sem espaços.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Remove tudo o que não é dígito. "(46) 99999-0000" vira "46999990000".
export function onlyDigits(text) {
  return String(text ?? "").replace(/\D/g, "");
}

// Valida os dados do formulário de contato. Devolve um objeto com uma chave
// para cada campo inválido; se estiver vazio, todos os dados são válidos.
export function validateContact({ name, whatsapp, email, message }) {
  const errors = {};

  const nameLength = name.trim().length;
  if (nameLength < 2 || nameLength > 80) {
    errors.name = true;
  }

  // Telefone com DDD: 10 dígitos (fixo) ou 11 (celular).
  const digitCount = onlyDigits(whatsapp).length;
  if (digitCount !== 10 && digitCount !== 11) {
    errors.whatsapp = true;
  }

  // O e-mail é opcional; só é conferido quando preenchido.
  const trimmedEmail = email.trim();
  if (trimmedEmail !== "" && !emailPattern.test(trimmedEmail)) {
    errors.email = true;
  }

  const messageLength = message.trim().length;
  if (messageLength < 10 || messageLength > 1000) {
    errors.message = true;
  }

  return errors;
}
