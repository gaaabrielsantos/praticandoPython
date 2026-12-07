import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { loadPyodide } from "pyodide";
import { saidasCorrespondem } from "../../python/outputComparison";
import type { Dificuldade } from "../../types/domain";
import {
  allExercises,
  builtInFunctionsExercises,
  dictionariesExercises,
  fundamentalsExercises,
  functionsExercises,
  librariesExercises,
  lambdaMapFilterExercises,
  listsExercises,
  loopsExercises,
} from "./index";
import { executarSolucaoPython } from "./referenceTestUtils";
import { calcularEstadosMaterias } from "../../progress/progressao";
import { condicionais, materias } from "../subjects";

let pyodide: Awaited<ReturnType<typeof loadPyodide>>;

beforeAll(async () => {
  pyodide = await loadPyodide();
}, 120_000);

afterAll(() => {
  pyodide?.globals.destroy();
});

describe("catálogo de exercícios", () => {
  it("mantém as nove matérias com ordem única e sequencial", () => {
    expect(materias).toHaveLength(9);
    expect(materias.map(({ ordem }) => ordem).sort((a, b) => a - b)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);
    expect(condicionais.ordem).toBe(2);
  });

  it("tem ids únicos, matérias existentes e prefixos coerentes", () => {
    const ids = allExercises.map(({ id }) => id);
    const matterIds = new Set(materias.map(({ id }) => id));
    const prefixes: Record<string, string> = {
      condicionais: "cond",
      lacos: "lac",
      listas: "lis",
      dicionarios: "dic",
      funcoes: "fun",
      "lambda-map-filter": "lam",
      "funcoes-built-in": "bui",
      fundamentos: "fnd",
      bibliotecas: "bib",
    };

    expect(allExercises).toHaveLength(135);
    expect(new Set(ids).size).toBe(ids.length);
    for (const exercise of allExercises) {
      expect(matterIds.has(exercise.materiaId), exercise.id).toBe(true);
      expect(exercise.id.startsWith(`${prefixes[exercise.materiaId]}-`)).toBe(
        true,
      );
    }
  });

  it.each([
    ["Laços", loopsExercises],
    ["Listas", listsExercises],
    ["Dicionários", dictionariesExercises],
    ["Funções", functionsExercises],
    ["Lambda, map e filter", lambdaMapFilterExercises],
    ["Funções built-in", builtInFunctionsExercises],
    ["Fundamentos", fundamentalsExercises],
    ["Bibliotecas", librariesExercises],
  ])("contém quinze exercícios de %s, cinco por dificuldade", (_, exercises) => {
    expect(exercises).toHaveLength(15);
    for (const difficulty of ["facil", "medio", "dificil"] satisfies Dificuldade[]) {
      expect(
        exercises.filter(
          (exercise) => exercise.dificuldade === difficulty,
        ),
      ).toHaveLength(5);
    }
  });

  it("fornece três dicas e pelo menos três testes por exercício", () => {
    for (const exercise of allExercises) {
      expect(exercise.dicas, exercise.id).toHaveLength(3);
      expect(exercise.testes.length, exercise.id).toBeGreaterThanOrEqual(3);
    }
  });

  it("desbloqueia Fundamentos e mantém as outras matérias bloqueadas sem progresso", () => {
    const estados = calcularEstadosMaterias(
      materias,
      allExercises,
      new Map(),
    );
    const materiasSemExercicios = materias.filter(
      (materia) =>
        !allExercises.some((exercise) => exercise.materiaId === materia.id),
    );

    expect(materiasSemExercicios).toHaveLength(0);
    expect(estados.get("fundamentos")).toBe("desbloqueada");
    expect(estados.get("condicionais")).toBe("bloqueada");
    expect(estados.get("lacos")).toBe("bloqueada");
    expect(estados.get("listas")).toBe("bloqueada");
    expect(estados.get("dicionarios")).toBe("bloqueada");
    expect(estados.get("funcoes")).toBe("bloqueada");
    expect(estados.get("lambda-map-filter")).toBe("bloqueada");
    expect(estados.get("funcoes-built-in")).toBe("bloqueada");
    expect(estados.get("bibliotecas")).toBe("bloqueada");
  });

  for (const exercise of [
    ...loopsExercises,
    ...listsExercises,
    ...dictionariesExercises,
    ...functionsExercises,
    ...lambdaMapFilterExercises,
    ...builtInFunctionsExercises,
    ...fundamentalsExercises,
    ...librariesExercises,
  ]) {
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
