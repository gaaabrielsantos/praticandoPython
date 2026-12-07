import type {
  Exercicio,
  ErroExecucao,
  ResultadoExecucao,
  ResultadoExercicio,
  ResultadoTeste,
} from "../types/domain";
import { traduzirErroPython } from "./friendlyErrors";
import { saidasCorrespondem } from "./outputComparison";
import type { EstadoPython, WorkerResponse } from "./protocol";

const TEST_TIMEOUT_MS = 5_000;

export interface EstadoRunner {
  estado: EstadoPython;
  mensagem?: string;
}

interface PendingRequest {
  resolve: (response: WorkerResponse) => void;
  reject: (error: Error) => void;
  timer?: ReturnType<typeof setTimeout>;
}

let worker: Worker | null = null;
let initializing: Promise<void> | null = null;
let runnerState: EstadoRunner = { estado: "carregando" };
let requestSequence = 0;
let executionQueue: Promise<void> = Promise.resolve();

const pendingRequests = new Map<string, PendingRequest>();
const stateListeners = new Set<() => void>();

function nextRequestId(): string {
  requestSequence += 1;
  return `python-runner-${requestSequence}`;
}

function publishState(state: EstadoRunner): void {
  runnerState = state;
  for (const listener of stateListeners) {
    listener();
  }
}

export function getRunnerState(): EstadoRunner {
  return runnerState;
}

export function subscribeRunnerState(listener: () => void): () => void {
  stateListeners.add(listener);
  return () => stateListeners.delete(listener);
}

function settlePending(id: string, response: WorkerResponse): void {
  const pending = pendingRequests.get(id);
  if (!pending) {
    return;
  }
  pendingRequests.delete(id);
  if (pending.timer) {
    clearTimeout(pending.timer);
  }
  pending.resolve(response);
}

function rejectPendingRequests(instance: Worker, error: Error): void {
  if (instance !== worker) {
    return;
  }

  publishState({ estado: "erro", mensagem: error.message });
  for (const [id, pending] of pendingRequests) {
    pendingRequests.delete(id);
    if (pending.timer) {
      clearTimeout(pending.timer);
    }
    pending.reject(error);
  }
}

function attachWorkerListeners(instance: Worker): void {
  instance.addEventListener("message", (event: MessageEvent<WorkerResponse>) => {
    if (instance !== worker) {
      return;
    }

    const response = event.data;
    if (response.tipo === "estado") {
      publishState({
        estado: response.estado,
        ...(response.mensagem ? { mensagem: response.mensagem } : {}),
      });

      if (response.estado !== "carregando") {
        settlePending(response.id, response);
      }
      return;
    }

    settlePending(response.id, response);
  });

  instance.addEventListener("error", (event) => {
    event.preventDefault();
    rejectPendingRequests(instance, new Error(event.message || "Falha no Web Worker."));
  });

  instance.addEventListener("messageerror", () => {
    rejectPendingRequests(
      instance,
      new Error("Não foi possível ler uma mensagem do Web Worker."),
    );
  });
}

function ensureWorker(): Promise<void> {
  if (worker && runnerState.estado === "pronto") {
    return Promise.resolve();
  }
  if (worker && runnerState.estado === "erro") {
    return Promise.resolve();
  }
  if (initializing) {
    return initializing;
  }

  publishState({ estado: "carregando" });

  try {
    worker = new Worker(new URL("./pyodide.worker.ts", import.meta.url), {
      type: "module",
    });
  } catch (error) {
    publishState({
      estado: "erro",
      mensagem:
        error instanceof Error ? error.message : "Não foi possível iniciar o worker.",
    });
    return Promise.resolve();
  }

  const instance = worker;
  attachWorkerListeners(instance);
  const id = nextRequestId();

  let finishInitialization: (() => void) | undefined;
  const initializationPromise = new Promise<void>((resolve) => {
    finishInitialization = resolve;
  });
  initializing = initializationPromise;

  pendingRequests.set(id, {
    resolve: () => finishInitialization?.(),
    reject: (error) => {
      publishState({ estado: "erro", mensagem: error.message });
      finishInitialization?.();
    },
  });

  initializationPromise.finally(() => {
    if (initializing === initializationPromise) {
      initializing = null;
    }
  });

  instance.postMessage({
    id,
    tipo: "inicializar",
    baseUrl: import.meta.env.BASE_URL,
  });

  return initializationPromise;
}

export function initializePythonRunner(): Promise<void> {
  return ensureWorker();
}

function makeErrorExecution(
  type: string,
  message: string,
  inputsRemaining: number,
  friendly?: string,
): ResultadoExecucao {
  const error: ErroExecucao = friendly
    ? {
        tipo: type,
        mensagemOriginal: message,
        mensagemAmigavel: friendly,
      }
    : traduzirErroPython(type, message);

  return {
    status: "erro_execucao",
    stdout: "",
    saidaTruncada: false,
    erro: error,
    entradasNaoConsumidas: inputsRemaining,
  };
}

function timeoutExecution(inputsRemaining: number): ResultadoExecucao {
  return {
    status: "timeout",
    stdout: "",
    saidaTruncada: false,
    erro: {
      tipo: "TimeoutError",
      mensagemOriginal: `A execução ultrapassou ${TEST_TIMEOUT_MS} ms.`,
      mensagemAmigavel:
        "Seu código demorou demais. Verifique se há um loop infinito",
    },
    entradasNaoConsumidas: inputsRemaining,
  };
}

function restartAfterTimeout(timedOutWorker: Worker): void {
  if (worker !== timedOutWorker) {
    return;
  }

  timedOutWorker.terminate();
  worker = null;
  initializing = null;
  publishState({ estado: "carregando" });
  void ensureWorker();
}

async function executeCase(
  codigo: string,
  entradas: string[],
): Promise<ResultadoExecucao> {
  await ensureWorker();
  if (!worker || runnerState.estado !== "pronto") {
    return makeErrorExecution(
      "WorkerInitializationError",
      runnerState.mensagem ?? "O executor Python não está pronto.",
      entradas.length,
    );
  }

  const activeWorker = worker;
  const id = nextRequestId();

  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      pendingRequests.delete(id);
      resolve(timeoutExecution(entradas.length));
      restartAfterTimeout(activeWorker);
    }, TEST_TIMEOUT_MS);

    pendingRequests.set(id, {
      timer,
      resolve: (response) => {
        if (response.tipo === "resultado") {
          resolve(response.resultado);
        } else {
          resolve(
            makeErrorExecution(
              "WorkerProtocolError",
              "O worker retornou uma resposta inesperada.",
              entradas.length,
            ),
          );
        }
      },
      reject: (error) => {
        resolve(makeErrorExecution("WorkerError", error.message, entradas.length));
      },
    });

    try {
      activeWorker.postMessage({
        id,
        tipo: "executar-caso",
        codigo,
        entradas,
      });
    } catch (error) {
      pendingRequests.delete(id);
      clearTimeout(timer);
      resolve(
        makeErrorExecution(
          "WorkerError",
          error instanceof Error ? error.message : "Falha ao enviar o código.",
          entradas.length,
        ),
      );
    }
  });
}

async function executeExercise(
  exercicio: Exercicio,
  codigoUsuario: string,
): Promise<ResultadoExercicio> {
  const resultados: ResultadoTeste[] = [];

  for (const teste of exercicio.testes) {
    const execucao = await executeCase(codigoUsuario, teste.entradas);
    const passou =
      execucao.status === "ok" &&
      saidasCorrespondem(execucao.stdout, teste.saidaEsperada);

    resultados.push({
      teste,
      passou,
      saidaObtida: execucao.stdout,
      execucao,
    });

    if (execucao.status === "erro_sintaxe") {
      break;
    }
  }

  return {
    exercicioId: exercicio.id,
    passouTodos:
      resultados.length === exercicio.testes.length &&
      resultados.every((resultado) => resultado.passou),
    resultados,
  };
}

export function executarExercicio(
  exercicio: Exercicio,
  codigoUsuario: string,
): Promise<ResultadoExercicio> {
  const execution = executionQueue.then(() =>
    executeExercise(exercicio, codigoUsuario),
  );
  executionQueue = execution.then(
    () => undefined,
    () => undefined,
  );
  return execution;
}
