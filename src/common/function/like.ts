export function like(value: string, pattern: string): boolean {
  // Escapa caracteres especiais de regex
  const escaped = pattern.replace(/[-\/\\^$+?.()|[\]{}]/g, "\\$&");

  // Converte LIKE → regex
  const regexPattern = "^" +
    escaped
      .replace(/%/g, ".*")   // % → qualquer coisa
      .replace(/_/g, ".")    // _ → um caractere
    + "$";

  const regex = new RegExp(regexPattern, "i"); // "i" = case insensitive

  return regex.test(value);
}