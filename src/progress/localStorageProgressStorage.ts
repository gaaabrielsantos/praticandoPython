import type {
  ProgressoExercicio,
  StatusExercicio,
} from "../types/domain";
import {
  ProgressStorageError,
  VERSAO_SCHEMA_PROGRESSO,
  type ProgressStorage,
} from "./progressStorage";

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

interface StoredProgress {
  versaoSchema: number;
  progressos: ProgressoExercicio[];
}

interface StoredDraft {
  versaoSchema: number;
  codigo: string;
}

const STORAGE_PREFIX = "python-practice:app";
const PROGRESS_KEY = `${STORAGE_PREFIX}:progress`;
const VALID_STATUSES: StatusExercicio[] = [
  "novo",
  "acertou",
  "errou",
  "pulado",
  "revisar",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isProgressEntry(value: unknown): value is ProgressoExercicio {
  return (
    isRecord(value) &&
    typeof value.exercicioId === "string" &&
    typeof value.status === "string" &&
    VALID_STATUSES.some((status) => status === value.status) &&
    Number.isInteger(value.tentativas) &&
    Number(value.tentativas) >= 0 &&
    (typeof value.ultimaTentativaEm === "string" ||
      value.ultimaTentativaEm === null) &&
    typeof value.usouDica === "boolean" &&
    typeof value.viuSolucao === "boolean" &&
    Number.isInteger(value.melhorResultado) &&
    Number(value.melhorResultado) >= 0
  );
}

function decodeProgress(raw: string | null): ProgressoExercicio[] {
  if (raw === null) {
    return [];
  }

  const parsed: unknown = JSON.parse(raw);
  if (
    !isRecord(parsed) ||
    parsed.versaoSchema !== VERSAO_SCHEMA_PROGRESSO ||
    !Array.isArray(parsed.progressos) ||
    !parsed.progressos.every(isProgressEntry)
  ) {
    throw new Error("O formato do progresso salvo não é compatível.");
  }
  return parsed.progressos;
}

function decodeDraft(raw: string | null): string | null {
  if (raw === null) {
    return null;
  }

  const parsed: unknown = JSON.parse(raw);
  if (
    !isRecord(parsed) ||
    parsed.versaoSchema !== VERSAO_SCHEMA_PROGRESSO ||
    typeof parsed.codigo !== "string"
  ) {
    throw new Error("O formato do rascunho salvo não é compatível.");
  }
  return parsed.codigo;
}

export class LocalStorageProgressStorage implements ProgressStorage {
  constructor(
    private readonly storageProvider: () => StorageLike = () =>
      window.localStorage,
  ) {}

  async carregarProgressos(): Promise<ProgressoExercicio[]> {
    try {
      return decodeProgress(this.storageProvider().getItem(PROGRESS_KEY));
    } catch (error) {
      throw new ProgressStorageError(
        "Não foi possível ler o progresso local.",
        error,
      );
    }
  }

  async salvarProgresso(progresso: ProgressoExercicio): Promise<void> {
    try {
      const storage = this.storageProvider();
      const progressos = decodeProgress(storage.getItem(PROGRESS_KEY));
      const updated = [
        ...progressos.filter(
          (existing) => existing.exercicioId !== progresso.exercicioId,
        ),
        progresso,
      ];
      const value: StoredProgress = {
        versaoSchema: VERSAO_SCHEMA_PROGRESSO,
        progressos: updated,
      };
      storage.setItem(PROGRESS_KEY, JSON.stringify(value));
    } catch (error) {
      throw new ProgressStorageError(
        "Não foi possível salvar o progresso local. O armazenamento pode estar cheio ou indisponível.",
        error,
      );
    }
  }

  async carregarRascunho(exercicioId: string): Promise<string | null> {
    try {
      const key = this.draftKey(exercicioId);
      return decodeDraft(this.storageProvider().getItem(key));
    } catch (error) {
      throw new ProgressStorageError(
        "Não foi possível ler o rascunho local.",
        error,
      );
    }
  }

  async salvarRascunho(exercicioId: string, codigo: string): Promise<void> {
    try {
      const value: StoredDraft = {
        versaoSchema: VERSAO_SCHEMA_PROGRESSO,
        codigo,
      };
      this.storageProvider().setItem(
        this.draftKey(exercicioId),
        JSON.stringify(value),
      );
    } catch (error) {
      throw new ProgressStorageError(
        "Não foi possível salvar o rascunho local. O armazenamento pode estar cheio ou indisponível.",
        error,
      );
    }
  }

  private draftKey(exercicioId: string): string {
    return `${STORAGE_PREFIX}:draft:${encodeURIComponent(exercicioId)}`;
  }
}

export const progressStorage = new LocalStorageProgressStorage();
