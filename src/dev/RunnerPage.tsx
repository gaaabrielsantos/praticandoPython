import { useState, useSyncExternalStore } from "react";
import { conditionalsExercises } from "../data/exercises/conditionals";
import {
  executarExercicio,
  getRunnerState,
  subscribeRunnerState,
} from "../python/pythonRunner";
import type { ResultadoExercicio } from "../types/domain";

export function RunnerPage() {
  const [selectedId, setSelectedId] = useState(conditionalsExercises[0]?.id ?? "");
  const [codigo, setCodigo] = useState(
    conditionalsExercises[0]?.codigoInicial ?? "",
  );
  const [resultado, setResultado] = useState<ResultadoExercicio | null>(null);
  const [erroDaInterface, setErroDaInterface] = useState<string | null>(null);
  const [executando, setExecutando] = useState(false);
  const runnerState = useSyncExternalStore(
    subscribeRunnerState,
    getRunnerState,
    getRunnerState,
  );
  const exercicio = conditionalsExercises.find(({ id }) => id === selectedId);

  function selectExercise(id: string): void {
    const nextExercise = conditionalsExercises.find((item) => item.id === id);
    setSelectedId(id);
    setCodigo(nextExercise?.codigoInicial ?? "");
    setResultado(null);
    setErroDaInterface(null);
  }

  async function runTests(): Promise<void> {
    if (!exercicio) {
      return;
    }

    setExecutando(true);
    setResultado(null);
    setErroDaInterface(null);
    try {
      setResultado(await executarExercicio(exercicio, codigo));
    } catch (error) {
      setErroDaInterface(
        error instanceof Error ? error.message : "Falha ao executar os testes.",
      );
    } finally {
      setExecutando(false);
    }
  }

  return (
    <main className="runner">
      <h1>Runner de desenvolvimento</h1>
      <p>
        Estado do Pyodide: <strong>{runnerState.estado}</strong>
        {runnerState.mensagem ? ` — ${runnerState.mensagem}` : ""}
      </p>

      <label className="field">
        Exercício
        <select
          value={selectedId}
          onChange={(event) => selectExercise(event.target.value)}
        >
          {conditionalsExercises.map((item) => (
            <option key={item.id} value={item.id}>
              {item.dificuldade} — {item.titulo}
            </option>
          ))}
        </select>
      </label>

      {exercicio && (
        <section aria-labelledby="exercise-title">
          <h2 id="exercise-title">{exercicio.titulo}</h2>
          <p>{exercicio.enunciado}</p>
        </section>
      )}

      <label className="field" htmlFor="python-code">
        Código Python
        <textarea
          id="python-code"
          rows={18}
          spellCheck={false}
          value={codigo}
          onChange={(event) => setCodigo(event.target.value)}
        />
      </label>

      <div className="actions">
        <button
          type="button"
          disabled={executando || runnerState.estado !== "pronto" || !exercicio}
          onClick={() => void runTests()}
        >
          {executando ? "Executando..." : "Executar testes"}
        </button>
        <button
          type="button"
          disabled={!exercicio}
          onClick={() => {
            setCodigo(exercicio?.solucaoReferencia ?? "");
            setResultado(null);
            setErroDaInterface(null);
          }}
        >
          Carregar solução de referência
        </button>
      </div>

      {erroDaInterface && <p role="alert">{erroDaInterface}</p>}

      {resultado && (
        <section aria-label="Resultados dos testes">
          <h2>{resultado.passouTodos ? "Todos passaram" : "Há testes com falha"}</h2>
          {resultado.resultados.map((item, index) => (
            <article className="test-result" key={`${resultado.exercicioId}-${index}`}>
              <h3>
                Teste {index + 1}: {item.passou ? "Passou" : "Falhou"}
              </h3>
              <p>Entradas: {JSON.stringify(item.teste.entradas)}</p>
              <p>Esperado: {item.teste.saidaEsperada}</p>
              <p>Obtido: {item.saidaObtida || "(sem saída)"}</p>
              <p>Estado: {item.execucao.status}</p>
              {item.execucao.saidaTruncada && (
                <p role="status">A saída foi truncada no limite de 100 KB.</p>
              )}
              {item.execucao.entradasNaoConsumidas > 0 && (
                <p>
                  Entradas não consumidas: {item.execucao.entradasNaoConsumidas}
                </p>
              )}
              {item.execucao.erro && (
                <p role="alert">
                  {item.execucao.erro.mensagemAmigavel}
                  {item.execucao.erro.linha
                    ? ` (linha ${item.execucao.erro.linha})`
                    : ""}
                </p>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
