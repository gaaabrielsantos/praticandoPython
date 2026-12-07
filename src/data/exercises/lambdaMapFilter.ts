import type { Exercicio } from "../../types/domain";

export const lambdaMapFilterExercises: Exercicio[] = [
  {
    id: "lam-facil-01",
    materiaId: "lambda-map-filter",
    dificuldade: "facil",
    titulo: "Lambda simples",
    enunciado:
      'Defina `acrescimo = lambda x: x + 0.5`. Leia uma nota float com uma chamada de input(), aplique a lambda e imprima "Nota: X.X" com uma casa decimal. Exemplo: entrada 6; saída: Nota: 6.5.',
    codigoInicial: "# Defina a lambda acrescimo e use-a na nota lida.",
    testes: [
      { entradas: ["6"], saidaEsperada: "Nota: 6.5" },
      { entradas: ["9.5"], saidaEsperada: "Nota: 10.0" },
      { entradas: ["0"], saidaEsperada: "Nota: 0.5" },
      { entradas: ["2"], saidaEsperada: "Nota: 2.5" },
      { entradas: ["7.3"], saidaEsperada: "Nota: 7.8" },
    ],
    dicas: [
      "Uma expressão lambda cria uma função curta e sem nome.",
      "Atribua à variável acrescimo uma lambda com o parâmetro x.",
      "Converta a entrada para float, chame a lambda e formate o resultado com uma casa.",
    ],
    solucaoReferencia: `acrescimo = lambda x: x + 0.5
nota = float(input())
print(f"Nota: {acrescimo(nota):.1f}")`,
    solucaoComentada: `acrescimo = lambda x: x + 0.5  # A função recebe uma nota e soma meio ponto.
nota = float(input())
resultado = acrescimo(nota)
print(f"Nota: {resultado:.1f}")`,
    conceitos: ["lambda", "funções", "float", "formatação"],
  },
  {
    id: "lam-facil-02",
    materiaId: "lambda-map-filter",
    dificuldade: "facil",
    titulo: "Dobro",
    enunciado:
      "Defina `dobro = lambda x: x * 2`. Leia um inteiro com uma chamada de input(), aplique a lambda e imprima o resultado. Exemplo: entrada 4; saída: 8.",
    codigoInicial: "# Defina a lambda dobro e aplique-a ao inteiro lido.",
    testes: [
      { entradas: ["4"], saidaEsperada: "8" },
      { entradas: ["-3"], saidaEsperada: "-6" },
      { entradas: ["0"], saidaEsperada: "0" },
      { entradas: ["21"], saidaEsperada: "42" },
    ],
    dicas: [
      "Uma lambda recebe um argumento e devolve o resultado de uma expressão.",
      "Defina dobro como uma lambda que multiplica seu argumento por 2.",
      "Leia um int, chame dobro com esse número e imprima o valor retornado.",
    ],
    solucaoReferencia: `dobro = lambda x: x * 2
numero = int(input())
print(dobro(numero))`,
    solucaoComentada: `dobro = lambda x: x * 2  # A expressão é o valor retornado pela lambda.
numero = int(input())
resultado = dobro(numero)
print(resultado)`,
    conceitos: ["lambda", "int", "multiplicação"],
  },
  {
    id: "lam-facil-03",
    materiaId: "lambda-map-filter",
    dificuldade: "facil",
    titulo: "Lambda com dois parâmetros",
    enunciado:
      'Defina `soma = lambda a, b: a + b`. Leia dois inteiros em chamadas separadas de input(), aplique a lambda e imprima "Soma: N". Exemplo: entradas 3 e 4; saída: Soma: 7.',
    codigoInicial: "# Defina a lambda soma com dois parâmetros e use-a nas entradas.",
    testes: [
      { entradas: ["3", "4"], saidaEsperada: "Soma: 7" },
      { entradas: ["-1", "1"], saidaEsperada: "Soma: 0" },
      { entradas: ["100", "250"], saidaEsperada: "Soma: 350" },
    ],
    dicas: [
      "Uma lambda pode receber mais de um parâmetro, separados por vírgula.",
      "Defina a expressão como a soma dos parâmetros a e b.",
      "Leia os dois valores com int(), chame soma passando ambos e imprima com o rótulo pedido.",
    ],
    solucaoReferencia: `soma = lambda a, b: a + b
primeiro = int(input())
segundo = int(input())
print(f"Soma: {soma(primeiro, segundo)}")`,
    solucaoComentada: `soma = lambda a, b: a + b  # A lambda recebe os dois valores.
primeiro = int(input())
segundo = int(input())
resultado = soma(primeiro, segundo)
print(f"Soma: {resultado}")`,
    conceitos: ["lambda", "parâmetros", "int", "soma"],
  },
  {
    id: "lam-facil-04",
    materiaId: "lambda-map-filter",
    dificuldade: "facil",
    titulo: "map básico",
    enunciado:
      "Leia 4 inteiros, cada um em uma chamada de input(). Use map com uma lambda para elevar cada valor ao quadrado, converta o resultado para list() e imprima a lista. Exemplo: entradas 1, 2, 3, 4; saída: [1, 4, 9, 16].",
    codigoInicial: "# Leia quatro inteiros e transforme cada um com map e lambda.",
    testes: [
      {
        entradas: ["1", "2", "3", "4"],
        saidaEsperada: "[1, 4, 9, 16]",
      },
      {
        entradas: ["0", "-2", "5", "10"],
        saidaEsperada: "[0, 4, 25, 100]",
      },
      {
        entradas: ["7", "7", "7", "7"],
        saidaEsperada: "[49, 49, 49, 49]",
      },
    ],
    dicas: [
      "map aplica uma função a cada elemento de um iterável.",
      "Armazene os quatro inteiros em uma lista e use `map(lambda x: ..., lista)`.",
      "Use x**2 na lambda, converta map para list() e imprima a lista resultante.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(4):
    numeros.append(int(input()))
quadrados = list(map(lambda x: x ** 2, numeros))
print(quadrados)`,
    solucaoComentada: `numeros = []
for _ in range(4):
    numeros.append(int(input()))
quadrados = list(map(lambda x: x ** 2, numeros))  # map transforma cada item.
print(quadrados)  # list materializa os resultados para exibição.`,
    conceitos: ["map", "lambda", "listas", "int"],
  },
  {
    id: "lam-facil-05",
    materiaId: "lambda-map-filter",
    dificuldade: "facil",
    titulo: "filter básico",
    enunciado:
      "Leia 6 inteiros, cada um em uma chamada de input(). Use filter com uma lambda para manter somente os pares, converta o resultado para list() e imprima a lista. Exemplo: entradas 1, 2, 3, 4, 5, 6; saída: [2, 4, 6].",
    codigoInicial: "# Leia seis inteiros e filtre os pares com filter e lambda.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5", "6"],
        saidaEsperada: "[2, 4, 6]",
      },
      {
        entradas: ["1", "3", "5", "7", "9", "11"],
        saidaEsperada: "[]",
      },
      {
        entradas: ["10", "20", "30", "40", "50", "60"],
        saidaEsperada: "[10, 20, 30, 40, 50, 60]",
      },
      {
        entradas: ["0", "-2", "-3", "8", "9", "7"],
        saidaEsperada: "[0, -2, 8]",
      },
    ],
    dicas: [
      "filter mantém os elementos para os quais sua função retorna True.",
      "Use uma lambda que teste se o resto da divisão do valor por 2 é zero.",
      "Leia os seis valores, aplique filter, converta o resultado para list() e imprima.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(6):
    numeros.append(int(input()))
pares = list(filter(lambda x: x % 2 == 0, numeros))
print(pares)`,
    solucaoComentada: `numeros = []
for _ in range(6):
    numeros.append(int(input()))
pares = list(filter(lambda x: x % 2 == 0, numeros))  # Mantém somente os pares.
print(pares)  # list converte o iterador para uma lista imprimível.`,
    conceitos: ["filter", "lambda", "listas", "operador módulo"],
  },
  {
    id: "lam-medio-01",
    materiaId: "lambda-map-filter",
    dificuldade: "medio",
    titulo: "Média ponderada",
    enunciado:
      'Defina `media = lambda x, y, z: (x * 3 + y * 2 + z * 5) / 10`. Leia 3 notas float, cada uma em uma chamada de input(), aplique a lambda e imprima "Média: X.XX" com duas casas decimais. Exemplo: entradas 8, 6, 4; saída: Média: 5.60.',
    codigoInicial: "# Defina a lambda media e aplique-a às três notas lidas.",
    testes: [
      { entradas: ["10", "10", "10"], saidaEsperada: "Média: 10.00" },
      { entradas: ["8", "6", "4"], saidaEsperada: "Média: 5.60" },
      { entradas: ["0", "0", "10"], saidaEsperada: "Média: 5.00" },
      { entradas: ["10", "0", "0"], saidaEsperada: "Média: 3.00" },
      { entradas: ["7", "8", "9"], saidaEsperada: "Média: 8.20" },
    ],
    dicas: [
      "Cada nota contribui com um peso diferente para a média.",
      "A lambda recebe x, y e z e combina cada nota com seu peso.",
      "Leia as três notas como float, use a expressão indicada e formate o retorno com duas casas.",
    ],
    solucaoReferencia: `media = lambda x, y, z: (x * 3 + y * 2 + z * 5) / 10
nota1 = float(input())
nota2 = float(input())
nota3 = float(input())
print(f"Média: {media(nota1, nota2, nota3):.2f}")`,
    solucaoComentada: `media = lambda x, y, z: (x * 3 + y * 2 + z * 5) / 10
nota1 = float(input())
nota2 = float(input())
nota3 = float(input())
resultado = media(nota1, nota2, nota3)  # Aplica os pesos 3, 2 e 5.
print(f"Média: {resultado:.2f}")`,
    conceitos: ["lambda", "float", "média ponderada", "formatação"],
  },
  {
    id: "lam-medio-02",
    materiaId: "lambda-map-filter",
    dificuldade: "medio",
    titulo: "Bônus limitado a 10",
    enunciado:
      "Leia 5 notas float, cada uma em uma chamada de input(), e depois leia um bônus float como sexta entrada. Use map com `lambda x: min(x + bonus, 10.0)` para somar o bônus sem ultrapassar 10, converta o resultado para list() e imprima a lista. Exemplo: entradas 6, 7, 9, 5.5, 8 e 0.5; saída: [6.5, 7.5, 9.5, 6.0, 8.5].",
    codigoInicial: "# Leia as notas e o bônus; aplique map com limite máximo 10.",
    testes: [
      {
        entradas: ["6", "7", "9", "5.5", "8", "0.5"],
        saidaEsperada: "[6.5, 7.5, 9.5, 6.0, 8.5]",
      },
      {
        entradas: ["9.5", "10", "9", "8", "7", "1"],
        saidaEsperada: "[10.0, 10.0, 10.0, 9.0, 8.0]",
      },
      {
        entradas: ["0", "0", "0", "0", "0", "0.25"],
        saidaEsperada: "[0.25, 0.25, 0.25, 0.25, 0.25]",
      },
      {
        entradas: ["10", "10", "10", "10", "10", "0"],
        saidaEsperada: "[10.0, 10.0, 10.0, 10.0, 10.0]",
      },
    ],
    dicas: [
      "map aplica a mesma transformação a cada nota da lista.",
      "Leia o bônus depois das notas para que a lambda possa usá-lo.",
      "A lambda deve devolver o menor entre a nota mais o bônus e 10.0; converta map para list().",
    ],
    solucaoReferencia: `notas = []
for _ in range(5):
    notas.append(float(input()))
bonus = float(input())
com_bonus = list(map(lambda x: min(x + bonus, 10.0), notas))
print(com_bonus)`,
    solucaoComentada: `notas = []
for _ in range(5):
    notas.append(float(input()))
bonus = float(input())
com_bonus = list(map(lambda x: min(x + bonus, 10.0), notas))  # Limita cada nota a 10.
print(com_bonus)`,
    conceitos: ["map", "lambda", "min", "float", "listas"],
  },
  {
    id: "lam-medio-03",
    materiaId: "lambda-map-filter",
    dificuldade: "medio",
    titulo: "Palavras longas",
    enunciado:
      "Leia uma frase sem pontuação em uma chamada de input(). Use split() e filter com uma lambda para manter as palavras com 5 ou mais letras, converta o resultado para list() e imprima a lista. Exemplo: entrada o gato comeu o peixe frito; saída: ['comeu', 'peixe', 'frito'].",
    codigoInicial: "# Separe a frase e filtre as palavras com pelo menos cinco letras.",
    testes: [
      {
        entradas: ["o gato comeu o peixe frito"],
        saidaEsperada: "['comeu', 'peixe', 'frito']",
      },
      { entradas: ["a b c"], saidaEsperada: "[]" },
      {
        entradas: ["Python é divertido"],
        saidaEsperada: "['Python', 'divertido']",
      },
      {
        entradas: ["programar exige prática constante"],
        saidaEsperada: "['programar', 'exige', 'prática', 'constante']",
      },
    ],
    dicas: [
      "split() transforma a frase em uma lista de palavras.",
      "Use filter com uma lambda que verifique len(palavra) >= 5.",
      "Converta o resultado de filter para list() e imprima a lista.",
    ],
    solucaoReferencia: `frase = input()
palavras = frase.split()
longas = list(filter(lambda palavra: len(palavra) >= 5, palavras))
print(longas)`,
    solucaoComentada: `frase = input()
palavras = frase.split()  # Separa pelo espaço em branco.
longas = list(filter(lambda palavra: len(palavra) >= 5, palavras))
print(longas)  # list materializa as palavras selecionadas.`,
    conceitos: ["split", "filter", "lambda", "len", "listas"],
  },
  {
    id: "lam-medio-04",
    materiaId: "lambda-map-filter",
    dificuldade: "medio",
    titulo: "Nome completo",
    enunciado:
      'Leia 3 nomes e depois 3 sobrenomes: primeiro os três nomes em chamadas separadas de input(), depois os três sobrenomes também em chamadas separadas. Use map com uma lambda de dois parâmetros e `.title()` para montar os nomes completos. Imprima uma linha por pessoa no formato "Nome completo: X Y". Exemplo: entradas João, MaRia, JOSÉ, SILVA, souza, Tavares; saída: Nome completo: João Silva, depois Nome completo: Maria Souza e Nome completo: José Tavares.',
    codigoInicial: "# Leia os nomes e sobrenomes; combine-os com map e lambda.",
    testes: [
      {
        entradas: ["João", "MaRia", "JOSÉ", "SILVA", "souza", "Tavares"],
        saidaEsperada:
          "Nome completo: João Silva\nNome completo: Maria Souza\nNome completo: José Tavares",
      },
      {
        entradas: ["ana", "BIA", "caio", "LIMA", "costa", "PINTO"],
        saidaEsperada:
          "Nome completo: Ana Lima\nNome completo: Bia Costa\nNome completo: Caio Pinto",
      },
      {
        entradas: ["x", "y", "z", "a", "b", "c"],
        saidaEsperada:
          "Nome completo: X A\nNome completo: Y B\nNome completo: Z C",
      },
    ],
    dicas: [
      "map pode receber mais de um iterável e enviar os elementos correspondentes à função.",
      "Leia as duas listas separadamente e use uma lambda com parâmetros nome e sobrenome.",
      "Combine os parâmetros, aplique title() ao texto completo e percorra o map para imprimir cada linha.",
    ],
    solucaoReferencia: `nomes = []
sobrenomes = []
for _ in range(3):
    nomes.append(input())
for _ in range(3):
    sobrenomes.append(input())
completos = map(
    lambda nome, sobrenome: f"{nome} {sobrenome}".title(),
    nomes,
    sobrenomes,
)
for nome_completo in completos:
    print(f"Nome completo: {nome_completo}")`,
    solucaoComentada: `nomes = []
sobrenomes = []
for _ in range(3):
    nomes.append(input())
for _ in range(3):
    sobrenomes.append(input())
completos = map(
    lambda nome, sobrenome: f"{nome} {sobrenome}".title(),  # Recebe dois valores.
    nomes,
    sobrenomes,
)
for nome_completo in completos:
    print(f"Nome completo: {nome_completo}")`,
    conceitos: ["map", "lambda", "title", "listas", "strings"],
  },
  {
    id: "lam-medio-05",
    materiaId: "lambda-map-filter",
    dificuldade: "medio",
    titulo: "Aprovados",
    enunciado:
      'Leia 5 notas float, cada uma em uma chamada de input(). Use filter para manter as notas maiores ou iguais a 6, converta o resultado para list() e imprima "Aprovados: [...]" com a representação padrão de uma lista de floats. Exemplo: entradas 5, 6, 7.5, 3, 10; saída: Aprovados: [6.0, 7.5, 10.0].',
    codigoInicial: "# Leia as notas e filtre as que atingem pelo menos 6.",
    testes: [
      {
        entradas: ["5", "6", "7.5", "3", "10"],
        saidaEsperada: "Aprovados: [6.0, 7.5, 10.0]",
      },
      {
        entradas: ["1", "2", "3", "4", "5"],
        saidaEsperada: "Aprovados: []",
      },
      {
        entradas: ["6", "6", "6", "6", "6"],
        saidaEsperada: "Aprovados: [6.0, 6.0, 6.0, 6.0, 6.0]",
      },
      {
        entradas: ["5.9", "6.1", "0", "9", "5"],
        saidaEsperada: "Aprovados: [6.1, 9.0]",
      },
    ],
    dicas: [
      "filter mantém os valores para os quais a condição retorna True.",
      "Use uma lambda que compare cada nota com o limite 6.",
      "Leia os cinco floats, filtre com `nota >= 6`, converta para list() e imprima com o rótulo.",
    ],
    solucaoReferencia: `notas = []
for _ in range(5):
    notas.append(float(input()))
aprovados = list(filter(lambda nota: nota >= 6, notas))
print(f"Aprovados: {aprovados}")`,
    solucaoComentada: `notas = []
for _ in range(5):
    notas.append(float(input()))
aprovados = list(filter(lambda nota: nota >= 6, notas))  # A nota 6 é aprovada.
print(f"Aprovados: {aprovados}")`,
    conceitos: ["filter", "lambda", "float", "listas", "comparação"],
  },
  {
    id: "lam-dificil-01",
    materiaId: "lambda-map-filter",
    dificuldade: "dificil",
    titulo: "filter + map encadeados",
    enunciado:
      'Leia 6 inteiros, cada um em uma chamada de input(). Primeiro use filter com lambda para manter os ímpares e depois map com lambda para elevar cada um ao cubo. Converta o resultado em list(), imprima a lista e, na linha seguinte, "Soma: N". Exemplo: entradas 1, 2, 3, 4, 5, 6; saída: [1, 27, 125] e depois Soma: 153.',
    codigoInicial: "# Filtre os ímpares, eleve-os ao cubo e some o resultado.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5", "6"],
        saidaEsperada: "[1, 27, 125]\nSoma: 153",
      },
      {
        entradas: ["2", "4", "6", "8", "10", "12"],
        saidaEsperada: "[]\nSoma: 0",
      },
      {
        entradas: ["-1", "-2", "-3", "0", "7", "9"],
        saidaEsperada: "[-1, -27, 343, 729]\nSoma: 1044",
      },
      {
        entradas: ["5", "5", "5", "5", "5", "5"],
        saidaEsperada: "[125, 125, 125, 125, 125, 125]\nSoma: 750",
      },
    ],
    dicas: [
      "filter seleciona valores e map transforma cada valor selecionado.",
      "Monte primeiro uma lista de ímpares com filter; use essa lista como entrada do map.",
      "Aplique x**3 no map, converta o resultado para list(), imprima a lista e sua soma.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(6):
    numeros.append(int(input()))
impares = filter(lambda x: x % 2 != 0, numeros)
cubos = list(map(lambda x: x ** 3, impares))
print(cubos)
print(f"Soma: {sum(cubos)}")`,
    solucaoComentada: `numeros = []
for _ in range(6):
    numeros.append(int(input()))
impares = filter(lambda x: x % 2 != 0, numeros)  # Seleciona os ímpares.
cubos = list(map(lambda x: x ** 3, impares))  # Transforma cada valor selecionado.
print(cubos)
print(f"Soma: {sum(cubos)}")`,
    conceitos: ["filter", "map", "lambda", "listas", "sum"],
  },
  {
    id: "lam-dificil-02",
    materiaId: "lambda-map-filter",
    dificuldade: "dificil",
    titulo: "Ordenar por tamanho",
    enunciado:
      "Leia um inteiro N e depois N palavras, cada uma em uma chamada de input(). Use sorted() com `key=lambda` para ordenar as palavras por tamanho crescente; palavras do mesmo tamanho devem manter a ordem de leitura. Imprima a lista resultante. Exemplo: entradas 4, casa, sol, abacaxi, lua; saída: ['sol', 'lua', 'casa', 'abacaxi'].",
    codigoInicial: "# Leia N palavras e ordene-as pelo tamanho usando sorted e lambda.",
    testes: [
      {
        entradas: ["4", "casa", "sol", "abacaxi", "lua"],
        saidaEsperada: "['sol', 'lua', 'casa', 'abacaxi']",
      },
      {
        entradas: ["3", "b", "a", "c"],
        saidaEsperada: "['b', 'a', 'c']",
      },
      {
        entradas: ["5", "pera", "uva", "maçã", "kiwi", "fig"],
        saidaEsperada: "['uva', 'fig', 'pera', 'maçã', 'kiwi']",
      },
      {
        entradas: ["1", "python"],
        saidaEsperada: "['python']",
      },
    ],
    dicas: [
      "sorted() cria uma lista ordenada e aceita uma função key para definir o critério.",
      "Leia N palavras e use `key=lambda palavra: len(palavra)`.",
      "Não use reverse; sorted mantém a ordem de leitura entre palavras de mesmo tamanho.",
    ],
    solucaoReferencia: `quantidade = int(input())
palavras = []
for _ in range(quantidade):
    palavras.append(input())
ordenadas = sorted(palavras, key=lambda palavra: len(palavra))
print(ordenadas)`,
    solucaoComentada: `quantidade = int(input())
palavras = []
for _ in range(quantidade):
    palavras.append(input())
ordenadas = sorted(palavras, key=lambda palavra: len(palavra))  # Ordena pelo tamanho.
print(ordenadas)  # A ordenação estável mantém a ordem entre tamanhos iguais.`,
    conceitos: ["sorted", "key", "lambda", "len", "ordenação estável"],
  },
  {
    id: "lam-dificil-03",
    materiaId: "lambda-map-filter",
    dificuldade: "dificil",
    titulo: "Ranking com lambda",
    enunciado:
      'Leia um inteiro N e depois N pares de entradas: nome e pontos inteiros, nessa ordem. Use sorted() com `key=lambda` e `reverse=True` para ordenar por pontos decrescentes; empates mantêm a ordem de leitura. Imprima "P. Nome - pts", uma linha por participante, com posições começando em 1. Exemplo: entradas 3, Ana, 10, Bia, 30, Caio, 20; saída: 1. Bia - 30, 2. Caio - 20, 3. Ana - 10.',
    codigoInicial: "# Leia os participantes e ordene-os por pontos decrescentes.",
    testes: [
      {
        entradas: ["3", "Ana", "10", "Bia", "30", "Caio", "20"],
        saidaEsperada: "1. Bia - 30\n2. Caio - 20\n3. Ana - 10",
      },
      {
        entradas: ["3", "A", "5", "B", "5", "C", "5"],
        saidaEsperada: "1. A - 5\n2. B - 5\n3. C - 5",
      },
      {
        entradas: ["4", "X", "1", "Y", "3", "Z", "3", "W", "0"],
        saidaEsperada: "1. Y - 3\n2. Z - 3\n3. X - 1\n4. W - 0",
      },
      {
        entradas: ["1", "Zé", "0"],
        saidaEsperada: "1. Zé - 0",
      },
    ],
    dicas: [
      "Cada participante pode ser representado por um par nome-pontos.",
      "Use sorted() com uma lambda que selecione os pontos e reverse=True.",
      "Percorra a lista ordenada com enumerate começando em 1 e imprima posição, nome e pontos.",
    ],
    solucaoReferencia: `quantidade = int(input())
participantes = []
for _ in range(quantidade):
    nome = input()
    pontos = int(input())
    participantes.append((nome, pontos))
ranking = sorted(participantes, key=lambda participante: participante[1], reverse=True)
for posicao, (nome, pontos) in enumerate(ranking, start=1):
    print(f"{posicao}. {nome} - {pontos}")`,
    solucaoComentada: `quantidade = int(input())
participantes = []
for _ in range(quantidade):
    nome = input()
    pontos = int(input())
    participantes.append((nome, pontos))
ranking = sorted(
    participantes,
    key=lambda participante: participante[1],  # Usa os pontos como chave.
    reverse=True,
)
for posicao, (nome, pontos) in enumerate(ranking, start=1):
    print(f"{posicao}. {nome} - {pontos}")`,
    conceitos: ["sorted", "lambda", "reverse", "tuplas", "enumerate"],
  },
  {
    id: "lam-dificil-04",
    materiaId: "lambda-map-filter",
    dificuldade: "dificil",
    titulo: "Pipeline de preços",
    enunciado:
      'Leia 5 preços float, cada um em uma chamada de input(). Use map e lambda para aplicar desconto de 20% (multiplicar por 0.8) somente aos preços estritamente maiores que 100. Depois use filter para manter os preços estritamente menores que 100. Imprima "Abaixo de 100: N" com a quantidade e, na linha seguinte, "Total: X.XX" com a soma e duas casas decimais. Exemplo: entradas 50, 100, 150, 200, 80; saída: Abaixo de 100: 2 e depois Total: 130.00.',
    codigoInicial: "# Aplique o desconto com map e filtre preços abaixo de 100.",
    testes: [
      {
        entradas: ["50", "100", "150", "200", "80"],
        saidaEsperada: "Abaixo de 100: 2\nTotal: 130.00",
      },
      {
        entradas: ["500", "130", "101", "100", "99"],
        saidaEsperada: "Abaixo de 100: 2\nTotal: 179.80",
      },
      {
        entradas: ["10", "20", "30", "40", "50"],
        saidaEsperada: "Abaixo de 100: 5\nTotal: 150.00",
      },
      {
        entradas: ["200", "300", "400", "500", "600"],
        saidaEsperada: "Abaixo de 100: 0\nTotal: 0.00",
      },
    ],
    dicas: [
      "A transformação de map pode decidir se aplica ou não o desconto em cada preço.",
      "Leia os cinco preços em uma lista e use filter depois da transformação.",
      "Na lambda de map, multiplique por 0.8 só se o preço for > 100; filtre valores < 100 e calcule quantidade e soma.",
    ],
    solucaoReferencia: `precos = []
for _ in range(5):
    precos.append(float(input()))
com_desconto = list(
    map(lambda preco: preco * 0.8 if preco > 100 else preco, precos)
)
abaixo_de_100 = list(filter(lambda preco: preco < 100, com_desconto))
print(f"Abaixo de 100: {len(abaixo_de_100)}")
print(f"Total: {sum(abaixo_de_100):.2f}")`,
    solucaoComentada: `precos = []
for _ in range(5):
    precos.append(float(input()))
com_desconto = list(
    map(lambda preco: preco * 0.8 if preco > 100 else preco, precos)
)
abaixo_de_100 = list(filter(lambda preco: preco < 100, com_desconto))
print(f"Abaixo de 100: {len(abaixo_de_100)}")  # Conta somente os filtrados.
print(f"Total: {sum(abaixo_de_100):.2f}")  # Soma os valores após o desconto.`,
    conceitos: ["map", "filter", "lambda", "float", "pipeline"],
  },
  {
    id: "lam-dificil-05",
    materiaId: "lambda-map-filter",
    dificuldade: "dificil",
    titulo: "Função de ordem superior",
    enunciado:
      'Defina `aplicar(lista, funcao)`, que retorna `list(map(funcao, lista))`. Crie um dicionário de lambdas com as chaves "dobro" (x*2), "quadrado" (x**2) e "negativo" (-x). Leia 4 inteiros, cada um em uma chamada de input(), e depois leia um comando em outra chamada. Imprima a lista transformada; se o comando não estiver no dicionário, imprima "Comando inválido". Exemplo: entradas 1, 2, 3, 4 e dobro; saída: [2, 4, 6, 8].',
    codigoInicial:
      "# Defina aplicar(lista, funcao) e crie o dicionário de lambdas.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "dobro"],
        saidaEsperada: "[2, 4, 6, 8]",
      },
      {
        entradas: ["1", "2", "3", "4", "quadrado"],
        saidaEsperada: "[1, 4, 9, 16]",
      },
      {
        entradas: ["1", "-2", "0", "4", "negativo"],
        saidaEsperada: "[-1, 2, 0, -4]",
      },
      {
        entradas: ["1", "2", "3", "4", "cubo"],
        saidaEsperada: "Comando inválido",
      },
    ],
    dicas: [
      "Uma função de ordem superior pode receber outra função como argumento.",
      "Crie aplicar com dois parâmetros e use map dentro dela; armazene as lambdas em um dicionário.",
      "Leia a lista e o comando, valide a chave e passe a lambda escolhida para aplicar().",
    ],
    solucaoReferencia: `def aplicar(lista, funcao):
    return list(map(funcao, lista))

operacoes = {
    "dobro": lambda x: x * 2,
    "quadrado": lambda x: x ** 2,
    "negativo": lambda x: -x,
}
numeros = []
for _ in range(4):
    numeros.append(int(input()))
comando = input()
if comando not in operacoes:
    print("Comando inválido")
else:
    print(aplicar(numeros, operacoes[comando]))`,
    solucaoComentada: `def aplicar(lista, funcao):
    return list(map(funcao, lista))  # Aplica a função recebida a cada item.

operacoes = {
    "dobro": lambda x: x * 2,
    "quadrado": lambda x: x ** 2,
    "negativo": lambda x: -x,
}
numeros = []
for _ in range(4):
    numeros.append(int(input()))
comando = input()
if comando not in operacoes:
    print("Comando inválido")
else:
    resultado = aplicar(numeros, operacoes[comando])
    print(resultado)`,
    conceitos: ["funções", "map", "lambda", "dicionários", "ordem superior"],
  },
];
