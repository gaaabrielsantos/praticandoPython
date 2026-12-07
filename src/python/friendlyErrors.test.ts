import { describe, expect, it } from "vitest";
import { ajustarLinhaDoUsuario, traduzirErroPython } from "./friendlyErrors";

describe("mensagens amigáveis de erros Python", () => {
  it.each([
    ["SyntaxError", "parênteses"],
    ["IndentationError", "indentação"],
    ["NameError", "Variável ou função não definida"],
    ["TypeError", "Tipos incompatíveis"],
    ["ValueError", "não pôde ser convertido"],
    ["ZeroDivisionError", "Divisão por zero"],
    ["IndexError", "Índice ou chave inexistente"],
    ["KeyError", "Índice ou chave inexistente"],
    ["EOFError", "Seu código pediu mais entradas do que o esperado"],
  ])("traduz %s", (tipo, trecho) => {
    expect(traduzirErroPython(tipo, "detalhe original").mensagemAmigavel).toContain(
      trecho,
    );
  });

  it("preserva o detalhe original em erros não mapeados", () => {
    const error = traduzirErroPython("RuntimeError", "falha inesperada");
    expect(error.mensagemAmigavel).toContain("falha inesperada");
    expect(error.mensagemOriginal).toBe("falha inesperada");
  });

  it("ajusta linhas para remover o prefixo do wrapper", () => {
    expect(ajustarLinhaDoUsuario(8, 3)).toBe(5);
    expect(ajustarLinhaDoUsuario(2, 0)).toBe(2);
    expect(ajustarLinhaDoUsuario(undefined, 3)).toBeUndefined();
    expect(ajustarLinhaDoUsuario(2, 3)).toBeUndefined();
  });

  it("preserva a linha ajustada junto à mensagem de sintaxe", () => {
    const error = traduzirErroPython("SyntaxError", "invalid syntax", 8, 3);
    expect(error.linha).toBe(5);
    expect(error.mensagemAmigavel).toContain("parênteses");
  });
});
