import { describe, expect, it } from "vitest";
import { conditionalsExercises } from "../data/exercises/conditionals";
import type {
  CasoDeTeste,
  ProgressoExercicio,
  ResultadoExecucao,
  ResultadoExercicio,
} from "../types/domain";
import {
  criarProgressoInicial,
  escolherProximoExercicio,
  registrarDicaUsada,
  registrarExercicioPulado,
  registrarResultadoTentativa,
  registrarSolucaoVista,
} from "./progressLogic";

const caseData: CasoDeTeste = { entradas: [], saidaEsperada: "ok" };

function execution(status: ResultadoExecucao["status"]): ResultadoExecucao {
  return {
    status,
    stdout: "",
    saidaTruncada: false,
    entradasNaoConsumidas: 0,
  };
}

function exerciseResult(
  passed: boolean[],
  status: ResultadoExecucao["status"] = "ok",
): ResultadoExercicio {
  return {
    exercicioId: "cond-facil-01",
    passouTodos: passed.length > 0 && passed.every(Boolean),
    resultados: passed.map((passou) => ({
      teste: caseData,
      passou,
      saidaObtida: passou ? "ok" : "falhou",
      execucao: execution(status),
    })),
  };
}

describe("seleção do próximo exercício", () => {
  const exercises = conditionalsExercises.slice(0, 4);

  it("prioriza errou e revisar, respeitando a ordem do banco", () => {
    const progress: ProgressoExercicio[] = [
      { ...criarProgressoInicial(exercises[0].id), status: "revisar" },
      { ...criarProgressoInicial(exercises[1].id), status: "errou" },
    ];
    expect(escolherProximoExercicio(exercises, progress)).toMatchObject({
      tipo: "exercicio",
      exercicio: { id: exercises[1].id },
    });
  });

  it("prioriza revisar antes de novo e preserva a ordem dentro do mesmo status", () => {
    const progress: ProgressoExercicio[] = [
      { ...criarProgressoInicial(exercises[0].id), status: "novo" },
      { ...criarProgressoInicial(exercises[1].id), status: "revisar" },
    ];
    expect(escolherProximoExercicio(exercises, progress)).toMatchObject({
      tipo: "exercicio",
      exercicio: { id: exercises[1].id },
    });

    const bothFailed: ProgressoExercicio[] = [
      { ...criarProgressoInicial(exercises[0].id), status: "errou" },
      { ...criarProgressoInicial(exercises[1].id), status: "errou" },
    ];
    expect(escolherProximoExercicio(exercises, bothFailed)).toMatchObject({
      tipo: "exercicio",
      exercicio: { id: exercises[0].id },
    });
  });

  it("prioriza novo antes de pulado e pulado antes de acertou", () => {
    const progress: ProgressoExercicio[] = [
      { ...criarProgressoInicial(exercises[0].id), status: "pulado" },
      { ...criarProgressoInicial(exercises[1].id), status: "acertou" },
    ];
    expect(escolherProximoExercicio(exercises, progress)).toMatchObject({
      tipo: "exercicio",
      exercicio: { id: exercises[2].id },
    });

    const withoutNew = progress.concat({
      ...criarProgressoInicial(exercises[2].id),
      status: "acertou",
    }, {
      ...criarProgressoInicial(exercises[3].id),
      status: "acertou",
    });
    expect(escolherProximoExercicio(exercises, withoutNew)).toMatchObject({
      tipo: "exercicio",
      exercicio: { id: exercises[0].id },
    });
  });

  it("ignora temporariamente o exercício que acabou de ser pulado", () => {
    const progress = [
      { ...criarProgressoInicial(exercises[0].id), status: "pulado" as const },
      { ...criarProgressoInicial(exercises[1].id), status: "acertou" as const },
      { ...criarProgressoInicial(exercises[2].id), status: "acertou" as const },
      { ...criarProgressoInicial(exercises[3].id), status: "acertou" as const },
    ];
    expect(
      escolherProximoExercicio(exercises, progress, exercises[0].id),
    ).toMatchObject({
      tipo: "exercicio",
      exercicio: { id: exercises[1].id },
    });
  });

  it("marca a matéria/dificuldade concluída somente quando todos acertaram", () => {
    const progress = exercises.map((exercise) => ({
      ...criarProgressoInicial(exercise.id),
      status: "acertou" as const,
    }));
    expect(escolherProximoExercicio(exercises, progress)).toEqual({
      tipo: "concluida",
    });
    expect(escolherProximoExercicio([], [])).toEqual({
      tipo: "sem-exercicios",
    });
  });
});

describe("transições do progresso", () => {
  const attemptedAt = "2026-12-05T20:00:00.000Z";

  it("transita novo → errou → acertou e guarda tentativas/melhor resultado", () => {
    const initial = criarProgressoInicial("cond-facil-01");
    const failed = registrarResultadoTentativa(
      initial,
      exerciseResult([true, false, false]),
      attemptedAt,
    );
    expect(failed).toMatchObject({
      status: "errou",
      tentativas: 1,
      melhorResultado: 1,
      ultimaTentativaEm: attemptedAt,
    });

    const passed = registrarResultadoTentativa(
      failed,
      exerciseResult([true, true, true]),
      attemptedAt,
    );
    expect(passed).toMatchObject({
      status: "acertou",
      tentativas: 2,
      melhorResultado: 3,
    });
  });

  it("não conta erro de sintaxe como tentativa", () => {
    const initial = criarProgressoInicial("cond-facil-01");
    const updated = registrarResultadoTentativa(
      initial,
      exerciseResult([false], "erro_sintaxe"),
      attemptedAt,
    );
    expect(updated).toBe(initial);
  });

  it("não rebaixa acertou após falha e preserva o melhor resultado", () => {
    const solved = {
      ...criarProgressoInicial("cond-facil-01"),
      status: "acertou" as const,
      tentativas: 2,
      melhorResultado: 3,
    };
    const updated = registrarResultadoTentativa(
      solved,
      exerciseResult([true, false, false]),
      attemptedAt,
    );
    expect(updated).toMatchObject({
      status: "acertou",
      tentativas: 3,
      melhorResultado: 3,
    });
  });

  it("marca dica, solução e exercício pulado sem perder progresso existente", () => {
    const initial = criarProgressoInicial("cond-facil-01");
    const happenedAt = "2026-12-05T20:30:00.000Z";
    expect(registrarDicaUsada(initial).usouDica).toBe(true);
    expect(registrarSolucaoVista(initial, happenedAt)).toMatchObject({
      status: "revisar",
      viuSolucao: true,
      ultimaTentativaEm: happenedAt,
    });
    expect(
      registrarExercicioPulado(initial, happenedAt),
    ).toMatchObject({
      status: "pulado",
      ultimaTentativaEm: happenedAt,
    });

    const solved = { ...initial, status: "acertou" as const };
    expect(registrarSolucaoVista(solved, happenedAt)).toMatchObject({
      status: "acertou",
      ultimaTentativaEm: happenedAt,
    });
    expect(registrarExercicioPulado(solved, happenedAt)).toMatchObject({
      status: "acertou",
      ultimaTentativaEm: happenedAt,
    });
  });
});
