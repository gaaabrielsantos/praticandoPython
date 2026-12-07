import { describe, expect, it } from "vitest";
import { criarProgressoInicial } from "./progressLogic";
import {
  LocalStorageProgressStorage,
} from "./localStorageProgressStorage";
import { ProgressStorageError } from "./progressStorage";

class MemoryStorage {
  private readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
}

describe("armazenamento local de progresso", () => {
  it("persiste progresso e rascunhos em chaves versionadas separadas", async () => {
    const memoryStorage = new MemoryStorage();
    const storage = new LocalStorageProgressStorage(() => memoryStorage);
    const progress = {
      ...criarProgressoInicial("cond-facil-01"),
      usouDica: true,
    };

    await storage.salvarProgresso(progress);
    await storage.salvarRascunho("cond-facil-01", "print('rascunho')");

    expect(await storage.carregarProgressos()).toEqual([progress]);
    expect(await storage.carregarRascunho("cond-facil-01")).toBe(
      "print('rascunho')",
    );
    expect(await storage.carregarRascunho("cond-facil-02")).toBeNull();
    expect(memoryStorage.getItem("python-practice:app:progress")).toContain(
      '"versaoSchema":1',
    );
    expect(
      memoryStorage.getItem("python-practice:app:draft:cond-facil-01"),
    ).toContain('"versaoSchema":1');
  });

  it("substitui o progresso do mesmo exercício sem duplicá-lo", async () => {
    const memoryStorage = new MemoryStorage();
    const storage = new LocalStorageProgressStorage(() => memoryStorage);
    const initial = criarProgressoInicial("cond-facil-01");
    await storage.salvarProgresso(initial);
    await storage.salvarProgresso({ ...initial, tentativas: 1 });

    expect(await storage.carregarProgressos()).toHaveLength(1);
    expect((await storage.carregarProgressos())[0].tentativas).toBe(1);
  });

  it("informa falha quando localStorage está indisponível ou cheio", async () => {
    const unavailable = new LocalStorageProgressStorage(() => {
      throw new Error("storage bloqueado");
    });
    await expect(unavailable.carregarProgressos()).rejects.toBeInstanceOf(
      ProgressStorageError,
    );

    const full = new LocalStorageProgressStorage(() => ({
      getItem: () => null,
      setItem: () => {
        throw new Error("quota excedida");
      },
    }));
    await expect(
      full.salvarRascunho("cond-facil-01", "codigo"),
    ).rejects.toThrow("cheio ou indisponível");
  });
});
