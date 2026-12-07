import type { Materia } from "../types/domain";

export const condicionais: Materia = {
  id: "condicionais",
  titulo: "Condicionais",
  descricao: "Tome decisões no seu programa usando if, elif e else.",
  ordem: 2,
};

export const fundamentos: Materia = {
  id: "fundamentos",
  titulo: "Fundamentos",
  descricao: "Conheça variáveis, entradas, saídas, operadores e f-strings.",
  ordem: 1,
};

export const lacos: Materia = {
  id: "lacos",
  titulo: "Laços",
  descricao: "Repita tarefas com as estruturas for e while.",
  ordem: 3,
};

export const listas: Materia = {
  id: "listas",
  titulo: "Listas",
  descricao: "Crie, percorra, fatie e filtre coleções de valores.",
  ordem: 4,
};

export const dicionarios: Materia = {
  id: "dicionarios",
  titulo: "Dicionários",
  descricao: "Organize informações em pares de chave e valor.",
  ordem: 5,
};

export const funcoes: Materia = {
  id: "funcoes",
  titulo: "Funções",
  descricao: "Organize programas em blocos reutilizáveis.",
  ordem: 6,
};

export const lambdaMapFilter: Materia = {
  id: "lambda-map-filter",
  titulo: "Lambda, map e filter",
  descricao: "Transforme e filtre coleções com ferramentas funcionais.",
  ordem: 7,
};

export const funcoesBuiltIn: Materia = {
  id: "funcoes-built-in",
  titulo: "Funções built-in",
  descricao: "Explore funções que já fazem parte da linguagem Python.",
  ordem: 8,
};

export const bibliotecas: Materia = {
  id: "bibliotecas",
  titulo: "Bibliotecas",
  descricao: "Use bibliotecas como random, math, NumPy e Matplotlib.",
  ordem: 9,
};

export const materias: Materia[] = [
  fundamentos,
  condicionais,
  lacos,
  listas,
  dicionarios,
  funcoes,
  lambdaMapFilter,
  funcoesBuiltIn,
  bibliotecas,
];
