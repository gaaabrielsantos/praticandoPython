import type { ResultadoExecucao } from "../types/domain";

export type EstadoPython = "carregando" | "pronto" | "erro";

export interface InicializarWorkerRequest {
  id: string;
  tipo: "inicializar";
  baseUrl: string;
}

export interface ExecutarCasoRequest {
  id: string;
  tipo: "executar-caso";
  codigo: string;
  entradas: string[];
}

export type WorkerRequest = InicializarWorkerRequest | ExecutarCasoRequest;

export interface EstadoWorkerResponse {
  id: string;
  tipo: "estado";
  estado: EstadoPython;
  mensagem?: string;
}

export interface ResultadoWorkerResponse {
  id: string;
  tipo: "resultado";
  resultado: ResultadoExecucao;
}

export type WorkerResponse = EstadoWorkerResponse | ResultadoWorkerResponse;
