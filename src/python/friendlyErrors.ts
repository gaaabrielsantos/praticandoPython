import type { ErroExecucao } from "../types/domain";

export function ajustarLinhaDoUsuario(
  linha: number | undefined,
  linhasDoWrapper = 0,
): number | undefined {
  if (linha === undefined) {
    return undefined;
  }

  const linhaAjustada = linha - linhasDoWrapper;
  return linhaAjustada > 0 ? linhaAjustada : undefined;
}

export function traduzirErroPython(
  tipo: string,
  mensagemOriginal: string,
  linha?: number,
  linhasDoWrapper = 0,
): ErroExecucao {
  const linhaDoUsuario = ajustarLinhaDoUsuario(linha, linhasDoWrapper);
  let mensagemAmigavel: string;

  switch (tipo) {
    case "SyntaxError":
    case "IndentationError":
      mensagemAmigavel = "Confira parênteses, dois-pontos e indentação.";
      break;
    case "NameError":
      mensagemAmigavel =
        "Variável ou função não definida; confira o nome e se foi criada antes de usar.";
      break;
    case "TypeError":
      mensagemAmigavel =
        "Tipos incompatíveis; confira se está somando texto com número e use int() ou float() após input().";
      break;
    case "ValueError":
      mensagemAmigavel =
        "O valor digitado não pôde ser convertido; confira o conteúdo antes de usar int() ou float().";
      break;
    case "ZeroDivisionError":
      mensagemAmigavel = "Divisão por zero; verifique o divisor antes de dividir.";
      break;
    case "IndexError":
    case "KeyError":
      mensagemAmigavel =
        "Índice ou chave inexistente; verifique os limites da lista ou se a chave existe.";
      break;
    case "EOFError":
      mensagemAmigavel =
        "Seu código pediu mais entradas do que o esperado";
      break;
    default:
      mensagemAmigavel = mensagemOriginal
        ? `Ocorreu um erro ao executar seu código. Detalhes: ${mensagemOriginal}`
        : "Ocorreu um erro ao executar seu código.";
  }

  return {
    tipo,
    mensagemOriginal,
    mensagemAmigavel,
    ...(linhaDoUsuario === undefined ? {} : { linha: linhaDoUsuario }),
  };
}
