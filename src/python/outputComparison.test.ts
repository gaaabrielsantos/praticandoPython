import { describe, expect, it } from "vitest";
import { normalizarSaida, saidasCorrespondem } from "./outputComparison";

describe("comparação de saída", () => {
  it("ignora espaços e quebras de linha somente no final", () => {
    expect(normalizarSaida("Par \t\r\n")).toBe("Par");
    expect(saidasCorrespondem("Par\n\n ", "Par")).toBe(true);
  });

  it("mantém exato o conteúdo antes do final", () => {
    expect(saidasCorrespondem(" par", "par")).toBe(false);
    expect(saidasCorrespondem("Par\nÍmpar", "Par Ímpar")).toBe(false);
    expect(saidasCorrespondem("Aprovado", "aprovado")).toBe(false);
    expect(saidasCorrespondem("Aprovado!", "Aprovado")).toBe(false);
  });
});
