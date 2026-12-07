/// <reference lib="webworker" />

import type { PyodideInterface } from "pyodide";
import { traduzirErroPython } from "./friendlyErrors";
import type {
  ExecutarCasoRequest,
  WorkerRequest,
  WorkerResponse,
} from "./protocol";
import type { ResultadoExecucao } from "../types/domain";

const OUTPUT_LIMIT_BYTES = 100 * 1024;
const workerScope = self as DedicatedWorkerGlobalScope;

let pyodidePromise: Promise<PyodideInterface> | undefined;

interface PythonErrorPayload {
  tipo: string;
  mensagem: string;
  linha: number | null;
}

interface PythonRunPayload {
  status: "ok" | "erro_sintaxe" | "erro_execucao";
  stdout: string;
  saidaTruncada: boolean;
  entradasNaoConsumidas: number;
  erro: PythonErrorPayload | null;
}

function isPythonRunPayload(value: unknown): value is PythonRunPayload {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const payload = value as Record<string, unknown>;
  return (
    (payload.status === "ok" ||
      payload.status === "erro_sintaxe" ||
      payload.status === "erro_execucao") &&
    typeof payload.stdout === "string" &&
    typeof payload.saidaTruncada === "boolean" &&
    typeof payload.entradasNaoConsumidas === "number" &&
    (payload.erro === null || typeof payload.erro === "object")
  );
}

function postResponse(response: WorkerResponse): void {
  workerScope.postMessage(response);
}

function loadPyodideOnce(baseUrl: string): Promise<PyodideInterface> {
  if (pyodidePromise) {
    return pyodidePromise;
  }

  const runtimeBaseUrl = new URL("pyodide/", new URL(baseUrl, workerScope.location.origin));
  const runtimeModuleUrl = new URL("pyodide.mjs", runtimeBaseUrl);
  pyodidePromise = (async () => {
    const pyodideModule = (await import(
      /* @vite-ignore */ runtimeModuleUrl.href
    )) as typeof import("pyodide");
    return pyodideModule.loadPyodide({ indexURL: runtimeBaseUrl.href });
  })();

  return pyodidePromise;
}

function runPython(
  pyodide: PyodideInterface,
  request: ExecutarCasoRequest,
): ResultadoExecucao {
  const inputsProxy = pyodide.toPy(request.entradas);
  pyodide.globals.set("_runner_user_source", request.codigo);
  pyodide.globals.set("_runner_test_inputs", inputsProxy);
  pyodide.globals.set("_runner_result_json", "");

  try {
    pyodide.runPython(`
import builtins
import contextlib
import json
import traceback

class _OutputCapture:
    def __init__(self):
        self.parts = {"stdout": [], "stderr": []}
        self.total_bytes = 0
        self.truncated = False

    def write(self, stream, text):
        encoded = text.encode("utf-8", errors="replace")
        remaining = ${OUTPUT_LIMIT_BYTES} - self.total_bytes
        if len(encoded) > remaining:
            kept = encoded[:max(remaining, 0)].decode("utf-8", errors="ignore")
            self.parts[stream].append(kept)
            self.total_bytes += len(kept.encode("utf-8"))
            self.truncated = True
        elif encoded:
            self.parts[stream].append(text)
            self.total_bytes += len(encoded)
        return len(text)

    def value(self, stream):
        return "".join(self.parts[stream])

class _CappedStream:
    def __init__(self, capture, stream):
        self.capture = capture
        self.stream = stream

    def write(self, text):
        return self.capture.write(self.stream, text)

    def flush(self):
        pass

def _make_input(values):
    index = 0

    def _read(prompt=""):
        nonlocal index
        if index >= len(values):
            raise EOFError("Seu código pediu mais entradas do que o esperado")
        value = values[index]
        index += 1
        return value

    def _remaining():
        return len(values) - index

    return _read, _remaining

_capture = _OutputCapture()
_stdout_stream = _CappedStream(_capture, "stdout")
_stderr_stream = _CappedStream(_capture, "stderr")
_read_input, _remaining_inputs = _make_input(_runner_test_inputs)
_original_input = builtins.input
_status = "ok"
_error = None

try:
    builtins.input = _read_input
    with contextlib.redirect_stdout(_stdout_stream), contextlib.redirect_stderr(_stderr_stream):
        try:
            _compiled_user_code = compile(_runner_user_source, "<user_code>", "exec")
            _user_namespace = {"__name__": "__main__"}
            exec(_compiled_user_code, _user_namespace)
        except SyntaxError as exc:
            _status = "erro_sintaxe"
            _error = {
                "tipo": type(exc).__name__,
                "mensagem": str(exc),
                "linha": exc.lineno,
            }
        except SystemExit as exc:
            if exc.code not in (None, 0):
                _status = "erro_execucao"
                _user_frames = traceback.extract_tb(exc.__traceback__)
                _user_frame = next(
                    (frame for frame in reversed(_user_frames) if frame.filename == "<user_code>"),
                    None,
                )
                _error = {
                    "tipo": type(exc).__name__,
                    "mensagem": str(exc),
                    "linha": _user_frame.lineno if _user_frame else None,
                }
        except BaseException as exc:
            _status = "erro_execucao"
            _user_frames = traceback.extract_tb(exc.__traceback__)
            _user_frame = next(
                (frame for frame in reversed(_user_frames) if frame.filename == "<user_code>"),
                None,
            )
            _error = {
                "tipo": type(exc).__name__,
                "mensagem": str(exc),
                "linha": _user_frame.lineno if _user_frame else None,
            }
finally:
    builtins.input = _original_input

_runner_payload = {
    "status": _status,
    "stdout": _capture.value("stdout"),
    "saidaTruncada": _capture.truncated,
    "entradasNaoConsumidas": _remaining_inputs(),
    "erro": _error,
    "stderr": _capture.value("stderr"),
}
_runner_result_json = json.dumps(_runner_payload)
`);
    const rawPayload: unknown = pyodide.runPython("_runner_result_json");
    if (typeof rawPayload !== "string") {
      throw new Error("O executor Python retornou um resultado inválido.");
    }

    const parsedPayload: unknown = JSON.parse(rawPayload);
    if (!isPythonRunPayload(parsedPayload)) {
      throw new Error("O executor Python retornou um formato de resultado inválido.");
    }

    return {
      status: parsedPayload.status,
      stdout: parsedPayload.stdout,
      saidaTruncada: parsedPayload.saidaTruncada,
      entradasNaoConsumidas: parsedPayload.entradasNaoConsumidas,
      ...(parsedPayload.erro === null
        ? {}
        : {
            erro: traduzirErroPython(
              parsedPayload.erro.tipo,
              parsedPayload.erro.mensagem,
              parsedPayload.erro.linha ?? undefined,
            ),
          }),
    };
  } finally {
    pyodide.globals.delete("_runner_user_source");
    pyodide.globals.delete("_runner_test_inputs");
    pyodide.globals.delete("_runner_result_json");
    inputsProxy.destroy();
  }
}

function errorResult(message: string): ResultadoExecucao {
  return {
    status: "erro_execucao",
    stdout: "",
    saidaTruncada: false,
    erro: traduzirErroPython("WorkerError", message),
    entradasNaoConsumidas: 0,
  };
}

async function handleRequest(request: WorkerRequest): Promise<void> {
  if (request.tipo === "inicializar") {
    postResponse({
      id: request.id,
      tipo: "estado",
      estado: "carregando",
    });

    try {
      await loadPyodideOnce(request.baseUrl);
      postResponse({
        id: request.id,
        tipo: "estado",
        estado: "pronto",
      });
    } catch (error) {
      pyodidePromise = undefined;
      postResponse({
        id: request.id,
        tipo: "estado",
        estado: "erro",
        mensagem:
          error instanceof Error
            ? error.message
            : "Não foi possível carregar o Pyodide.",
      });
    }
    return;
  }

  try {
    const pyodide = await pyodidePromise;
    if (!pyodide) {
      throw new Error("O Pyodide ainda não foi inicializado.");
    }
    postResponse({
      id: request.id,
      tipo: "resultado",
      resultado: runPython(pyodide, request),
    });
  } catch (error) {
    postResponse({
      id: request.id,
      tipo: "resultado",
      resultado: errorResult(
        error instanceof Error ? error.message : "Falha ao executar Python.",
      ),
    });
  }
}

workerScope.addEventListener("message", (event: MessageEvent<WorkerRequest>) => {
  void handleRequest(event.data);
});
