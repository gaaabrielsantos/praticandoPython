import { useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { indentUnit } from "@codemirror/language";
import { indentWithTab } from "@codemirror/commands";
import { keymap } from "@codemirror/view";
import { python } from "@codemirror/lang-python";
import { EditorView } from "@codemirror/view";

interface CodeEditorProps {
  valor: string;
  aoMudar: (valor: string) => void;
  aoExecutar: () => void;
  somenteLeitura?: boolean;
  ariaLabel?: string;
}

export function CodeEditor({
  valor,
  aoMudar,
  aoExecutar,
  somenteLeitura = false,
  ariaLabel = "Editor de código Python",
}: CodeEditorProps) {
  const extensions = useMemo(
    () => [
      python(),
      indentUnit.of("    "),
      keymap.of([
        indentWithTab,
        {
          key: "Mod-Enter",
          run: () => {
            aoExecutar();
            return true;
          },
        },
      ]),
      EditorView.contentAttributes.of({ "aria-label": ariaLabel }),
    ],
    [aoExecutar, ariaLabel],
  );

  return (
    <CodeMirror
      value={valor}
      onChange={aoMudar}
      extensions={extensions}
      height="420px"
      basicSetup
      editable={!somenteLeitura}
      readOnly={somenteLeitura}
      className="code-editor"
      aria-label={ariaLabel}
      aria-disabled={somenteLeitura}
    />
  );
}
