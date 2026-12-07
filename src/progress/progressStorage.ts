import type { ProgressoExercicio } from "../types/domain";

/** Incrementar ao alterar o formato persistido do progresso ou dos rascunhos. */
export const VERSAO_SCHEMA_PROGRESSO = 1;

export interface ProgressStorage {
  carregarProgressos(): Promise<ProgressoExercicio[]>;
  salvarProgresso(progresso: ProgressoExercicio): Promise<void>;
  carregarRascunho(exercicioId: string): Promise<string | null>;
  salvarRascunho(exercicioId: string, codigo: string): Promise<void>;
}

export class ProgressStorageError extends Error {
  readonly causa: unknown;

  constructor(message: string, cause: unknown) {
    super(message);
    this.name = "ProgressStorageError";
    this.causa = cause;
  }
}
