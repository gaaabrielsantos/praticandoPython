import { describe, expect, it } from "vitest";
import type {
  Dificuldade,
  Exercicio,
  Materia,
  ProgressoExercicio,
} from "../types/domain";
import { criarProgressoInicial } from "./progressLogic";
import {
  avaliarProgressao,
  calcularEstadosMaterias,
  contarExerciciosParaRevisar,
  encontrarExercicioParaContinuar,
  resumirDificuldade,
  resumirMateria,
  resumirProgressoGeral,
  sugerirProgressao,
} from "./progressao";

function criarMateria(id: string, ordem: number): Materia {
  return {
    id,
    titulo: id,
    descricao: `Matéria ${id}`,
    ordem,
  };
}

function criarExercicio(
  id: string,
  materiaId: string,
  dificuldade: Dificuldade,
): Exercicio {
  return {
    id,
    materiaId,
    dificuldade,
    titulo: id,
    enunciado: "Leia um valor e exiba o resultado.",
    codigoInicial: "# Escreva seu código abaixo.",
    testes: [{ entradas: ["1"], saidaEsperada: "1" }],
    dicas: ["Conceito", "Estrutura", "Passos"],
    solucaoReferencia: 'print(input())',
    solucaoComentada: "Exibe a entrada.",
    conceitos: ["input", "print"],
  };
}

function criarProgresso(
  exercicio: Exercicio,
  status: ProgressoExercicio["status"],
  data: string | null,
  ajuda: "limpo" | "dica" | "solucao" = "limpo",
): ProgressoExercicio {
  return {
    ...criarProgressoInicial(exercicio.id),
    status,
    ultimaTentativaEm: data,
    usouDica: ajuda === "dica",
    viuSolucao: ajuda === "solucao",
  };
}

function mapearProgressos(
  exercicios: Exercicio[],
  status: ProgressoExercicio["status"][],
  ajuda: Array<"limpo" | "dica" | "solucao"> = [],
): Map<string, ProgressoExercicio> {
  return new Map(
    exercicios.map((exercicio, index) => [
      exercicio.id,
      criarProgresso(
        exercicio,
        status[index],
        new Date(Date.UTC(2026, 0, index + 1)).toISOString(),
        ajuda[index] ?? "limpo",
      ),
    ]),
  );
}

function exerciciosDaDificuldade(
  materiaId: string,
  dificuldade: Dificuldade,
  quantidade: number,
  prefixo = `${materiaId}-${dificuldade}`,
): Exercicio[] {
  return Array.from({ length: quantidade }, (_, index) =>
    criarExercicio(
      `${prefixo}-${String(index + 1).padStart(2, "0")}`,
      materiaId,
      dificuldade,
    ),
  );
}

const umaMateria = [criarMateria("condicionais", 2)];

describe("avaliação da progressão", () => {
  it("não sugere mudança quando há menos de três exercícios avaliados", () => {
    const exercises = exerciciosDaDificuldade("condicionais", "facil", 2);
    const progress = mapearProgressos(exercises, ["acertou", "errou"]);
    const suggestion = sugerirProgressao(
      umaMateria,
      exercises,
      progress,
      "condicionais",
      "facil",
    );

    expect(suggestion.tipo).toBe("dados-insuficientes");
    expect(suggestion.avaliacao.tamanhoJanela).toBe(2);
  });

  it("sugere médio com cinco acertos limpos no fácil", () => {
    const exercises = exerciciosDaDificuldade("condicionais", "facil", 5);
    const suggestion = sugerirProgressao(
      umaMateria,
      exercises,
      mapearProgressos(exercises, Array(5).fill("acertou")),
      "condicionais",
      "facil",
    );

    expect(suggestion).toMatchObject({
      tipo: "subir",
      destino: "medio",
      avaliacao: { taxaLimpa: 1, taxaAcerto: 1 },
    });
  });

  it("sugere subir no limiar exato de quatro acertos limpos em cinco", () => {
    const exercises = exerciciosDaDificuldade("condicionais", "facil", 5);
    const suggestion = sugerirProgressao(
      umaMateria,
      exercises,
      mapearProgressos(exercises, [
        "acertou",
        "acertou",
        "acertou",
        "acertou",
        "errou",
      ]),
      "condicionais",
      "facil",
    );

    expect(suggestion.tipo).toBe("subir");
    expect(suggestion.avaliacao.taxaLimpa).toBe(0.8);
  });

  it("mantém o nível com três acertos limpos e dois acertos com ajuda", () => {
    const exercises = exerciciosDaDificuldade("condicionais", "facil", 5);
    const progress = mapearProgressos(
      exercises,
      Array(5).fill("acertou"),
      ["limpo", "limpo", "limpo", "dica", "solucao"],
    );
    const suggestion = sugerirProgressao(
      umaMateria,
      exercises,
      progress,
      "condicionais",
      "facil",
    );

    expect(suggestion.tipo).toBe("manter");
    expect(suggestion.avaliacao.taxaLimpa).toBe(0.6);
    expect(suggestion.avaliacao.taxaAcerto).toBe(1);
  });

  it("sugere descer com 20% ou exatamente 40% de acertos", () => {
    const exercises = exerciciosDaDificuldade("condicionais", "medio", 5);
    const lowResult = sugerirProgressao(
      umaMateria,
      exercises,
      mapearProgressos(exercises, [
        "acertou",
        "errou",
        "pulado",
        "revisar",
        "errou",
      ]),
      "condicionais",
      "medio",
    );
    const thresholdResult = sugerirProgressao(
      umaMateria,
      exercises,
      mapearProgressos(exercises, [
        "acertou",
        "acertou",
        "errou",
        "pulado",
        "revisar",
      ]),
      "condicionais",
      "medio",
    );

    expect(lowResult).toMatchObject({
      tipo: "descer",
      destino: "facil",
      avaliacao: { taxaAcerto: 0.2 },
    });
    expect(thresholdResult).toMatchObject({
      tipo: "descer",
      avaliacao: { taxaAcerto: 0.4 },
    });
  });

  it("classifica difícil como dominada e fácil com baixo acerto como revisão", () => {
    const difficult = exerciciosDaDificuldade(
      "condicionais",
      "dificil",
      5,
    );
    const easy = exerciciosDaDificuldade("condicionais", "facil", 5);

    expect(
      sugerirProgressao(
        umaMateria,
        difficult,
        mapearProgressos(difficult, Array(5).fill("acertou")),
        "condicionais",
        "dificil",
      ).tipo,
    ).toBe("dominada");
    expect(
      sugerirProgressao(
        umaMateria,
        easy,
        mapearProgressos(easy, [
          "acertou",
          "errou",
          "pulado",
          "revisar",
          "errou",
        ]),
        "condicionais",
        "facil",
      ).tipo,
    ).toBe("revisar");
  });

  it("conta pulado e revisar como falhas e ignora exercícios novos", () => {
    const exercises = exerciciosDaDificuldade("condicionais", "facil", 5);
    const progress = new Map([
      [
        exercises[0].id,
        criarProgresso(exercises[0], "pulado", "2026-01-05T00:00:00.000Z"),
      ],
      [
        exercises[1].id,
        criarProgresso(exercises[1], "revisar", "2026-01-04T00:00:00.000Z"),
      ],
      [
        exercises[2].id,
        criarProgresso(exercises[2], "acertou", "2026-01-03T00:00:00.000Z"),
      ],
      [exercises[3].id, criarProgressoInicial(exercises[3].id)],
    ]);

    const evaluation = avaliarProgressao(
      exercises,
      progress,
      "condicionais",
      "facil",
    );

    expect(evaluation).toMatchObject({
      tamanhoJanela: 3,
      acertosLimpos: 1,
      falhas: 2,
      taxaLimpa: 1 / 3,
    });
    expect(evaluation.exerciciosAvaliados).not.toContain(exercises[3].id);
  });

  it("usa os cinco exercícios mais recentes, não os primeiros do banco", () => {
    const exercises = exerciciosDaDificuldade("condicionais", "facil", 6);
    const progress = new Map<string, ProgressoExercicio>();
    exercises.forEach((exercicio, index) => {
      const status =
        index <= 3 ? "acertou" : "errou";
      const day = index + 1;
      progress.set(
        exercicio.id,
        criarProgresso(
          exercicio,
          status,
          `2026-01-${String(day).padStart(2, "0")}T00:00:00.000Z`,
        ),
      );
    });

    const suggestion = sugerirProgressao(
      umaMateria,
      exercises,
      progress,
      "condicionais",
      "facil",
    );

    expect(suggestion.tipo).toBe("manter");
    expect(suggestion.avaliacao.exerciciosAvaliados).toEqual([
      exercises[5].id,
      exercises[4].id,
      exercises[3].id,
      exercises[2].id,
      exercises[1].id,
    ]);
  });
});

describe("desbloqueio de matérias", () => {
  const materias = [
    criarMateria("condicionais", 2),
    criarMateria("lacos", 3),
    criarMateria("listas", 4),
  ];
  const progressExercises = [
    ...exerciciosDaDificuldade("condicionais", "medio", 5),
    ...exerciciosDaDificuldade("lacos", "medio", 5),
    ...exerciciosDaDificuldade("listas", "facil", 2),
  ];

  it("desbloqueia a próxima matéria com quatro de cinco acertos médios", () => {
    const progress = mapearProgressos(
      progressExercises.slice(0, 5),
      ["acertou", "acertou", "acertou", "acertou", "errou"],
    );
    const states = calcularEstadosMaterias(
      materias,
      progressExercises,
      progress,
    );

    expect(states.get("condicionais")).toBe("desbloqueada");
    expect(states.get("lacos")).toBe("desbloqueada");
    expect(states.get("listas")).toBe("bloqueada");
  });

  it("mantém a próxima matéria bloqueada com três de cinco acertos", () => {
    const progress = mapearProgressos(
      progressExercises.slice(0, 5),
      ["acertou", "acertou", "acertou", "errou", "errou"],
    );
    const states = calcularEstadosMaterias(
      materias,
      progressExercises,
      progress,
    );

    expect(states.get("lacos")).toBe("bloqueada");
  });

  it("marca matérias vazias como em breve e pula-as na cadeia", () => {
    const materiasComVazias = [
      materias[0],
      criarMateria("fundamentos", 1),
      criarMateria("dicionarios", 5),
      materias[1],
    ];
    const progress = mapearProgressos(
      progressExercises.slice(0, 5),
      ["acertou", "acertou", "acertou", "acertou", "errou"],
    );
    const states = calcularEstadosMaterias(
      materiasComVazias,
      progressExercises,
      progress,
    );

    expect(states.get("fundamentos")).toBe("em_breve");
    expect(states.get("dicionarios")).toBe("em_breve");
    expect(states.get("lacos")).toBe("desbloqueada");
  });

  it("deriva o desbloqueio do progresso atual sem persistir estados", () => {
    const completed = mapearProgressos(
      progressExercises.slice(0, 5),
      ["acertou", "acertou", "acertou", "acertou", "acertou"],
    );
    expect(
      calcularEstadosMaterias(
        materias,
        progressExercises,
        completed,
      ).get("lacos"),
    ).toBe("desbloqueada");
    expect(
      calcularEstadosMaterias(materias, progressExercises, new Map()).get(
        "lacos",
      ),
    ).toBe("bloqueada");
  });
});

describe("resumos e continuação", () => {
  const firstMatter = criarMateria("condicionais", 1);
  const secondMatter = criarMateria("lacos", 2);
  const allExercises = [
    ...exerciciosDaDificuldade("condicionais", "facil", 2),
    ...exerciciosDaDificuldade("condicionais", "medio", 5),
    ...exerciciosDaDificuldade("lacos", "facil", 1),
  ];

  it("resume dificuldade, matéria, progresso geral e itens para revisão", () => {
    const progress = mapearProgressos(
      allExercises.slice(0, 3),
      ["acertou", "revisar", "errou"],
    );
    expect(
      resumirDificuldade(
        allExercises,
        progress,
        "condicionais",
        "facil",
      ),
    ).toEqual({
      acertados: 1,
      total: 2,
      percentual: 50,
      paraRevisar: 1,
    });
    expect(resumirMateria(allExercises, progress, "condicionais")).toEqual({
      acertados: 1,
      total: 7,
      percentual: 14,
    });
    expect(resumirProgressoGeral(allExercises, progress)).toEqual({
      acertados: 1,
      total: 8,
      percentual: 13,
    });
    expect(contarExerciciosParaRevisar(allExercises, progress)).toBe(2);
  });

  it("continua pelo exercício não resolvido com tentativa mais recente", () => {
    const progress = new Map([
      [
        allExercises[0].id,
        criarProgresso(allExercises[0], "errou", "2026-01-02T00:00:00.000Z"),
      ],
      [
        allExercises[1].id,
        criarProgresso(allExercises[1], "pulado", "2026-01-04T00:00:00.000Z"),
      ],
      [
        allExercises[2].id,
        criarProgresso(allExercises[2], "acertou", "2026-01-05T00:00:00.000Z"),
      ],
    ]);

    expect(
      encontrarExercicioParaContinuar(
        [firstMatter, secondMatter],
        allExercises,
        progress,
      )?.id,
    ).toBe(allExercises[1].id);
  });

  it("sem progresso não sugere continuar; com todos resolvidos não repete um acerto", () => {
    expect(
      encontrarExercicioParaContinuar(
        [firstMatter, secondMatter],
        allExercises,
        new Map(),
      ),
    ).toBeNull();

    const solved = mapearProgressos(
      allExercises,
      Array(allExercises.length).fill("acertou"),
    );
    expect(
      encontrarExercicioParaContinuar(
        [firstMatter, secondMatter],
        allExercises,
        solved,
      ),
    ).toBeNull();
  });

  it("sem tarefas pendentes escolhe o primeiro novo da matéria desbloqueada mais avançada", () => {
    const solvedFirst = mapearProgressos(
      allExercises.slice(0, 7),
      Array(7).fill("acertou"),
    );
    expect(
      encontrarExercicioParaContinuar(
        [firstMatter, secondMatter],
        allExercises,
        solvedFirst,
      )?.id,
    ).toBe(allExercises[7].id);
  });
});
