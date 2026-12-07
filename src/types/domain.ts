export type Dificuldade = "facil" | "medio" | "dificil";

export interface Materia {
  id: string;
  titulo: string;
  descricao: string;
  ordem: number;
}

export interface CasoDeTeste {
  entradas: string[];
  saidaEsperada: string;
}

export interface Exercicio {
  id: string;
  materiaId: string;
  dificuldade: Dificuldade;
  titulo: string;
  enunciado: string;
  codigoInicial: string;
  testes: CasoDeTeste[];
  dicas: string[];
  solucaoReferencia: string;
  solucaoComentada: string;
  conceitos: string[];
}

export type StatusExercicio =
  | "novo"
  | "acertou"
  | "errou"
  | "pulado"
  | "revisar";

export interface ProgressoExercicio {
  exercicioId: string;
  status: StatusExercicio;
  tentativas: number;
  ultimaTentativaEm: string | null;
  /** Metadados locais de apoio à experiência e às métricas futuras. */
  usouDica: boolean;
  viuSolucao: boolean;
  melhorResultado: number;
}

export type StatusExecucao =
  | "ok"
  | "erro_sintaxe"
  | "erro_execucao"
  | "timeout";

export interface ErroExecucao {
  tipo: string;
  mensagemOriginal: string;
  mensagemAmigavel: string;
  linha?: number;
}

export interface ResultadoExecucao {
  status: StatusExecucao;
  stdout: string;
  saidaTruncada: boolean;
  erro?: ErroExecucao;
  entradasNaoConsumidas: number;
}

export interface ResultadoTeste {
  teste: CasoDeTeste;
  passou: boolean;
  saidaObtida: string;
  execucao: ResultadoExecucao;
}

export interface ResultadoExercicio {
  exercicioId: string;
  passouTodos: boolean;
  resultados: ResultadoTeste[];
}
