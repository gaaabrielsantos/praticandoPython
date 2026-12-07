import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { loadPyodide } from "pyodide";
import type { Exercicio } from "../../types/domain";
import { saidasCorrespondem } from "../../python/outputComparison";
import { conditionalsExercises } from "./conditionals";
import { condicionais } from "../subjects";
import { executarSolucaoPython } from "./referenceTestUtils";

let pyodide: Awaited<ReturnType<typeof loadPyodide>>;

beforeAll(async () => {
  pyodide = await loadPyodide();
}, 120_000);

afterAll(() => {
  pyodide?.globals.destroy();
});

describe("Banco de exercícios de Condicionais", () => {
  it("tem ids únicos", () => {
    const ids = conditionalsExercises.map((exercise) => exercise.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("contém cinco exercícios por dificuldade", () => {
    for (const difficulty of ["facil", "medio", "dificil"] as const) {
      expect(
        conditionalsExercises.filter(
          (exercise) => exercise.dificuldade === difficulty,
        ),
      ).toHaveLength(5);
    }
  });

  it("associa todos os exercícios à matéria Condicionais", () => {
    expect(condicionais.id).toBe("condicionais");
    expect(conditionalsExercises).toHaveLength(15);
    expect(
      conditionalsExercises.every(
        (exercise) => exercise.materiaId === condicionais.id,
      ),
    ).toBe(true);
  });

  it("fornece três dicas e pelo menos três testes por exercício", () => {
    for (const exercise of conditionalsExercises) {
      expect(exercise.dicas, exercise.id).toHaveLength(3);
      expect(exercise.testes.length, exercise.id).toBeGreaterThanOrEqual(3);
    }
  });

  for (const exercise of conditionalsExercises) {
    describe(`${exercise.id} — ${exercise.titulo}`, () => {
      for (const [testIndex, testCase] of exercise.testes.entries()) {
        it(`passa no caso ${testIndex + 1}`, () => {
          const actual = executarSolucaoPython(
            pyodide,
            exercise.solucaoReferencia,
            testCase.entradas,
          );
          const failureDetails = [
            `Exercício: ${exercise.id} — ${exercise.titulo}`,
            `Entradas: ${JSON.stringify(testCase.entradas)}`,
            `Esperado: ${JSON.stringify(testCase.saidaEsperada)}`,
            `Obtido: ${JSON.stringify(actual)}`,
          ].join("\n");

          expect(
            saidasCorrespondem(actual, testCase.saidaEsperada),
            failureDetails,
          ).toBe(true);
        });
      }
    });
  }
});
