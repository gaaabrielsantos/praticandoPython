import type { Exercicio } from "../../types/domain";

export const builtInFunctionsExercises: Exercicio[] = [
  {
    id: "bui-facil-01",
    materiaId: "funcoes-built-in",
    dificuldade: "facil",
    titulo: "sum e len",
    enunciado:
      'Leia um inteiro N (N >= 1) com uma chamada de input() e depois N inteiros, cada um em uma chamada. Imprima "Soma: S" e, na linha seguinte, "Média: M.MM" com duas casas decimais, usando sum() e len(). Exemplo: entradas 3, 10, 20, 30; saída: Soma: 60 e depois Média: 20.00.',
    codigoInicial: "# Leia N valores e calcule a soma e a média com sum e len.",
    testes: [
      {
        entradas: ["3", "10", "20", "30"],
        saidaEsperada: "Soma: 60\nMédia: 20.00",
      },
      {
        entradas: ["1", "7"],
        saidaEsperada: "Soma: 7\nMédia: 7.00",
      },
      {
        entradas: ["4", "1", "2", "3", "4"],
        saidaEsperada: "Soma: 10\nMédia: 2.50",
      },
      {
        entradas: ["2", "-5", "5"],
        saidaEsperada: "Soma: 0\nMédia: 0.00",
      },
    ],
    dicas: [
      "sum() soma os elementos de uma lista e len() conta quantos elementos há.",
      "Leia N primeiro e depois use um for para preencher a lista com inteiros.",
      "Calcule sum(valores), divida por len(valores) e formate a média com duas casas.",
    ],
    solucaoReferencia: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
soma = sum(valores)
media = soma / len(valores)
print(f"Soma: {soma}")
print(f"Média: {media:.2f}")`,
    solucaoComentada: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
soma = sum(valores)  # Soma todos os elementos da lista.
media = soma / len(valores)  # len fornece a quantidade de valores.
print(f"Soma: {soma}")
print(f"Média: {media:.2f}")`,
    conceitos: ["sum", "len", "listas", "média", "for"],
  },
  {
    id: "bui-facil-02",
    materiaId: "funcoes-built-in",
    dificuldade: "facil",
    titulo: "max e min",
    enunciado:
      'Leia um inteiro N (N >= 1) com uma chamada de input() e depois N inteiros, cada um em uma chamada. Imprima "Maior: X" e, na linha seguinte, "Menor: Y". Exemplo: entradas 5, 16, 14, 63, 65, 17; saída: Maior: 65 e depois Menor: 14.',
    codigoInicial: "# Leia N valores e encontre o maior e o menor com max e min.",
    testes: [
      {
        entradas: ["5", "16", "14", "63", "65", "17"],
        saidaEsperada: "Maior: 65\nMenor: 14",
      },
      {
        entradas: ["1", "9"],
        saidaEsperada: "Maior: 9\nMenor: 9",
      },
      {
        entradas: ["3", "-1", "-5", "-3"],
        saidaEsperada: "Maior: -1\nMenor: -5",
      },
      {
        entradas: ["4", "0", "0", "0", "0"],
        saidaEsperada: "Maior: 0\nMenor: 0",
      },
    ],
    dicas: [
      "max() encontra o maior item e min() encontra o menor.",
      "Guarde os N inteiros em uma lista antes de chamar as funções.",
      "Imprima max(valores) e min(valores) com os rótulos e na ordem pedida.",
    ],
    solucaoReferencia: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
print(f"Maior: {max(valores)}")
print(f"Menor: {min(valores)}")`,
    solucaoComentada: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
maior = max(valores)  # Encontra o maior valor.
menor = min(valores)  # Encontra o menor valor.
print(f"Maior: {maior}")
print(f"Menor: {menor}")`,
    conceitos: ["max", "min", "listas", "for"],
  },
  {
    id: "bui-facil-03",
    materiaId: "funcoes-built-in",
    dificuldade: "facil",
    titulo: "round",
    enunciado:
      "Leia um número float e depois a quantidade de casas decimais como inteiro, cada valor em uma chamada de input(). Imprima o número arredondado usando round(x, casas). Exemplo: entradas 3.14159 e 2; saída: 3.14.",
    codigoInicial: "# Leia o número e a quantidade de casas e use round().",
    testes: [
      { entradas: ["3.14159", "2"], saidaEsperada: "3.14" },
      { entradas: ["2.71828", "3"], saidaEsperada: "2.718" },
      { entradas: ["10.456", "1"], saidaEsperada: "10.5" },
      { entradas: ["7.0", "2"], saidaEsperada: "7.0" },
    ],
    dicas: [
      "round() recebe o número e, opcionalmente, quantas casas decimais manter.",
      "Converta a primeira entrada para float e a segunda para int.",
      "Passe os dois valores para round() e imprima o retorno.",
    ],
    solucaoReferencia: `numero = float(input())
casas = int(input())
print(round(numero, casas))`,
    solucaoComentada: `numero = float(input())
casas = int(input())
arredondado = round(numero, casas)  # O segundo argumento define as casas decimais.
print(arredondado)`,
    conceitos: ["round", "float", "int", "arredondamento"],
  },
  {
    id: "bui-facil-04",
    materiaId: "funcoes-built-in",
    dificuldade: "facil",
    titulo: "len em texto",
    enunciado:
      'Leia uma frase com uma chamada de input(). Imprima "Caracteres: N", usando len() na frase inteira, e na linha seguinte "Palavras: M", usando len() em frase.split(). Exemplo: entrada Python é legal; saída: Caracteres: 14 e depois Palavras: 3.',
    codigoInicial: "# Leia uma frase e conte seus caracteres e palavras com len().",
    testes: [
      {
        entradas: ["Python é legal"],
        saidaEsperada: "Caracteres: 14\nPalavras: 3",
      },
      {
        entradas: ["oi"],
        saidaEsperada: "Caracteres: 2\nPalavras: 1",
      },
      {
        entradas: ["a b c d e"],
        saidaEsperada: "Caracteres: 9\nPalavras: 5",
      },
      {
        entradas: ["um dois três"],
        saidaEsperada: "Caracteres: 12\nPalavras: 3",
      },
    ],
    dicas: [
      "len() pode contar caracteres em uma string e elementos em uma lista.",
      "Use split() para separar a frase em palavras.",
      "Imprima len(frase) e len(frase.split()) com os rótulos indicados.",
    ],
    solucaoReferencia: `frase = input()
print(f"Caracteres: {len(frase)}")
print(f"Palavras: {len(frase.split())}")`,
    solucaoComentada: `frase = input()
caracteres = len(frase)  # Conta os espaços e todos os demais caracteres.
palavras = len(frase.split())  # split separa as palavras em uma lista.
print(f"Caracteres: {caracteres}")
print(f"Palavras: {palavras}")`,
    conceitos: ["len", "strings", "split", "listas"],
  },
  {
    id: "bui-facil-05",
    materiaId: "funcoes-built-in",
    dificuldade: "facil",
    titulo: "abs e pow",
    enunciado:
      'Leia dois inteiros a e b em chamadas separadas de input(). Imprima "Distância: N", usando abs(a - b), e na linha seguinte "Quadrado de a: N", usando pow(a, 2). Exemplo: entradas 3 e 10; saída: Distância: 7 e depois Quadrado de a: 9.',
    codigoInicial: "# Leia dois inteiros e use abs() e pow() nos cálculos.",
    testes: [
      {
        entradas: ["3", "10"],
        saidaEsperada: "Distância: 7\nQuadrado de a: 9",
      },
      {
        entradas: ["10", "3"],
        saidaEsperada: "Distância: 7\nQuadrado de a: 100",
      },
      {
        entradas: ["-4", "4"],
        saidaEsperada: "Distância: 8\nQuadrado de a: 16",
      },
      {
        entradas: ["5", "5"],
        saidaEsperada: "Distância: 0\nQuadrado de a: 25",
      },
    ],
    dicas: [
      "abs() devolve o valor absoluto e pow() calcula uma potência.",
      "Leia a e b como inteiros; aplique abs à diferença e pow a com expoente 2.",
      "Imprima os dois resultados em linhas separadas com os rótulos pedidos.",
    ],
    solucaoReferencia: `a = int(input())
b = int(input())
print(f"Distância: {abs(a - b)}")
print(f"Quadrado de a: {pow(a, 2)}")`,
    solucaoComentada: `a = int(input())
b = int(input())
distancia = abs(a - b)  # abs remove o sinal da diferença.
quadrado = pow(a, 2)  # pow calcula a elevado ao quadrado.
print(f"Distância: {distancia}")
print(f"Quadrado de a: {quadrado}")`,
    conceitos: ["abs", "pow", "int", "operadores"],
  },
  {
    id: "bui-medio-01",
    materiaId: "funcoes-built-in",
    dificuldade: "medio",
    titulo: "sorted",
    enunciado:
      'Leia um inteiro N e depois N inteiros, cada um em uma chamada de input(). Use sorted() para imprimir "Crescente: [...]" e, na linha seguinte, "Decrescente: [...]". Exemplo: entradas 4, 3, 1, 4, 2; saída: Crescente: [1, 2, 3, 4] e depois Decrescente: [4, 3, 2, 1].',
    codigoInicial: "# Leia N valores e use sorted() para ordenar nos dois sentidos.",
    testes: [
      {
        entradas: ["4", "3", "1", "4", "2"],
        saidaEsperada: "Crescente: [1, 2, 3, 4]\nDecrescente: [4, 3, 2, 1]",
      },
      {
        entradas: ["3", "5", "5", "1"],
        saidaEsperada: "Crescente: [1, 5, 5]\nDecrescente: [5, 5, 1]",
      },
      {
        entradas: ["1", "9"],
        saidaEsperada: "Crescente: [9]\nDecrescente: [9]",
      },
      {
        entradas: ["5", "-1", "-5", "0", "10", "3"],
        saidaEsperada:
          "Crescente: [-5, -1, 0, 3, 10]\nDecrescente: [10, 3, 0, -1, -5]",
      },
    ],
    dicas: [
      "sorted() cria uma nova lista em ordem crescente.",
      "Leia N valores em uma lista e chame sorted() para a ordem crescente.",
      "Para a ordem decrescente, use sorted(valores, reverse=True).",
    ],
    solucaoReferencia: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
crescente = sorted(valores)
decrescente = sorted(valores, reverse=True)
print(f"Crescente: {crescente}")
print(f"Decrescente: {decrescente}")`,
    solucaoComentada: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
crescente = sorted(valores)  # sorted mantém a lista original intacta.
decrescente = sorted(valores, reverse=True)
print(f"Crescente: {crescente}")
print(f"Decrescente: {decrescente}")`,
    conceitos: ["sorted", "listas", "reverse", "ordenação"],
  },
  {
    id: "bui-medio-02",
    materiaId: "funcoes-built-in",
    dificuldade: "medio",
    titulo: "max com key",
    enunciado:
      'O dicionário fixo vendas é {"Produto A": 300, "Produto B": 80, "Produto C": 60, "Produto D": 200, "Produto E": 250, "Produto F": 30}. Leia o nome de um produto com uma chamada de input(). Use max() e min() com key=vendas.get para encontrar os produtos mais e menos vendidos. Imprima 3 linhas: "Mais vendido: NOME (N)", "Menos vendido: NOME (N)" e "Consultado: N", com o valor do produto lido ou "Consultado: não encontrado". Exemplo: entrada Produto C; saída: Mais vendido: Produto A (300), Menos vendido: Produto F (30) e Consultado: 60.',
    codigoInicial: "# Consulte vendas e use max/min com key=vendas.get.",
    testes: [
      {
        entradas: ["Produto C"],
        saidaEsperada:
          "Mais vendido: Produto A (300)\nMenos vendido: Produto F (30)\nConsultado: 60",
      },
      {
        entradas: ["Produto A"],
        saidaEsperada:
          "Mais vendido: Produto A (300)\nMenos vendido: Produto F (30)\nConsultado: 300",
      },
      {
        entradas: ["Produto F"],
        saidaEsperada:
          "Mais vendido: Produto A (300)\nMenos vendido: Produto F (30)\nConsultado: 30",
      },
      {
        entradas: ["Produto Z"],
        saidaEsperada:
          "Mais vendido: Produto A (300)\nMenos vendido: Produto F (30)\nConsultado: não encontrado",
      },
    ],
    dicas: [
      "max() e min() aceitam key para comparar as chaves usando seus valores.",
      "Passe o próprio dicionário e `key=vendas.get` para encontrar os nomes extremos.",
      "Consulte o produto lido com um if para imprimir seu valor ou a mensagem de não encontrado.",
    ],
    solucaoReferencia: `vendas = {
    "Produto A": 300,
    "Produto B": 80,
    "Produto C": 60,
    "Produto D": 200,
    "Produto E": 250,
    "Produto F": 30,
}
produto = input()
mais_vendido = max(vendas, key=vendas.get)
menos_vendido = min(vendas, key=vendas.get)
print(f"Mais vendido: {mais_vendido} ({vendas[mais_vendido]})")
print(f"Menos vendido: {menos_vendido} ({vendas[menos_vendido]})")
if produto in vendas:
    print(f"Consultado: {vendas[produto]}")
else:
    print("Consultado: não encontrado")`,
    solucaoComentada: `vendas = {
    "Produto A": 300,
    "Produto B": 80,
    "Produto C": 60,
    "Produto D": 200,
    "Produto E": 250,
    "Produto F": 30,
}
produto = input()
mais_vendido = max(vendas, key=vendas.get)  # Compara os valores associados às chaves.
menos_vendido = min(vendas, key=vendas.get)
print(f"Mais vendido: {mais_vendido} ({vendas[mais_vendido]})")
print(f"Menos vendido: {menos_vendido} ({vendas[menos_vendido]})")
if produto in vendas:
    print(f"Consultado: {vendas[produto]}")
else:
    print("Consultado: não encontrado")`,
    conceitos: ["max", "min", "key", "dicionários", "get"],
  },
  {
    id: "bui-medio-03",
    materiaId: "funcoes-built-in",
    dificuldade: "medio",
    titulo: "zip",
    enunciado:
      'Leia N, depois N nomes em chamadas separadas de input() e depois N notas float, também em chamadas separadas; leia todos os nomes antes das notas. Use zip() para combinar nome e nota. Imprima "Nome: X.X" com uma casa decimal, uma linha por aluno. Exemplo: entradas 2, Ana, Bia, 8, 6.5; saída: Ana: 8.0 e depois Bia: 6.5.',
    codigoInicial: "# Leia primeiro os nomes, depois as notas, e combine com zip().",
    testes: [
      {
        entradas: ["2", "Ana", "Bia", "8", "6.5"],
        saidaEsperada: "Ana: 8.0\nBia: 6.5",
      },
      {
        entradas: ["3", "A", "B", "C", "1", "2", "3"],
        saidaEsperada: "A: 1.0\nB: 2.0\nC: 3.0",
      },
      {
        entradas: ["1", "Zé", "10"],
        saidaEsperada: "Zé: 10.0",
      },
      {
        entradas: ["2", "X", "Y", "7.5", "0"],
        saidaEsperada: "X: 7.5\nY: 0.0",
      },
    ],
    dicas: [
      "zip() combina elementos de iteráveis pela mesma posição.",
      "Armazene todos os nomes em uma lista antes de ler a lista de notas float.",
      "Percorra zip(nomes, notas) e imprima cada par com a nota formatada em uma casa.",
    ],
    solucaoReferencia: `quantidade = int(input())
nomes = []
notas = []
for _ in range(quantidade):
    nomes.append(input())
for _ in range(quantidade):
    notas.append(float(input()))
for nome, nota in zip(nomes, notas):
    print(f"{nome}: {nota:.1f}")`,
    solucaoComentada: `quantidade = int(input())
nomes = []
notas = []
for _ in range(quantidade):
    nomes.append(input())  # Lê todos os nomes primeiro.
for _ in range(quantidade):
    notas.append(float(input()))
for nome, nota in zip(nomes, notas):  # Combina elementos da mesma posição.
    print(f"{nome}: {nota:.1f}")`,
    conceitos: ["zip", "listas", "float", "for", "formatação"],
  },
  {
    id: "bui-medio-04",
    materiaId: "funcoes-built-in",
    dificuldade: "medio",
    titulo: "count",
    enunciado:
      'Leia uma frase e depois uma letra, cada uma em uma chamada de input(). Converta ambas para minúsculas e use count() para contar as ocorrências da letra. Imprima "Ocorrências: N". Exemplo: entradas Banana e a; saída: Ocorrências: 3.',
    codigoInicial: "# Normalize a frase e a letra; conte as ocorrências com count().",
    testes: [
      {
        entradas: ["Banana", "a"],
        saidaEsperada: "Ocorrências: 3",
      },
      {
        entradas: ["Banana", "B"],
        saidaEsperada: "Ocorrências: 1",
      },
      {
        entradas: ["BANANA", "a"],
        saidaEsperada: "Ocorrências: 3",
      },
      {
        entradas: ["Programação", "o"],
        saidaEsperada: "Ocorrências: 2",
      },
      {
        entradas: ["xyz", "a"],
        saidaEsperada: "Ocorrências: 0",
      },
      {
        entradas: ["Mississippi", "s"],
        saidaEsperada: "Ocorrências: 4",
      },
    ],
    dicas: [
      "Strings possuem o método count() para contar ocorrências de um trecho.",
      "Converta tanto a frase quanto a letra para minúsculas antes de contar.",
      "Imprima frase.lower().count(letra.lower()) com o rótulo indicado.",
    ],
    solucaoReferencia: `frase = input().lower()
letra = input().lower()
print(f"Ocorrências: {frase.count(letra)}")`,
    solucaoComentada: `frase = input().lower()  # Normaliza a frase.
letra = input().lower()  # Normaliza também a letra pesquisada.
ocorrencias = frase.count(letra)
print(f"Ocorrências: {ocorrencias}")`,
    conceitos: ["strings", "lower", "count", "input"],
  },
  {
    id: "bui-medio-05",
    materiaId: "funcoes-built-in",
    dificuldade: "medio",
    titulo: "Estatísticas",
    enunciado:
      'Leia um inteiro N (N >= 1) com uma chamada de input() e depois N inteiros, cada um em uma chamada. Imprima 5 linhas: "Soma: S", "Média: M.MM", "Maior: X", "Menor: Y" e "Amplitude: A", sendo amplitude igual a maior menos menor. Exemplo: entradas 4, 2, 4, 6, 8; saída: Soma: 20, Média: 5.00, Maior: 8, Menor: 2 e Amplitude: 6.',
    codigoInicial: "# Leia N valores e calcule as cinco estatísticas pedidas.",
    testes: [
      {
        entradas: ["4", "2", "4", "6", "8"],
        saidaEsperada:
          "Soma: 20\nMédia: 5.00\nMaior: 8\nMenor: 2\nAmplitude: 6",
      },
      {
        entradas: ["1", "5"],
        saidaEsperada:
          "Soma: 5\nMédia: 5.00\nMaior: 5\nMenor: 5\nAmplitude: 0",
      },
      {
        entradas: ["5", "10", "20", "30", "40", "50"],
        saidaEsperada:
          "Soma: 150\nMédia: 30.00\nMaior: 50\nMenor: 10\nAmplitude: 40",
      },
      {
        entradas: ["3", "-5", "0", "5"],
        saidaEsperada:
          "Soma: 0\nMédia: 0.00\nMaior: 5\nMenor: -5\nAmplitude: 10",
      },
    ],
    dicas: [
      "sum(), max() e min() calculam três das estatísticas diretamente.",
      "Leia os N inteiros em uma lista e derive a soma, a média e os extremos.",
      "A amplitude é max(valores) - min(valores); imprima tudo na ordem solicitada.",
    ],
    solucaoReferencia: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
soma = sum(valores)
maior = max(valores)
menor = min(valores)
media = soma / len(valores)
amplitude = maior - menor
print(f"Soma: {soma}")
print(f"Média: {media:.2f}")
print(f"Maior: {maior}")
print(f"Menor: {menor}")
print(f"Amplitude: {amplitude}")`,
    solucaoComentada: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
soma = sum(valores)
maior = max(valores)
menor = min(valores)
media = soma / len(valores)
amplitude = maior - menor
print(f"Soma: {soma}")
print(f"Média: {media:.2f}")
print(f"Maior: {maior}")
print(f"Menor: {menor}")
print(f"Amplitude: {amplitude}")`,
    conceitos: ["sum", "len", "max", "min", "listas", "média"],
  },
  {
    id: "bui-dificil-01",
    materiaId: "funcoes-built-in",
    dificuldade: "dificil",
    titulo: "Mediana",
    enunciado:
      'Leia um inteiro N (N >= 1) e depois N inteiros, cada um em uma chamada de input(). Use sorted() para ordenar. Imprima "Mediana: X.X" com uma casa decimal; para N par, a mediana é a média dos dois valores centrais. Exemplo: entradas 5, 3, 1, 4, 2, 5; saída: Mediana: 3.0.',
    codigoInicial: "# Ordene os valores e encontre o valor ou par central.",
    testes: [
      {
        entradas: ["5", "3", "1", "4", "2", "5"],
        saidaEsperada: "Mediana: 3.0",
      },
      {
        entradas: ["4", "10", "20", "30", "40"],
        saidaEsperada: "Mediana: 25.0",
      },
      {
        entradas: ["1", "7"],
        saidaEsperada: "Mediana: 7.0",
      },
      {
        entradas: ["4", "1", "2", "3", "4"],
        saidaEsperada: "Mediana: 2.5",
      },
      {
        entradas: ["6", "9", "1", "8", "2", "7", "3"],
        saidaEsperada: "Mediana: 5.0",
      },
    ],
    dicas: [
      "A mediana está no centro da lista ordenada.",
      "Com quantidade ímpar, use o índice do meio; com quantidade par, combine os dois centrais.",
      "Ordene com sorted(), teste N % 2 e formate a mediana com uma casa decimal.",
    ],
    solucaoReferencia: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
ordenados = sorted(valores)
meio = quantidade // 2
if quantidade % 2 == 1:
    mediana = ordenados[meio]
else:
    mediana = (ordenados[meio - 1] + ordenados[meio]) / 2
print(f"Mediana: {mediana:.1f}")`,
    solucaoComentada: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
ordenados = sorted(valores)  # A mediana usa a posição central da ordem.
meio = quantidade // 2
if quantidade % 2 == 1:
    mediana = ordenados[meio]
else:
    mediana = (ordenados[meio - 1] + ordenados[meio]) / 2
print(f"Mediana: {mediana:.1f}")`,
    conceitos: ["sorted", "listas", "índices", "mediana", "módulo"],
  },
  {
    id: "bui-dificil-02",
    materiaId: "funcoes-built-in",
    dificuldade: "dificil",
    titulo: "Moda",
    enunciado:
      'Leia um inteiro N (N >= 1) e depois N inteiros, cada um em uma chamada de input(). Imprima "Moda: X", com o valor mais frequente. Em caso de empate, imprima o menor dos valores empatados. Use max() com key e count(). Exemplo: entradas 6, 1, 2, 2, 3, 3, 3; saída: Moda: 3.',
    codigoInicial: "# Leia os valores e encontre a moda, desempatando pelo menor valor.",
    testes: [
      {
        entradas: ["6", "1", "2", "2", "3", "3", "3"],
        saidaEsperada: "Moda: 3",
      },
      {
        entradas: ["4", "1", "1", "2", "2"],
        saidaEsperada: "Moda: 1",
      },
      {
        entradas: ["1", "5"],
        saidaEsperada: "Moda: 5",
      },
      {
        entradas: ["4", "-1", "-1", "-2", "-2"],
        saidaEsperada: "Moda: -2",
      },
      {
        entradas: ["6", "4", "4", "9", "9", "9", "4"],
        saidaEsperada: "Moda: 4",
      },
    ],
    dicas: [
      "count(valor) informa quantas vezes um elemento aparece na lista.",
      "Use max() sobre os valores distintos com uma key que considere frequência e valor.",
      "Para desempatar pelo menor, maximize primeiro count e, em seguida, o negativo do valor.",
    ],
    solucaoReferencia: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
moda = max(set(valores), key=lambda valor: (valores.count(valor), -valor))
print(f"Moda: {moda}")`,
    solucaoComentada: `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
# A frequência é o primeiro critério; -valor favorece o menor em caso de empate.
moda = max(set(valores), key=lambda valor: (valores.count(valor), -valor))
print(f"Moda: {moda}")`,
    conceitos: ["max", "key", "count", "set", "desempate"],
  },
  {
    id: "bui-dificil-03",
    materiaId: "funcoes-built-in",
    dificuldade: "dificil",
    titulo: "Palavra mais longa e mais curta",
    enunciado:
      'Leia uma frase sem pontuação em uma chamada de input(). Use max() e min() com key=len para encontrar a palavra mais longa e a mais curta; em empates, vale a primeira palavra na ordem da frase. Imprima "Mais longa: PALAVRA (N)" e na linha seguinte "Mais curta: PALAVRA (N)", com o tamanho entre parênteses. Exemplo: entrada o rato roeu a roupa do rei; saída: Mais longa: roupa (5) e depois Mais curta: o (1).',
    codigoInicial: "# Separe a frase e use max/min com key=len.",
    testes: [
      {
        entradas: ["o rato roeu a roupa do rei"],
        saidaEsperada: "Mais longa: roupa (5)\nMais curta: o (1)",
      },
      {
        entradas: ["sol lua mar"],
        saidaEsperada: "Mais longa: sol (3)\nMais curta: sol (3)",
      },
      {
        entradas: ["python"],
        saidaEsperada: "Mais longa: python (6)\nMais curta: python (6)",
      },
      {
        entradas: ["casa grande pequena casa"],
        saidaEsperada: "Mais longa: pequena (7)\nMais curta: casa (4)",
      },
      {
        entradas: ["ab cd efg hi"],
        saidaEsperada: "Mais longa: efg (3)\nMais curta: ab (2)",
      },
    ],
    dicas: [
      "max() e min() podem usar key para comparar cada palavra pelo seu tamanho.",
      "Separe as palavras com split() e use len como função key.",
      "Imprima a palavra escolhida e seu próprio tamanho; max/min preservam o primeiro empate.",
    ],
    solucaoReferencia: `palavras = input().split()
mais_longa = max(palavras, key=len)
mais_curta = min(palavras, key=len)
print(f"Mais longa: {mais_longa} ({len(mais_longa)})")
print(f"Mais curta: {mais_curta} ({len(mais_curta)})")`,
    solucaoComentada: `palavras = input().split()
mais_longa = max(palavras, key=len)  # Em empate, max mantém a primeira palavra.
mais_curta = min(palavras, key=len)  # min também preserva a primeira ocorrência.
print(f"Mais longa: {mais_longa} ({len(mais_longa)})")
print(f"Mais curta: {mais_curta} ({len(mais_curta)})")`,
    conceitos: ["max", "min", "key", "len", "split"],
  },
  {
    id: "bui-dificil-04",
    materiaId: "funcoes-built-in",
    dificuldade: "dificil",
    titulo: "Notas do skatista",
    enunciado:
      'Leia 5 notas float, cada uma em uma chamada de input(). Remova uma ocorrência da maior nota e uma ocorrência da menor nota usando remove(). Calcule e imprima "Média: X.XX" das 3 notas restantes, com duas casas. Exemplo: entradas 8, 9, 7, 10, 6; saída: Média: 8.00.',
    codigoInicial: "# Remova uma nota máxima e uma mínima antes de calcular a média.",
    testes: [
      { entradas: ["8", "9", "7", "10", "6"], saidaEsperada: "Média: 8.00" },
      { entradas: ["9", "9", "9", "9", "9"], saidaEsperada: "Média: 9.00" },
      { entradas: ["5", "10", "5", "10", "7"], saidaEsperada: "Média: 7.33" },
      { entradas: ["0", "10", "5", "5", "5"], saidaEsperada: "Média: 5.00" },
      {
        entradas: ["8.5", "9.5", "7.5", "9", "8"],
        saidaEsperada: "Média: 8.50",
      },
    ],
    dicas: [
      "remove() retira uma única ocorrência do valor informado.",
      "Encontre max() e min() da lista e remova cada um uma vez.",
      "Some as três notas restantes e divida por 3 antes de formatar com duas casas.",
    ],
    solucaoReferencia: `notas = []
for _ in range(5):
    notas.append(float(input()))
notas.remove(max(notas))
notas.remove(min(notas))
media = sum(notas) / len(notas)
print(f"Média: {media:.2f}")`,
    solucaoComentada: `notas = []
for _ in range(5):
    notas.append(float(input()))
notas.remove(max(notas))  # remove tira somente uma ocorrência do máximo.
notas.remove(min(notas))  # Depois remove uma ocorrência do mínimo.
media = sum(notas) / len(notas)
print(f"Média: {media:.2f}")`,
    conceitos: ["listas", "max", "min", "remove", "sum", "len"],
  },
  {
    id: "bui-dificil-05",
    materiaId: "funcoes-built-in",
    dificuldade: "dificil",
    titulo: "Boletim da turma",
    enunciado:
      'Leia um inteiro N e depois N pares de entradas em chamadas separadas: nome e nota float, nessa ordem. Os nomes são distintos. Guarde em um dicionário nome→nota. Imprima 4 linhas: "Média da turma: X.XX", "Melhor: NOME (N.N)" com max() e key=dicionario.get, "Pior: NOME (N.N)" com min() e key=dicionario.get, ambas as notas com uma casa, e "Acima da média: K", contando notas estritamente maiores que a média. Empates em melhor/pior usam a primeira pessoa lida. Exemplo: entradas 3, Ana, 8, Bia, 6, Caio, 10; saída: Média da turma: 8.00, Melhor: Caio (10.0), Pior: Bia (6.0), Acima da média: 1.',
    codigoInicial: "# Leia os alunos e notas; calcule a média, extremos e quantidade acima dela.",
    testes: [
      {
        entradas: ["3", "Ana", "8", "Bia", "6", "Caio", "10"],
        saidaEsperada:
          "Média da turma: 8.00\nMelhor: Caio (10.0)\nPior: Bia (6.0)\nAcima da média: 1",
      },
      {
        entradas: ["2", "Lia", "7", "Dan", "7"],
        saidaEsperada:
          "Média da turma: 7.00\nMelhor: Lia (7.0)\nPior: Lia (7.0)\nAcima da média: 0",
      },
      {
        entradas: ["4", "A", "5", "B", "10", "C", "10", "D", "0"],
        saidaEsperada:
          "Média da turma: 6.25\nMelhor: B (10.0)\nPior: D (0.0)\nAcima da média: 2",
      },
      {
        entradas: ["1", "Zé", "3"],
        saidaEsperada:
          "Média da turma: 3.00\nMelhor: Zé (3.0)\nPior: Zé (3.0)\nAcima da média: 0",
      },
      {
        entradas: ["3", "X", "9.5", "Y", "8", "Z", "7"],
        saidaEsperada:
          "Média da turma: 8.17\nMelhor: X (9.5)\nPior: Z (7.0)\nAcima da média: 1",
      },
    ],
    dicas: [
      "Guarde as notas em um dicionário para relacionar cada pessoa ao resultado.",
      "Use sum()/len() para a média e max()/min() com key=notas.get para os extremos.",
      "Conte somente valores estritamente maiores que a média e formate cada linha com o número de casas especificado.",
    ],
    solucaoReferencia: `quantidade = int(input())
notas = {}
for _ in range(quantidade):
    nome = input()
    nota = float(input())
    notas[nome] = nota
media = sum(notas.values()) / len(notas)
melhor = max(notas, key=notas.get)
pior = min(notas, key=notas.get)
acima = 0
for nota in notas.values():
    if nota > media:
        acima += 1
print(f"Média da turma: {media:.2f}")
print(f"Melhor: {melhor} ({notas[melhor]:.1f})")
print(f"Pior: {pior} ({notas[pior]:.1f})")
print(f"Acima da média: {acima}")`,
    solucaoComentada: `quantidade = int(input())
notas = {}
for _ in range(quantidade):
    nome = input()
    nota = float(input())
    notas[nome] = nota  # A ordem de inserção resolve empates em max/min.
media = sum(notas.values()) / len(notas)
melhor = max(notas, key=notas.get)
pior = min(notas, key=notas.get)
acima = 0
for nota in notas.values():
    if nota > media:  # Igual à média não conta como acima.
        acima += 1
print(f"Média da turma: {media:.2f}")
print(f"Melhor: {melhor} ({notas[melhor]:.1f})")
print(f"Pior: {pior} ({notas[pior]:.1f})")
print(f"Acima da média: {acima}")`,
    conceitos: ["dicionários", "sum", "len", "max", "min", "comparação"],
  },
];
