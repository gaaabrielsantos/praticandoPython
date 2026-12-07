import type { loadPyodide } from "pyodide";

export type PyodideRuntime = Awaited<ReturnType<typeof loadPyodide>>;

export function executarSolucaoPython(
  pyodide: PyodideRuntime,
  codigo: string,
  entradas: string[],
): string {
  const inputsProxy = pyodide.toPy(entradas);
  pyodide.globals.set("_exercise_source", codigo);
  pyodide.globals.set("_case_inputs", inputsProxy);

  try {
    pyodide.runPython(`
import builtins
import contextlib
import io
from collections import deque

_input_queue = deque(_case_inputs)
_original_input = builtins.input
_captured_stdout = io.StringIO()
_captured_result = None

def _read_test_input(prompt=""):
    if not _input_queue:
        raise EOFError("A solução solicitou mais entradas do que o teste fornece.")
    return _input_queue.popleft()

try:
    builtins.input = _read_test_input
    try:
        with contextlib.redirect_stdout(_captured_stdout):
            exec(_exercise_source, {"__name__": "__main__"})
    except SystemExit:
        pass
    if _input_queue:
        raise AssertionError("A solução não consumiu todas as entradas do teste.")
    _captured_result = _captured_stdout.getvalue()
finally:
    builtins.input = _original_input
`);
    const output: unknown = pyodide.runPython("_captured_result");
    if (typeof output !== "string") {
      throw new Error("Pyodide não retornou stdout como texto.");
    }
    return output;
  } finally {
    for (const name of [
      "_exercise_source",
      "_case_inputs",
      "_captured_result",
      "_input_queue",
      "_original_input",
      "_captured_stdout",
      "_read_test_input",
    ]) {
      pyodide.globals.delete(name);
    }
    inputsProxy.destroy();
  }
}
