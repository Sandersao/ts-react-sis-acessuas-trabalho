export function like(value: string, pattern: string): boolean {
  const escaped = pattern.replaceAll(/[-/\\^$+?.()|[\]{}]/, String.raw`\\$&`);

  const regexPattern = "^" +
    escaped
      .replaceAll(/%/, ".*")
      .replaceAll(/_/, ".")
    + "$";

  const regex = new RegExp(regexPattern, "i"); // "i" = case insensitive

  return regex.test(value);
}