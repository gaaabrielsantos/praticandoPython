import type {
  Exercicio,
  ProgressoExercicio,
  ResultadoExercicio,
  StatusExercicio,
} from "../types/domain";

export type ProximaSelecao =
  | { tipo: "exercicio"; exercicio: Exercicio }
  | { tipo: "concluida" }
  | { tipo: "sem-exercicios"; exercicioIgnoradoId?: string };

const STATUS_POR_PRIORIDADE: StatusExercicio[] = [
  "errou",
  "revisar",
  "novo",
  "pulado",
  "acertou",
];

export function criarProgressoInicial(exercicioId: string): ProgressoExercicio {
  return {
    exercicioId,
    status: "novo",
    tentativas: 0,
    ultimaTentativaEm: null,
    usouDica: false,
    viuSolucao: false,
    melhorResultado: 0,
  };
}

export function escolherProximoExercicio(
  exercicios: Exercicio[],
  progressos: ProgressoExercicio[],
  ignorarExercicioId?: string,
): ProximaSelecao {
  if (exercicios.length === 0) {
    return { tipo: "sem-exercicios" };
  }

  const progressoPorId = new Map(
    progressos.map((progresso) => [progresso.exercicioId, progresso]),
  );
  const todosAcertados = exercicios.every(
    (exercicio) =>
      progressoPorId.get(exercicio.id)?.status === "acertou",
  );
  if (todosAcertados) {
    return { tipo: "concluida" };
  }

  for (const status of STATUS_POR_PRIORIDADE) {
    const exercicio = exercicios.find(
      (candidato) =>
        candidato.id !== ignorarExercicioId &&
        (progressoPorId.get(candidato.id)?.status ?? "novo") === status,
    );
    if (exercicio) {
      return { tipo: "exercicio", exercicio };
    }
  }

  return {
    tipo: "sem-exercicios",
    ...(ignorarExercicioId ? { exercicioIgnoradoId: ignorarExercicioId } : {}),
  };
}

export function registrarResultadoTentativa(
  progresso: ProgressoExercicio,
  resultado: ResultadoExercicio,
  tentadoEm: string,
): ProgressoExercicio {
  const contaTentativa = resultado.resultados.some(
    ({ execucao }) => execucao.status !== "erro_sintaxe",
  );
  if (!contaTentativa) {
    return progresso;
  }

  const testesPassados = resultado.resultados.filter(({ passou }) => passou).length;
  const status: StatusExercicio =
    progresso.status === "acertou" || resultado.passouTodos
      ? "acertou"
      : "errou";

  return {
    ...progresso,
    status,
    tentativas: progresso.tentativas + 1,
    ultimaTentativaEm: tentadoEm,
    melhorResultado: Math.max(progresso.melhorResultado, testesPassados),
  };
}

export function registrarDicaUsada(
  progresso: ProgressoExercicio,
): ProgressoExercicio {
  return progresso.usouDica ? progresso : { ...progresso, usouDica: true };
}

export function registrarSolucaoVista(
  progresso: ProgressoExercicio,
  vistaEm: string,
): ProgressoExercicio {
  return {
    ...progresso,
    status: progresso.status === "acertou" ? "acertou" : "revisar",
    viuSolucao: true,
    ultimaTentativaEm: vistaEm,
  };
}

export function registrarExercicioPulado(
  progresso: ProgressoExercicio,
  puladoEm: string,
): ProgressoExercicio {
  return {
    ...progresso,
    status: progresso.status === "acertou" ? "acertou" : "pulado",
    ultimaTentativaEm: puladoEm,
  };
}
