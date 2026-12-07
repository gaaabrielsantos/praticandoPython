import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CodeEditor } from "../components/CodeEditor";
import { conditionalsExercises } from "../data/exercises/conditionals";
import { condicionais } from "../data/subjects";
import { progressStorage } from "../progress/localStorageProgressStorage";
import {
  criarProgressoInicial,
  escolherProximoExercicio,
  registrarDicaUsada,
  registrarExercicioPulado,
  registrarResultadoTentativa,
  registrarSolucaoVista,
} from "../progress/progressLogic";
import {
  executarExercicio,
  getRunnerState,
  subscribeRunnerState,
} from "../python/pythonRunner";
import type {
  Dificuldade,
  ProgressoExercicio,
  ResultadoExercicio,
} from "../types/domain";

const LABEL_DIFFICULTY: Record<Dificuldade, string> = {
  facil: "Fácil",
  medio: "Médio",
  dificil: "Difícil",
};

function visibleWhitespace(value: string): string {
  return value
    .replaceAll(" ", "·")
    .replaceAll("\t", "→")
    .replaceAll("\n", "↵\n");
}

function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

function mergeProgress(
  progressos: ProgressoExercicio[],
  progresso: ProgressoExercicio,
): ProgressoExercicio[] {
  return [
    ...progressos.filter(
      (existing) => existing.exercicioId !== progresso.exercicioId,
    ),
    progresso,
  ];
}

interface OutputDifferenceProps {
  esperado: string;
  obtido: string;
}

function OutputDifference({ esperado, obtido }: OutputDifferenceProps) {
  return (
    <div className="output-difference">
      <div>
        <h4>Esperado</h4>
        <pre>{esperado ? visibleWhitespace(esperado) : "(vazio)"}</pre>
      </div>
      <div>
        <h4>Obtido</h4>
        <pre>{obtido ? visibleWhitespace(obtido) : "(vazio)"}</pre>
      </div>
    </div>
  );
}

export function ExercisePage() {
  const { exercicioId } = useParams();
  const navigate = useNavigate();
  const exercicio = conditionalsExercises.find(
    (item) => item.id === exercicioId,
  );
  const [codigo, setCodigo] = useState(exercicio?.codigoInicial ?? "");
  const [progressos, setProgressos] = useState<ProgressoExercicio[]>([]);
  const [dadosCarregados, setDadosCarregados] = useState(false);
  const [resultado, setResultado] = useState<ResultadoExercicio | null>(null);
  const [executando, setExecutando] = useState(false);
  const [dicasReveladas, setDicasReveladas] = useState(0);
  const [solucaoVisivel, setSolucaoVisivel] = useState(false);
  const [avisoStorage, setAvisoStorage] = useState<string | null>(null);
  const [erroInterface, setErroInterface] = useState<string | null>(null);
  const runnerState = useSyncExternalStore(
    subscribeRunnerState,
    getRunnerState,
    getRunnerState,
  );

  const progresso = useMemo(
    () =>
      exercicio
        ? progressos.find((item) => item.exercicioId === exercicio.id) ??
          criarProgressoInicial(exercicio.id)
        : null,
    [exercicio, progressos],
  );

  useEffect(() => {
    let active = true;
    const currentExercise = exercicio;
    setDadosCarregados(false);
    setResultado(null);
    setDicasReveladas(0);
    setSolucaoVisivel(false);
    setErroInterface(null);
    setAvisoStorage(null);

    if (!currentExercise) {
      setProgressos([]);
      setCodigo("");
      setDadosCarregados(true);
      return () => {
        active = false;
      };
    }

    const exerciseId = currentExercise.id;
    const initialCode = currentExercise.codigoInicial;
    setCodigo(initialCode);

    async function loadExerciseData(): Promise<void> {
      const [progressResult, draftResult] = await Promise.allSettled([
        progressStorage.carregarProgressos(),
        progressStorage.carregarRascunho(exerciseId),
      ]);
      if (!active) {
        return;
      }

      const warnings: string[] = [];
      const savedProgress =
        progressResult.status === "fulfilled" ? progressResult.value : [];
      if (progressResult.status === "rejected") {
        warnings.push(
          errorMessage(
            progressResult.reason,
            "Não foi possível carregar o progresso local.",
          ),
        );
      }
      if (draftResult.status === "rejected") {
        warnings.push(
          errorMessage(
            draftResult.reason,
            "Não foi possível carregar o rascunho local.",
          ),
        );
      }

      setProgressos(savedProgress);
      setCodigo(
        draftResult.status === "fulfilled" && draftResult.value !== null
          ? draftResult.value
          : initialCode,
      );
      setAvisoStorage(warnings.length > 0 ? warnings.join(" ") : null);
      setDadosCarregados(true);
    }

    void loadExerciseData();
    return () => {
      active = false;
    };
  }, [exercicio?.id]);

  useEffect(() => {
    const currentExercise = exercicio;
    if (!currentExercise || !dadosCarregados) {
      return;
    }
    const exerciseId = currentExercise.id;
    const timer = window.setTimeout(() => {
      void progressStorage
        .salvarRascunho(exerciseId, codigo)
        .catch((error: unknown) => {
          setAvisoStorage(
            errorMessage(error, "Não foi possível salvar o rascunho local."),
          );
        });
    }, 500);
    return () => window.clearTimeout(timer);
  }, [codigo, dadosCarregados, exercicio?.id]);

  if (!exercicio || !progresso) {
    return (
      <main className="route-message">
        <h1>Exercício não encontrado</h1>
        <p>O identificador informado não corresponde a um exercício disponível.</p>
        <Link to="/">Voltar ao início</Link>
      </main>
    );
  }

  const currentExercise = exercicio;
  const currentProgress = progresso;
  const failingAttempts =
    progresso.tentativas >= 3 && progresso.status !== "acertou";
  const todosPassaram =
    resultado !== null &&
    resultado.passouTodos &&
    resultado.resultados.length === exercicio.testes.length;

  function persistProgress(nextProgress: ProgressoExercicio): void {
    setProgressos((previous) => mergeProgress(previous, nextProgress));
    void progressStorage.salvarProgresso(nextProgress).catch((error: unknown) => {
      setAvisoStorage(
        errorMessage(error, "Não foi possível salvar o progresso local."),
      );
    });
  }

  async function runTests(): Promise<void> {
    if (executando || runnerState.estado !== "pronto" || !dadosCarregados) {
      return;
    }
    setExecutando(true);
    setResultado(null);
    setErroInterface(null);
    try {
      const nextResult = await executarExercicio(currentExercise, codigo);
      setResultado(nextResult);
      const nextProgress = registrarResultadoTentativa(
        currentProgress,
        nextResult,
        new Date().toISOString(),
      );
      if (nextProgress !== currentProgress) {
        persistProgress(nextProgress);
      }
    } catch (error) {
      setErroInterface(
        errorMessage(error, "Não foi possível executar os testes."),
      );
    } finally {
      setExecutando(false);
    }
  }

  function revealHint(): void {
    if (dicasReveladas >= currentExercise.dicas.length) {
      return;
    }
    setDicasReveladas((count) => count + 1);
    if (dicasReveladas === 0) {
      persistProgress(registrarDicaUsada(currentProgress));
    }
  }

  function revealSolution(): void {
    const openingSolution = !solucaoVisivel;
    if (
      openingSolution &&
      !currentProgress.viuSolucao &&
      !window.confirm(
        "Ver a solução marca este exercício para revisão. Deseja continuar?",
      )
    ) {
      return;
    }
    setSolucaoVisivel((visible) => !visible);
    if (openingSolution) {
      persistProgress(
        registrarSolucaoVista(currentProgress, new Date().toISOString()),
      );
    }
  }

  function getNextSelection(
    progressosAtualizados: ProgressoExercicio[],
  ): void {
    const group = conditionalsExercises.filter(
      (item) =>
        item.materiaId === currentExercise.materiaId &&
        item.dificuldade === currentExercise.dificuldade,
    );
    const next = escolherProximoExercicio(
      group,
      progressosAtualizados,
      currentExercise.id,
    );
    if (next.tipo === "exercicio") {
      navigate(`/exercicio/${next.exercicio.id}`);
    } else {
      navigate(
        `/praticar/${currentExercise.materiaId}/${currentExercise.dificuldade}`,
      );
    }
  }

  function skipExercise(): void {
    if (!window.confirm("Pular este exercício? Ele será marcado como pulado.")) {
      return;
    }
    const nextProgress = registrarExercicioPulado(
      currentProgress,
      new Date().toISOString(),
    );
    const updatedProgresses = mergeProgress(progressos, nextProgress);
    persistProgress(nextProgress);
    getNextSelection(updatedProgresses);
  }

  function continueAfterSuccess(): void {
    getNextSelection(progressos);
  }

  return (
    <main className="exercise-page">
      <div className="exercise-layout">
        <section className="exercise-prompt" aria-labelledby="exercise-title">
          <header className="exercise-header">
            <p className="eyebrow">Prática de Python</p>
            <h1 id="exercise-title">{exercicio.titulo}</h1>
            <div className="badges" aria-label="Matéria e dificuldade">
              <span className="badge">{condicionais.titulo}</span>
              <span className="badge">{LABEL_DIFFICULTY[exercicio.dificuldade]}</span>
            </div>
          </header>
          <div className="exercise-description">
            <h2>Enunciado</h2>
            <p>{exercicio.enunciado}</p>
          </div>
          <div className="concepts">
            <h2>Conceitos relacionados</h2>
            <ul>
              {exercicio.conceitos.map((concept) => (
                <li key={concept}>{concept}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="editor-panel" aria-label="Editor Python">
          <div className="panel-heading">
            <h2>Seu código</h2>
            <span className="shortcut-hint">Ctrl/Cmd + Enter para executar</span>
          </div>
          {dadosCarregados ? (
            <CodeEditor
              valor={codigo}
              aoMudar={setCodigo}
              aoExecutar={() => void runTests()}
            />
          ) : (
            <p aria-live="polite">Carregando seu rascunho...</p>
          )}
        </section>

        <section className="action-panel" aria-label="Ações do exercício">
          <div className="runner-status" role="status" aria-live="polite">
            Estado do Python: <strong>{runnerState.estado}</strong>
            {runnerState.mensagem ? ` — ${runnerState.mensagem}` : ""}
          </div>
          <div className="exercise-actions">
            <button
              type="button"
              className="primary-button"
              disabled={
                !dadosCarregados ||
                executando ||
                runnerState.estado !== "pronto"
              }
              onClick={() => void runTests()}
              aria-label="Executar testes do exercício"
            >
              {executando ? "Executando..." : "Executar testes"}
            </button>
            <button
              type="button"
              disabled={!dadosCarregados}
              onClick={() => {
                if (
                  window.confirm(
                    "Restaurar o código inicial? O código escrito será substituído.",
                  )
                ) {
                  setCodigo(exercicio.codigoInicial);
                  setResultado(null);
                }
              }}
              aria-label="Restaurar código inicial"
            >
              Restaurar código inicial
            </button>
            <button
              type="button"
              className={failingAttempts ? "encouraged-action" : ""}
              disabled={!dadosCarregados}
              onClick={skipExercise}
              aria-label="Pular exercício"
            >
              Pular exercício
            </button>
          </div>
          <p className="keyboard-hint">
            Tab insere quatro espaços. Parênteses e aspas são fechados
            automaticamente.
          </p>
        </section>

        <section
          className="results-panel"
          aria-label="Resultados dos testes"
          aria-live="polite"
          aria-atomic="false"
        >
          <h2>Resultados</h2>
          {erroInterface && (
            <p className="error-banner" role="alert">
              {erroInterface}
            </p>
          )}
          {!resultado && !erroInterface && (
            <p>Execute os testes para conferir sua solução.</p>
          )}
          {resultado && (
            <>
              <p className="result-summary">
                {resultado.resultados.filter((item) => item.passou).length} de{" "}
                {exercicio.testes.length} testes passaram
              </p>
              {resultado.resultados.map((item, index) => (
                <details
                  className={`test-result ${
                    item.passou ? "test-passed" : "test-failed"
                  }`}
                  key={`${exercicio.id}-${index}`}
                  open={!item.passou}
                >
                  <summary>
                    <span aria-hidden="true">{item.passou ? "✓" : "✗"}</span>{" "}
                    Teste {index + 1}: {item.passou ? "Passou" : "Falhou"}
                  </summary>
                  <div className="test-result-content">
                    <p>
                      <strong>Entradas:</strong>{" "}
                      <code>{JSON.stringify(item.teste.entradas)}</code>
                    </p>
                    <OutputDifference
                      esperado={item.teste.saidaEsperada}
                      obtido={item.saidaObtida}
                    />
                    {item.execucao.saidaTruncada && (
                      <p role="status">
                        A saída foi truncada no limite de 100 KB.
                      </p>
                    )}
                    {item.execucao.entradasNaoConsumidas > 0 && (
                      <p role="status">
                        Informação: {item.execucao.entradasNaoConsumidas} entrada(s)
                        não foram consumidas.
                      </p>
                    )}
                    {item.execucao.erro && (
                      <div className="error-banner">
                        <p>
                          {item.execucao.erro.mensagemAmigavel}
                          {item.execucao.erro.linha
                            ? ` (linha ${item.execucao.erro.linha})`
                            : ""}
                        </p>
                        <details>
                          <summary>Ver erro técnico</summary>
                          <pre>{item.execucao.erro.mensagemOriginal}</pre>
                        </details>
                      </div>
                    )}
                  </div>
                </details>
              ))}
              {todosPassaram && (
                <div className="success-banner">
                  <p>Excelente! Todos os testes passaram.</p>
                  <button type="button" onClick={continueAfterSuccess}>
                    Próximo exercício
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        <section
          className={`hints-panel ${failingAttempts ? "encouraged-panel" : ""}`}
          aria-labelledby="hints-title"
        >
          <h2 id="hints-title">Dicas</h2>
          {exercicio.dicas.slice(0, dicasReveladas).map((hint, index) => (
            <p className="hint-item" key={`${exercicio.id}-hint-${index}`}>
              <strong>Dica {index + 1}:</strong> {hint}
            </p>
          ))}
          {dicasReveladas < exercicio.dicas.length ? (
            <button
              type="button"
              className={failingAttempts ? "encouraged-action" : ""}
              disabled={!dadosCarregados}
              onClick={revealHint}
              aria-label={`Mostrar dica ${dicasReveladas + 1}`}
            >
              Mostrar dica {dicasReveladas + 1}
            </button>
          ) : (
            <p>Todas as dicas foram reveladas.</p>
          )}
        </section>

        <section
          className={`solution-panel ${failingAttempts ? "encouraged-panel" : ""}`}
          aria-labelledby="solution-title"
        >
          <h2 id="solution-title">Solução comentada</h2>
          <button
            type="button"
            className={failingAttempts ? "encouraged-action" : ""}
            disabled={!dadosCarregados}
            onClick={revealSolution}
            aria-expanded={solucaoVisivel}
          >
            {solucaoVisivel ? "Ocultar solução" : "Ver solução"}
          </button>
          {solucaoVisivel && (
            <div className="solution-content">
              <CodeEditor
                valor={exercicio.solucaoReferencia}
                aoMudar={() => undefined}
                aoExecutar={() => undefined}
                somenteLeitura
                ariaLabel="Solução de referência em Python"
              />
              <p>{exercicio.solucaoComentada}</p>
            </div>
          )}
        </section>
      </div>

      {avisoStorage && (
        <p className="storage-warning" role="status">
          {avisoStorage}
        </p>
      )}
      {!dadosCarregados && (
        <p className="visually-hidden" aria-live="polite">
          Carregando dados salvos do exercício.
        </p>
      )}
    </main>
  );
}
