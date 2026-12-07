import type { Exercicio } from "../../types/domain";

export const listsExercises: Exercicio[] = [
  {
    id: "lis-facil-01",
    materiaId: "listas",
    dificuldade: "facil",
    titulo: "Ler e mostrar",
    enunciado:
      'Leia 5 inteiros, cada um em uma chamada de input(), guarde-os em uma lista e imprima "Lista: [...]" usando a representação padrão de listas do Python. Exemplo: entradas 1, 2, 3, 4, 5; saída: Lista: [1, 2, 3, 4, 5].',
    codigoInicial: "# Leia os cinco inteiros e guarde-os em uma lista.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5"],
        saidaEsperada: "Lista: [1, 2, 3, 4, 5]",
      },
      {
        entradas: ["10", "-2", "0", "7", "7"],
        saidaEsperada: "Lista: [10, -2, 0, 7, 7]",
      },
      {
        entradas: ["0", "0", "0", "0", "0"],
        saidaEsperada: "Lista: [0, 0, 0, 0, 0]",
      },
    ],
    dicas: [
      "Uma lista pode guardar os valores na ordem em que são lidos.",
      "Use um for para repetir a leitura cinco vezes e append() para adicionar cada valor.",
      "Comece com uma lista vazia, converta cada entrada para int, acrescente-a à lista e imprima o texto junto da lista.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(5):
    numeros.append(int(input()))
print(f"Lista: {numeros}")`,
    solucaoComentada: `numeros = []  # A lista começa vazia.
for _ in range(5):  # Repete a leitura para os cinco valores.
    numero = int(input())  # Converte cada entrada para inteiro.
    numeros.append(numero)  # Mantém a ordem em que os valores foram lidos.
print(f"Lista: {numeros}")  # O formato padrão mostra os colchetes e os valores.`,
    conceitos: ["listas", "input", "int", "for", "append"],
  },
  {
    id: "lis-facil-02",
    materiaId: "listas",
    dificuldade: "facil",
    titulo: "Lista invertida",
    enunciado:
      'Leia 5 inteiros, cada um em uma chamada de input(), e imprima "Invertida: [...]" com a ordem inversa, usando a representação padrão de listas do Python. Exemplo: entradas 1, 2, 3, 4, 5; saída: Invertida: [5, 4, 3, 2, 1].',
    codigoInicial: "# Leia cinco inteiros e imprima a lista na ordem inversa.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5"],
        saidaEsperada: "Invertida: [5, 4, 3, 2, 1]",
      },
      {
        entradas: ["9", "8", "7", "6", "0"],
        saidaEsperada: "Invertida: [0, 6, 7, 8, 9]",
      },
      {
        entradas: ["1", "1", "2", "2", "3"],
        saidaEsperada: "Invertida: [3, 2, 2, 1, 1]",
      },
    ],
    dicas: [
      "Uma lista pode ser percorrida do último elemento para o primeiro.",
      "Depois de montar a lista, use um fatiamento com passo negativo.",
      "Leia os cinco valores com um for e imprima a lista fatiada com `[::-1]`.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(5):
    numeros.append(int(input()))
print(f"Invertida: {numeros[::-1]}")`,
    solucaoComentada: `numeros = []
for _ in range(5):
    numeros.append(int(input()))
invertida = numeros[::-1]  # O passo -1 percorre a lista de trás para frente.
print(f"Invertida: {invertida}")`,
    conceitos: ["listas", "for", "append", "fatiamento"],
  },
  {
    id: "lis-facil-03",
    materiaId: "listas",
    dificuldade: "facil",
    titulo: "Soma e média",
    enunciado:
      'Leia 4 inteiros, cada um em uma chamada de input(). Imprima "Soma: S" e, na linha seguinte, "Média: M.MM", com duas casas decimais. Exemplo: entradas 2, 4, 6, 8; saída: Soma: 20 e depois Média: 5.00.',
    codigoInicial: "# Leia quatro inteiros, depois calcule a soma e a média.",
    testes: [
      {
        entradas: ["2", "4", "6", "8"],
        saidaEsperada: "Soma: 20\nMédia: 5.00",
      },
      {
        entradas: ["1", "2", "3", "4"],
        saidaEsperada: "Soma: 10\nMédia: 2.50",
      },
      {
        entradas: ["10", "0", "0", "0"],
        saidaEsperada: "Soma: 10\nMédia: 2.50",
      },
    ],
    dicas: [
      "A soma pode ser calculada com a função sum() aplicada à lista.",
      "Leia os quatro valores em um laço, depois divida a soma por 4.",
      "Imprima a soma na primeira linha e formate a média com `:.2f` na segunda.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(4):
    numeros.append(int(input()))
soma = sum(numeros)
media = soma / 4
print(f"Soma: {soma}")
print(f"Média: {media:.2f}")`,
    solucaoComentada: `numeros = []
for _ in range(4):
    numeros.append(int(input()))
soma = sum(numeros)  # Soma todos os valores da lista.
media = soma / len(numeros)  # Divide pela quantidade de elementos.
print(f"Soma: {soma}")
print(f"Média: {media:.2f}")  # :.2f exibe exatamente duas casas decimais.`,
    conceitos: ["listas", "sum", "len", "média", "formatação"],
  },
  {
    id: "lis-facil-04",
    materiaId: "listas",
    dificuldade: "facil",
    titulo: "Maior e menor",
    enunciado:
      'Leia 5 inteiros, cada um em uma chamada de input(). Imprima "Maior: X" e, na linha seguinte, "Menor: Y". Exemplo: entradas 3, 9, 1, 7, 5; saída: Maior: 9 e depois Menor: 1.',
    codigoInicial: "# Leia cinco inteiros e encontre o maior e o menor.",
    testes: [
      {
        entradas: ["3", "9", "1", "7", "5"],
        saidaEsperada: "Maior: 9\nMenor: 1",
      },
      {
        entradas: ["-5", "-2", "-9", "-1", "-3"],
        saidaEsperada: "Maior: -1\nMenor: -9",
      },
      {
        entradas: ["4", "4", "4", "4", "4"],
        saidaEsperada: "Maior: 4\nMenor: 4",
      },
    ],
    dicas: [
      "As funções max() e min() encontram os extremos de uma lista.",
      "Armazene primeiro os cinco valores em uma lista.",
      "Após preencher a lista, imprima max(lista) e min(lista) nos formatos pedidos.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(5):
    numeros.append(int(input()))
print(f"Maior: {max(numeros)}")
print(f"Menor: {min(numeros)}")`,
    solucaoComentada: `numeros = []
for _ in range(5):
    numeros.append(int(input()))
maior = max(numeros)  # max encontra o maior elemento.
menor = min(numeros)  # min encontra o menor elemento.
print(f"Maior: {maior}")
print(f"Menor: {menor}")`,
    conceitos: ["listas", "max", "min", "for"],
  },
  {
    id: "lis-facil-05",
    materiaId: "listas",
    dificuldade: "facil",
    titulo: "Está na lista?",
    enunciado:
      'Leia 5 inteiros para uma lista, cada um em uma chamada de input(), e depois leia um sexto inteiro X. Imprima "Está na lista" se X estiver entre os valores; caso contrário, imprima "Não está na lista". Exemplo: entradas 1, 2, 3, 4, 5, 3; saída: Está na lista.',
    codigoInicial: "# Leia cinco valores e verifique se o sexto está na lista.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5", "3"],
        saidaEsperada: "Está na lista",
      },
      {
        entradas: ["1", "2", "3", "4", "5", "9"],
        saidaEsperada: "Não está na lista",
      },
      {
        entradas: ["7", "7", "7", "7", "7", "7"],
        saidaEsperada: "Está na lista",
      },
    ],
    dicas: [
      "O operador `in` verifica se um valor pertence a uma lista.",
      "Monte a lista com as cinco primeiras entradas e leia X depois.",
      "Use `if x in numeros` para escolher entre as duas mensagens.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(5):
    numeros.append(int(input()))
x = int(input())
if x in numeros:
    print("Está na lista")
else:
    print("Não está na lista")`,
    solucaoComentada: `numeros = []
for _ in range(5):
    numeros.append(int(input()))
x = int(input())  # A sexta entrada é o valor que será procurado.
if x in numeros:  # in retorna True quando o valor aparece na lista.
    print("Está na lista")
else:
    print("Não está na lista")`,
    conceitos: ["listas", "in", "if/else", "input"],
  },
  {
    id: "lis-medio-01",
    materiaId: "listas",
    dificuldade: "medio",
    titulo: "Pares e ímpares",
    enunciado:
      'Leia 6 inteiros, cada um em uma chamada de input(), e separe-os em duas listas mantendo a ordem de leitura. Imprima "Pares: [...]" e, na linha seguinte, "Ímpares: [...]", com a representação padrão de listas do Python. Exemplo: entradas 1, 2, 3, 4, 5, 6; saída: Pares: [2, 4, 6] e depois Ímpares: [1, 3, 5].',
    codigoInicial: "# Separe os seis inteiros em listas de pares e ímpares.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5", "6"],
        saidaEsperada: "Pares: [2, 4, 6]\nÍmpares: [1, 3, 5]",
      },
      {
        entradas: ["2", "4", "6", "8", "10", "12"],
        saidaEsperada: "Pares: [2, 4, 6, 8, 10, 12]\nÍmpares: []",
      },
      {
        entradas: ["7", "9", "11", "13", "15", "17"],
        saidaEsperada: "Pares: []\nÍmpares: [7, 9, 11, 13, 15, 17]",
      },
      {
        entradas: ["10", "3", "8", "5", "6", "1"],
        saidaEsperada: "Pares: [10, 8, 6]\nÍmpares: [3, 5, 1]",
      },
    ],
    dicas: [
      "O resto da divisão por 2 identifica se um inteiro é par ou ímpar.",
      "Use uma lista para cada grupo e percorra as seis entradas com for.",
      "Converta cada entrada para int e acrescente-a à lista escolhida por `numero % 2`.",
    ],
    solucaoReferencia: `pares = []
impares = []
for _ in range(6):
    numero = int(input())
    if numero % 2 == 0:
        pares.append(numero)
    else:
        impares.append(numero)
print(f"Pares: {pares}")
print(f"Ímpares: {impares}")`,
    solucaoComentada: `pares = []
impares = []
for _ in range(6):
    numero = int(input())
    if numero % 2 == 0:  # Resto zero significa que o número é par.
        pares.append(numero)
    else:
        impares.append(numero)
print(f"Pares: {pares}")
print(f"Ímpares: {impares}")`,
    conceitos: ["listas", "for", "if/else", "operador módulo", "append"],
  },
  {
    id: "lis-medio-02",
    materiaId: "listas",
    dificuldade: "medio",
    titulo: "Múltiplos de 3",
    enunciado:
      "Leia um inteiro N (N >= 1) e imprima a lista dos múltiplos de 3 entre 1 e N, inclusive, usando a representação padrão de listas do Python. Exemplo: entrada 10; saída: [3, 6, 9].",
    codigoInicial: "# Leia N e crie uma lista com seus múltiplos de 3.",
    testes: [
      { entradas: ["10"], saidaEsperada: "[3, 6, 9]" },
      { entradas: ["2"], saidaEsperada: "[]" },
      { entradas: ["15"], saidaEsperada: "[3, 6, 9, 12, 15]" },
      { entradas: ["3"], saidaEsperada: "[3]" },
    ],
    dicas: [
      "Um múltiplo de 3 tem resto zero quando dividido por 3.",
      "Percorra os inteiros de 1 até N com um for e range().",
      "Comece com uma lista vazia, acrescente os valores divisíveis por 3 e imprima a lista.",
    ],
    solucaoReferencia: `n = int(input())
multiplos = []
for numero in range(1, n + 1):
    if numero % 3 == 0:
        multiplos.append(numero)
print(multiplos)`,
    solucaoComentada: `n = int(input())  # Lê o limite superior.
multiplos = []
for numero in range(1, n + 1):  # Inclui N usando n + 1 como fim do range.
    if numero % 3 == 0:
        multiplos.append(numero)
print(multiplos)  # A lista vazia aparece como [].`,
    conceitos: ["listas", "for", "range", "operador módulo", "append"],
  },
  {
    id: "lis-medio-03",
    materiaId: "listas",
    dificuldade: "medio",
    titulo: "Fatiamento",
    enunciado:
      'Leia 8 inteiros, cada um em uma chamada de input(). Imprima três linhas: "Primeiros: [...]" com os 3 primeiros elementos; "Últimos: [...]" com os 3 últimos; e "Posições pares: [...]" com os elementos dos índices 0, 2, 4 e 6. Use a representação padrão de listas do Python. Exemplo: entradas 1 a 8; saída: Primeiros: [1, 2, 3], Últimos: [6, 7, 8], Posições pares: [1, 3, 5, 7].',
    codigoInicial: "# Leia oito inteiros e use fatiamento para selecionar os grupos.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5", "6", "7", "8"],
        saidaEsperada:
          "Primeiros: [1, 2, 3]\nÚltimos: [6, 7, 8]\nPosições pares: [1, 3, 5, 7]",
      },
      {
        entradas: ["10", "20", "30", "40", "50", "60", "70", "80"],
        saidaEsperada:
          "Primeiros: [10, 20, 30]\nÚltimos: [60, 70, 80]\nPosições pares: [10, 30, 50, 70]",
      },
      {
        entradas: ["8", "7", "6", "5", "4", "3", "2", "1"],
        saidaEsperada:
          "Primeiros: [8, 7, 6]\nÚltimos: [3, 2, 1]\nPosições pares: [8, 6, 4, 2]",
      },
    ],
    dicas: [
      "Fatiamentos selecionam trechos de uma lista sem alterar a original.",
      "Use um fatiamento do início para os três primeiros e índices negativos para os últimos.",
      "Para os índices pares, use um passo 2 começando no índice 0; imprima cada lista no formato pedido.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(8):
    numeros.append(int(input()))
print(f"Primeiros: {numeros[:3]}")
print(f"Últimos: {numeros[-3:]}")
print(f"Posições pares: {numeros[::2]}")`,
    solucaoComentada: `numeros = []
for _ in range(8):
    numeros.append(int(input()))
print(f"Primeiros: {numeros[:3]}")  # O limite 3 não é incluído.
print(f"Últimos: {numeros[-3:]}")  # Índices negativos contam a partir do fim.
print(f"Posições pares: {numeros[::2]}")  # O passo 2 seleciona índices 0, 2, 4 e 6.`,
    conceitos: ["listas", "fatiamento", "índices", "passo"],
  },
  {
    id: "lis-medio-04",
    materiaId: "listas",
    dificuldade: "medio",
    titulo: "Acima da média",
    enunciado:
      'Leia 5 inteiros, cada um em uma chamada de input(). Imprima "Média: X.XX" com duas casas decimais e, depois, os valores estritamente acima da média, um por linha, na ordem original. Se nenhum estiver acima, imprima apenas a linha da média. Exemplo: entradas 1, 2, 3, 4, 5; saída: Média: 3.00, depois 4 e 5 em linhas separadas.',
    codigoInicial: "# Leia cinco inteiros, calcule a média e mostre os que a superam.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5"],
        saidaEsperada: "Média: 3.00\n4\n5",
      },
      {
        entradas: ["10", "10", "10", "10", "10"],
        saidaEsperada: "Média: 10.00",
      },
      {
        entradas: ["2", "8", "4", "6", "5"],
        saidaEsperada: "Média: 5.00\n8\n6",
      },
      {
        entradas: ["0", "0", "0", "0", "10"],
        saidaEsperada: "Média: 2.00\n10",
      },
    ],
    dicas: [
      "A média é a soma dos valores dividida pela quantidade de elementos.",
      "Guarde os cinco valores em uma lista e faça um segundo percurso depois de calcular a média.",
      "Imprima a média primeiro; no segundo percurso, imprima apenas valores cuja comparação com a média seja estritamente `>`.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(5):
    numeros.append(int(input()))
media = sum(numeros) / len(numeros)
print(f"Média: {media:.2f}")
for numero in numeros:
    if numero > media:
        print(numero)`,
    solucaoComentada: `numeros = []
for _ in range(5):
    numeros.append(int(input()))
media = sum(numeros) / len(numeros)  # Calcula a média da lista.
print(f"Média: {media:.2f}")
for numero in numeros:
    if numero > media:  # A condição é estritamente maior, não maior ou igual.
        print(numero)  # Se nenhum valor superar a média, o laço não imprime nada.`,
    conceitos: ["listas", "média", "sum", "len", "comparação"],
  },
  {
    id: "lis-medio-05",
    materiaId: "listas",
    dificuldade: "medio",
    titulo: "Remover duplicatas",
    enunciado:
      "Leia 6 inteiros, cada um em uma chamada de input(), e imprima uma lista sem repetições, mantendo apenas a primeira aparição de cada valor e a ordem original. Use a representação padrão de listas do Python. Exemplo: entradas 1, 2, 2, 3, 1, 4; saída: [1, 2, 3, 4].",
    codigoInicial: "# Preserve apenas a primeira aparição de cada valor.",
    testes: [
      {
        entradas: ["1", "2", "2", "3", "1", "4"],
        saidaEsperada: "[1, 2, 3, 4]",
      },
      {
        entradas: ["5", "5", "5", "5", "5", "5"],
        saidaEsperada: "[5]",
      },
      {
        entradas: ["1", "2", "3", "4", "5", "6"],
        saidaEsperada: "[1, 2, 3, 4, 5, 6]",
      },
      {
        entradas: ["3", "1", "3", "2", "1", "2"],
        saidaEsperada: "[3, 1, 2]",
      },
    ],
    dicas: [
      "A lista resultante deve guardar somente valores ainda não encontrados.",
      "Percorra a lista original e use `in` para testar se cada valor já foi adicionado.",
      "Acrescente o valor à nova lista apenas quando ele não estiver nela e imprima essa lista.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(6):
    numeros.append(int(input()))
sem_duplicatas = []
for numero in numeros:
    if numero not in sem_duplicatas:
        sem_duplicatas.append(numero)
print(sem_duplicatas)`,
    solucaoComentada: `numeros = []
for _ in range(6):
    numeros.append(int(input()))
sem_duplicatas = []
for numero in numeros:
    if numero not in sem_duplicatas:  # Mantém só a primeira ocorrência.
        sem_duplicatas.append(numero)  # A ordem original é preservada.
print(sem_duplicatas)`,
    conceitos: ["listas", "in", "not in", "for", "append"],
  },
  {
    id: "lis-dificil-01",
    materiaId: "listas",
    dificuldade: "dificil",
    titulo: "Crescimento diário",
    enunciado:
      'Leia 5 amostras float, cada uma em uma chamada de input(). Para cada par de dias consecutivos, calcule o crescimento percentual `100 * (atual - anterior) / anterior` e arredonde o resultado para inteiro com round(). Imprima "Crescimento diário: [...]" usando a representação padrão de listas do Python. Exemplo: entradas 100, 150, 300, 330, 330; saída: Crescimento diário: [50, 100, 10, 0].',
    codigoInicial: "# Leia cinco amostras e calcule o crescimento entre dias consecutivos.",
    testes: [
      {
        entradas: ["100", "150", "300", "330", "330"],
        saidaEsperada: "Crescimento diário: [50, 100, 10, 0]",
      },
      {
        entradas: ["1.2", "2.1", "3.3", "5.0", "7.8"],
        saidaEsperada: "Crescimento diário: [75, 57, 52, 56]",
      },
      {
        entradas: ["10", "5", "5", "20", "10"],
        saidaEsperada: "Crescimento diário: [-50, 0, 300, -50]",
      },
    ],
    dicas: [
      "Cada taxa depende de duas amostras vizinhas: a anterior e a atual.",
      "Percorra os índices de 1 até o último e use a posição anterior como base.",
      "Calcule a porcentagem para cada par, aplique round(), acrescente à nova lista e imprima o resultado.",
    ],
    solucaoReferencia: `amostras = []
for _ in range(5):
    amostras.append(float(input()))
crescimentos = []
for indice in range(1, len(amostras)):
    anterior = amostras[indice - 1]
    atual = amostras[indice]
    crescimento = 100 * (atual - anterior) / anterior
    crescimentos.append(round(crescimento))
print(f"Crescimento diário: {crescimentos}")`,
    solucaoComentada: `amostras = []
for _ in range(5):
    amostras.append(float(input()))
crescimentos = []
for indice in range(1, len(amostras)):  # Começa na segunda amostra.
    anterior = amostras[indice - 1]
    atual = amostras[indice]
    crescimento = 100 * (atual - anterior) / anterior
    crescimentos.append(round(crescimento))  # Arredonda cada taxa para inteiro.
print(f"Crescimento diário: {crescimentos}")`,
    conceitos: ["listas", "float", "índices", "porcentagem", "round"],
  },
  {
    id: "lis-dificil-02",
    materiaId: "listas",
    dificuldade: "dificil",
    titulo: "Primos até N",
    enunciado:
      "Leia um inteiro N e imprima a lista de todos os números primos entre 2 e N, inclusive, usando a representação padrão de listas do Python. Exemplo: entrada 10; saída: [2, 3, 5, 7].",
    codigoInicial: "# Leia N e reúna em uma lista os números primos até N.",
    testes: [
      { entradas: ["10"], saidaEsperada: "[2, 3, 5, 7]" },
      { entradas: ["2"], saidaEsperada: "[2]" },
      {
        entradas: ["20"],
        saidaEsperada: "[2, 3, 5, 7, 11, 13, 17, 19]",
      },
      { entradas: ["1"], saidaEsperada: "[]" },
      {
        entradas: ["30"],
        saidaEsperada: "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]",
      },
    ],
    dicas: [
      "Um primo maior que 1 só tem dois divisores: 1 e ele mesmo.",
      "Para cada candidato de 2 até N, teste se algum número menor que ele o divide sem resto.",
      "Comece cada candidato como primo, marque-o como não primo ao encontrar um divisor e acrescente os restantes à lista.",
    ],
    solucaoReferencia: `n = int(input())
primos = []
for candidato in range(2, n + 1):
    eh_primo = True
    for divisor in range(2, candidato):
        if candidato % divisor == 0:
            eh_primo = False
            break
    if eh_primo:
        primos.append(candidato)
print(primos)`,
    solucaoComentada: `n = int(input())
primos = []
for candidato in range(2, n + 1):  # Testa todos os valores do intervalo.
    eh_primo = True
    for divisor in range(2, candidato):
        if candidato % divisor == 0:  # Um divisor exato prova que não é primo.
            eh_primo = False
            break
    if eh_primo:
        primos.append(candidato)
print(primos)  # Para N menor que 2, a lista permanece vazia.`,
    conceitos: ["listas", "laços aninhados", "operador módulo", "primos", "break"],
  },
  {
    id: "lis-dificil-03",
    materiaId: "listas",
    dificuldade: "dificil",
    titulo: "Segundo maior",
    enunciado:
      'Leia 6 inteiros, cada um em uma chamada de input(). Imprima "Segundo maior: X", em que X é o segundo maior valor distinto; valores repetidos contam uma única vez. Não use sort() nem sorted(). É garantido que existem pelo menos dois valores distintos. Exemplo: entradas 5, 1, 9, 3, 7, 2; saída: Segundo maior: 7.',
    codigoInicial: "# Encontre o segundo maior valor distinto sem ordenar a lista.",
    testes: [
      {
        entradas: ["5", "1", "9", "3", "7", "2"],
        saidaEsperada: "Segundo maior: 7",
      },
      {
        entradas: ["10", "10", "9", "9", "8", "8"],
        saidaEsperada: "Segundo maior: 9",
      },
      {
        entradas: ["1", "2", "3", "4", "5", "6"],
        saidaEsperada: "Segundo maior: 5",
      },
      {
        entradas: ["-1", "-5", "-3", "-2", "-4", "-6"],
        saidaEsperada: "Segundo maior: -2",
      },
      {
        entradas: ["4", "4", "4", "4", "4", "3"],
        saidaEsperada: "Segundo maior: 3",
      },
    ],
    dicas: [
      "Mantenha duas variáveis para registrar os maiores valores encontrados.",
      "Ao encontrar um valor maior que o primeiro, desloque o antigo primeiro para a posição de segundo.",
      "Atualize o segundo maior apenas com valores estritamente menores que o maior e maiores que o segundo atual.",
    ],
    solucaoReferencia: `numeros = []
for _ in range(6):
    numeros.append(int(input()))
maior = numeros[0]
segundo_maior = None
for numero in numeros[1:]:
    if numero > maior:
        segundo_maior = maior
        maior = numero
    elif numero < maior and (segundo_maior is None or numero > segundo_maior):
        segundo_maior = numero
print(f"Segundo maior: {segundo_maior}")`,
    solucaoComentada: `numeros = []
for _ in range(6):
    numeros.append(int(input()))
maior = numeros[0]
segundo_maior = None  # Ainda não há um segundo valor distinto.
for numero in numeros[1:]:
    if numero > maior:
        segundo_maior = maior  # O antigo maior passa a ser o segundo.
        maior = numero
    elif numero < maior and (segundo_maior is None or numero > segundo_maior):
        segundo_maior = numero  # Ignora repetições do maior.
print(f"Segundo maior: {segundo_maior}")`,
    conceitos: ["listas", "percorrer", "comparação", "valores distintos"],
  },
  {
    id: "lis-dificil-04",
    materiaId: "listas",
    dificuldade: "dificil",
    titulo: "Gabarito",
    enunciado:
      'O gabarito fixo da prova é a lista ["D", "A", "C", "B", "A", "D", "C", "C", "A", "B"], correspondente às questões 1 a 10. Leia 10 respostas, cada uma em uma chamada de input(); aceite letras maiúsculas ou minúsculas. Imprima "Acertos: N" e, na linha seguinte, "Aprovado" se houver 6 ou mais acertos, ou "Reprovado" caso contrário. Exemplo: respostas d, a, c, b, a, d, c, c, a, b; saída: Acertos: 10 e depois Aprovado.',
    codigoInicial: "# Compare as dez respostas com o gabarito fixo.",
    testes: [
      {
        entradas: ["D", "A", "C", "B", "A", "D", "C", "C", "A", "B"],
        saidaEsperada: "Acertos: 10\nAprovado",
      },
      {
        entradas: ["a", "a", "a", "a", "a", "a", "a", "a", "a", "a"],
        saidaEsperada: "Acertos: 3\nReprovado",
      },
      {
        entradas: ["d", "a", "c", "b", "a", "d", "x", "x", "x", "x"],
        saidaEsperada: "Acertos: 6\nAprovado",
      },
      {
        entradas: ["B", "B", "B", "B", "B", "B", "B", "B", "B", "B"],
        saidaEsperada: "Acertos: 2\nReprovado",
      },
    ],
    dicas: [
      "Converta cada resposta para maiúscula antes de compará-la.",
      "Guarde as dez respostas em uma lista e percorra os índices junto do gabarito.",
      "Conte quantas posições são iguais, imprima o total e use um if com limite 6 para a situação.",
    ],
    solucaoReferencia: `gabarito = ["D", "A", "C", "B", "A", "D", "C", "C", "A", "B"]
respostas = []
for _ in range(10):
    respostas.append(input().upper())
acertos = 0
for indice in range(10):
    if respostas[indice] == gabarito[indice]:
        acertos += 1
print(f"Acertos: {acertos}")
if acertos >= 6:
    print("Aprovado")
else:
    print("Reprovado")`,
    solucaoComentada: `gabarito = ["D", "A", "C", "B", "A", "D", "C", "C", "A", "B"]
respostas = []
for _ in range(10):
    respostas.append(input().upper())  # Permite respostas em minúsculas.
acertos = 0
for indice in range(10):
    if respostas[indice] == gabarito[indice]:
        acertos += 1
print(f"Acertos: {acertos}")
if acertos >= 6:  # Seis acertos são suficientes para aprovação.
    print("Aprovado")
else:
    print("Reprovado")`,
    conceitos: ["listas", "strings", "upper", "índices", "contadores"],
  },
  {
    id: "lis-dificil-05",
    materiaId: "listas",
    dificuldade: "dificil",
    titulo: "Matriz 3x3",
    enunciado:
      'Leia 9 inteiros, cada um em uma chamada de input(), linha por linha, e monte uma lista de 3 listas (matriz 3x3). Imprima 4 linhas: "Linha 1: S", "Linha 2: S", "Linha 3: S" com a soma de cada linha, e "Diagonal: D" com a soma da diagonal principal. Exemplo: entradas 1, 2, 3, 4, 5, 6, 7, 8, 9; saída: Linha 1: 6, Linha 2: 15, Linha 3: 24, Diagonal: 15.',
    codigoInicial: "# Leia os valores em três linhas e calcule as somas pedidas.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
        saidaEsperada:
          "Linha 1: 6\nLinha 2: 15\nLinha 3: 24\nDiagonal: 15",
      },
      {
        entradas: ["1", "0", "0", "0", "1", "0", "0", "0", "1"],
        saidaEsperada:
          "Linha 1: 1\nLinha 2: 1\nLinha 3: 1\nDiagonal: 3",
      },
      {
        entradas: ["2", "2", "2", "3", "3", "3", "4", "4", "4"],
        saidaEsperada:
          "Linha 1: 6\nLinha 2: 9\nLinha 3: 12\nDiagonal: 9",
      },
    ],
    dicas: [
      "Uma matriz 3x3 pode ser representada por uma lista que contém três listas.",
      "Use dois laços: um para criar cada linha e outro para ler seus três valores.",
      "Some cada linha com sum(); a diagonal principal usa os elementos [0][0], [1][1] e [2][2].",
    ],
    solucaoReferencia: `matriz = []
for _ in range(3):
    linha = []
    for _ in range(3):
        linha.append(int(input()))
    matriz.append(linha)
for indice in range(3):
    print(f"Linha {indice + 1}: {sum(matriz[indice])}")
diagonal = matriz[0][0] + matriz[1][1] + matriz[2][2]
print(f"Diagonal: {diagonal}")`,
    solucaoComentada: `matriz = []
for _ in range(3):
    linha = []
    for _ in range(3):
        linha.append(int(input()))  # Preenche uma linha com três inteiros.
    matriz.append(linha)  # Adiciona a linha completa à matriz.
for indice in range(3):
    print(f"Linha {indice + 1}: {sum(matriz[indice])}")
diagonal = matriz[0][0] + matriz[1][1] + matriz[2][2]
print(f"Diagonal: {diagonal}")`,
    conceitos: ["listas aninhadas", "matriz", "laços aninhados", "índices", "sum"],
  },
];
