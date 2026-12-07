import type {
  Dificuldade,
  Exercicio,
  Materia,
  ProgressoExercicio,
} from "../types/domain";

export type EstadoMateria = "bloqueada" | "desbloqueada" | "em_breve";

export interface AvaliacaoProgressao {
  exerciciosAvaliados: string[];
  tamanhoJanela: number;
  acertosLimpos: number;
  acertosComAjuda: number;
  falhas: number;
  taxaLimpa: number | null;
  taxaAcerto: number | null;
}

interface ResultadoComMotivo {
  motivo: string;
  avaliacao: AvaliacaoProgressao;
}

export type SugestaoProgressao =
  | ({ tipo: "dados-insuficientes" } & ResultadoComMotivo)
  | ({ tipo: "subir"; destino: Dificuldade } & ResultadoComMotivo)
  | ({ tipo: "descer"; destino: Dificuldade } & ResultadoComMotivo)
  | ({ tipo: "dominada"; proximaMateriaId?: string } & ResultadoComMotivo)
  | ({ tipo: "revisar" } & ResultadoComMotivo)
  | ({ tipo: "manter" } & ResultadoComMotivo);

export interface ResumoProgresso {
  acertados: number;
  total: number;
  percentual: number;
}

export interface ResumoDificuldade extends ResumoProgresso {
  paraRevisar: number;
}

const JANELA_MAXIMA = 5;
const TAMANHO_MINIMO_JANELA = 3;
const DIFICULDADES: Dificuldade[] = ["facil", "medio", "dificil"];

function dataEmMilissegundos(progresso: ProgressoExercicio): number {
  if (progresso.ultimaTentativaEm === null) {
    return Number.NEGATIVE_INFINITY;
  }
  const timestamp = Date.parse(progresso.ultimaTentativaEm);
  return Number.isNaN(timestamp) ? Number.NEGATIVE_INFINITY : timestamp;
}

function obterJanela(
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
  materiaId: string,
  dificuldade: Dificuldade,
): Array<{ exercicio: Exercicio; progresso: ProgressoExercicio }> {
  return exercicios
    .map((exercicio, indice) => ({
      exercicio,
      indice,
      progresso: progressoPorId.get(exercicio.id),
    }))
    .filter(
      (
        item,
      ): item is {
        exercicio: Exercicio;
        indice: number;
        progresso: ProgressoExercicio;
      } =>
        item.exercicio.materiaId === materiaId &&
        item.exercicio.dificuldade === dificuldade &&
        item.progresso !== undefined &&
        item.progresso.status !== "novo",
    )
    .sort((a, b) => {
      const byDate =
        dataEmMilissegundos(b.progresso) -
        dataEmMilissegundos(a.progresso);
      return byDate || a.indice - b.indice;
    })
    .slice(0, JANELA_MAXIMA)
    .map(({ exercicio, progresso }) => ({ exercicio, progresso }));
}

export function avaliarProgressao(
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
  materiaId: string,
  dificuldade: Dificuldade,
): AvaliacaoProgressao {
  const janela = obterJanela(
    exercicios,
    progressoPorId,
    materiaId,
    dificuldade,
  );
  let acertosLimpos = 0;
  let acertosComAjuda = 0;
  let falhas = 0;

  for (const { progresso } of janela) {
    if (progresso.status === "acertou") {
      if (progresso.usouDica || progresso.viuSolucao) {
        acertosComAjuda += 1;
      } else {
        acertosLimpos += 1;
      }
    } else if (
      progresso.status === "errou" ||
      progresso.status === "revisar" ||
      progresso.status === "pulado"
    ) {
      falhas += 1;
    }
  }

  const tamanhoJanela = janela.length;
  return {
    exerciciosAvaliados: janela.map(({ exercicio }) => exercicio.id),
    tamanhoJanela,
    acertosLimpos,
    acertosComAjuda,
    falhas,
    taxaLimpa:
      tamanhoJanela === 0 ? null : acertosLimpos / tamanhoJanela,
    taxaAcerto:
      tamanhoJanela === 0
        ? null
        : (acertosLimpos + acertosComAjuda) / tamanhoJanela,
  };
}

export function calcularEstadosMaterias(
  materias: Materia[],
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
): Map<string, EstadoMateria> {
  const ordenadas = [...materias].sort((a, b) => a.ordem - b.ordem);
  const comExercicios = ordenadas.filter((materia) =>
    exercicios.some((exercicio) => exercicio.materiaId === materia.id),
  );
  const estados = new Map<string, EstadoMateria>(
    ordenadas.map((materia) => [
      materia.id,
      comExercicios.some((item) => item.id === materia.id)
        ? "bloqueada"
        : "em_breve",
    ]),
  );

  const primeiraMateria = comExercicios[0];
  if (!primeiraMateria) {
    return estados;
  }
  estados.set(primeiraMateria.id, "desbloqueada");

  for (let indice = 1; indice < comExercicios.length; indice += 1) {
    const anterior = comExercicios[indice - 1];
    const atual = comExercicios[indice];
    const exerciciosMedios = exercicios.filter(
      (exercicio) =>
        exercicio.materiaId === anterior.id &&
        exercicio.dificuldade === "medio",
    );
    const exigidos = Math.ceil(exerciciosMedios.length * 0.7);
    const acertados = exerciciosMedios.filter(
      (exercicio) =>
        progressoPorId.get(exercicio.id)?.status === "acertou",
    ).length;

    estados.set(
      atual.id,
      acertados >= exigidos ? "desbloqueada" : "bloqueada",
    );
  }

  return estados;
}

export function sugerirProgressao(
  materias: Materia[],
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
  materiaId: string,
  dificuldade: Dificuldade,
): SugestaoProgressao {
  const avaliacao = avaliarProgressao(
    exercicios,
    progressoPorId,
    materiaId,
    dificuldade,
  );

  if (avaliacao.tamanhoJanela < TAMANHO_MINIMO_JANELA) {
    return {
      tipo: "dados-insuficientes",
      motivo: "É preciso avaliar pelo menos 3 exercícios para sugerir uma mudança.",
      avaliacao,
    };
  }

  const qtd = `${avaliacao.acertosLimpos} dos últimos ${avaliacao.tamanhoJanela} exercícios`;
  if (avaliacao.taxaLimpa !== null && avaliacao.taxaLimpa >= 0.8) {
    if (dificuldade === "dificil") {
      const estados = calcularEstadosMaterias(
        materias,
        exercicios,
        progressoPorId,
      );
      const ordemAtual = materias.find(
        (materia) => materia.id === materiaId,
      )?.ordem;
      const proximaMateria = [...materias]
        .sort((a, b) => a.ordem - b.ordem)
        .find(
          (materia) =>
            (ordemAtual === undefined || materia.ordem > ordemAtual) &&
            estados.get(materia.id) === "desbloqueada",
        );
      return {
        tipo: "dominada",
        ...(proximaMateria ? { proximaMateriaId: proximaMateria.id } : {}),
        motivo: `${qtd} foram resolvidos sem dica nem solução. Dificuldade dominada!`,
        avaliacao,
      };
    }

    const indice = DIFICULDADES.indexOf(dificuldade);
    return {
      tipo: "subir",
      destino: DIFICULDADES[indice + 1],
      motivo: `${qtd} foram resolvidos sem dica nem solução.`,
      avaliacao,
    };
  }

  if (avaliacao.taxaAcerto !== null && avaliacao.taxaAcerto <= 0.4) {
    if (dificuldade === "facil") {
      return {
        tipo: "revisar",
        motivo: `Apenas ${avaliacao.acertosLimpos + avaliacao.acertosComAjuda} dos últimos ${avaliacao.tamanhoJanela} exercícios foram acertados. Vale revisar os conceitos.`,
        avaliacao,
      };
    }

    const indice = DIFICULDADES.indexOf(dificuldade);
    return {
      tipo: "descer",
      destino: DIFICULDADES[indice - 1],
      motivo: `Apenas ${avaliacao.acertosLimpos + avaliacao.acertosComAjuda} dos últimos ${avaliacao.tamanhoJanela} exercícios foram acertados.`,
      avaliacao,
    };
  }

  return {
    tipo: "manter",
    motivo: "Seu resultado está equilibrado; continue praticando neste nível.",
    avaliacao,
  };
}

function criarResumo(
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
): ResumoProgresso {
  const acertados = exercicios.filter(
    (exercicio) =>
      progressoPorId.get(exercicio.id)?.status === "acertou",
  ).length;
  const total = exercicios.length;
  return {
    acertados,
    total,
    percentual: total === 0 ? 0 : Math.round((acertados / total) * 100),
  };
}

export function resumirDificuldade(
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
  materiaId: string,
  dificuldade: Dificuldade,
): ResumoDificuldade {
  const filtrados = exercicios.filter(
    (exercicio) =>
      exercicio.materiaId === materiaId &&
      exercicio.dificuldade === dificuldade,
  );
  const resumo = criarResumo(filtrados, progressoPorId);
  return {
    ...resumo,
    paraRevisar: filtrados.filter((exercicio) => {
      const status = progressoPorId.get(exercicio.id)?.status;
      return status === "errou" || status === "revisar";
    }).length,
  };
}

export function resumirMateria(
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
  materiaId: string,
): ResumoProgresso {
  return criarResumo(
    exercicios.filter((exercicio) => exercicio.materiaId === materiaId),
    progressoPorId,
  );
}

export function resumirProgressoGeral(
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
): ResumoProgresso {
  return criarResumo(exercicios, progressoPorId);
}

export function contarExerciciosParaRevisar(
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
): number {
  return exercicios.filter((exercicio) => {
    const status = progressoPorId.get(exercicio.id)?.status;
    return status === "errou" || status === "revisar";
  }).length;
}

export function encontrarExercicioParaContinuar(
  materias: Materia[],
  exercicios: Exercicio[],
  progressoPorId: ReadonlyMap<string, ProgressoExercicio>,
): Exercicio | null {
  if (progressoPorId.size === 0) {
    return null;
  }

  const emAndamento = exercicios
    .map((exercicio, indice) => ({
      exercicio,
      indice,
      progresso: progressoPorId.get(exercicio.id),
    }))
    .filter(
      (
        item,
      ): item is {
        exercicio: Exercicio;
        indice: number;
        progresso: ProgressoExercicio;
      } =>
        item.progresso !== undefined &&
        item.progresso.status !== "acertou" &&
        item.progresso.ultimaTentativaEm !== null,
    )
    .sort((a, b) => {
      const byDate =
        dataEmMilissegundos(b.progresso) -
        dataEmMilissegundos(a.progresso);
      return byDate || a.indice - b.indice;
    })[0];

  if (emAndamento) {
    return emAndamento.exercicio;
  }

  const estados = calcularEstadosMaterias(
    materias,
    exercicios,
    progressoPorId,
  );
  const materiasDisponiveis = [...materias]
    .sort((a, b) => b.ordem - a.ordem)
    .filter((materia) => estados.get(materia.id) === "desbloqueada");

  for (const materia of materiasDisponiveis) {
    const proximoNovo = exercicios.find(
      (exercicio) =>
        exercicio.materiaId === materia.id &&
        (progressoPorId.get(exercicio.id)?.status ?? "novo") === "novo",
    );
    if (proximoNovo) {
      return proximoNovo;
    }
  }

  return null;
}
