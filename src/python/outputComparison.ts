export function normalizarSaida(saida: string): string {
  return saida.replace(/[ \t\r\n]+$/, "");
}

export function saidasCorrespondem(
  obtida: string,
  esperada: string,
): boolean {
  return normalizarSaida(obtida) === normalizarSaida(esperada);
}
