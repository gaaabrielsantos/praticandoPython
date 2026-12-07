import type { Exercicio } from "../../types/domain";

export const librariesExercises: Exercicio[] = [
  {
    id: "bib-facil-01",
    materiaId: "bibliotecas",
    dificuldade: "facil",
    titulo: "Raiz quadrada",
    enunciado:
      'Leia um número n como float em uma chamada de input(). Importe math e use math.sqrt(n). Imprima "Raiz: X.XX" com duas casas decimais. Exemplo: entrada 16; saída: Raiz: 4.00.',
    codigoInicial: "# Importe math e calcule a raiz quadrada do número lido.",
    testes: [
      { entradas: ["16"], saidaEsperada: "Raiz: 4.00" },
      { entradas: ["2"], saidaEsperada: "Raiz: 1.41" },
      { entradas: ["10"], saidaEsperada: "Raiz: 3.16" },
      { entradas: ["0"], saidaEsperada: "Raiz: 0.00" },
    ],
    dicas: [
      "A biblioteca math oferece uma função pronta para raiz quadrada.",
      "Importe math, converta a entrada para float e chame sqrt.",
      "Guarde math.sqrt(n) e use uma f-string com `:.2f` no rótulo Raiz.",
    ],
    solucaoReferencia: `import math
n = float(input())
print(f"Raiz: {math.sqrt(n):.2f}")`,
    solucaoComentada: `import math
n = float(input())  # A entrada pode conter uma parte decimal.
raiz = math.sqrt(n)  # sqrt calcula a raiz quadrada.
print(f"Raiz: {raiz:.2f}")  # Mostra sempre duas casas decimais.`,
    conceitos: ["import", "math.sqrt", "float", "formatação"],
  },
  {
    id: "bib-facil-02",
    materiaId: "bibliotecas",
    dificuldade: "facil",
    titulo: "Potência com math.pow",
    enunciado:
      'Leia uma base e um expoente como inteiros, cada um em uma chamada de input(), nessa ordem. Importe math e calcule com math.pow(base, expoente). Imprima "Resultado: X.X" com uma casa decimal; math.pow sempre devolve float. Exemplo: entradas 2 e 10; saída: Resultado: 1024.0.',
    codigoInicial: "# Importe math e calcule a potência com math.pow.",
    testes: [
      { entradas: ["2", "10"], saidaEsperada: "Resultado: 1024.0" },
      { entradas: ["3", "0"], saidaEsperada: "Resultado: 1.0" },
      { entradas: ["5", "3"], saidaEsperada: "Resultado: 125.0" },
      { entradas: ["2", "-1"], saidaEsperada: "Resultado: 0.5" },
    ],
    dicas: [
      "math.pow recebe a base e o expoente e retorna um número float.",
      "Leia as duas entradas como inteiros antes de chamar a função.",
      "Passe base e expoente a math.pow e formate o resultado com `:.1f`.",
    ],
    solucaoReferencia: `import math
base = int(input())
expoente = int(input())
resultado = math.pow(base, expoente)
print(f"Resultado: {resultado:.1f}")`,
    solucaoComentada: `import math
base = int(input())
expoente = int(input())
resultado = math.pow(base, expoente)  # O resultado é float, mesmo para potências inteiras.
print(f"Resultado: {resultado:.1f}")`,
    conceitos: ["import", "math.pow", "int", "formatação"],
  },
  {
    id: "bib-facil-03",
    materiaId: "bibliotecas",
    dificuldade: "facil",
    titulo: "Teto e piso",
    enunciado:
      'Leia um número como float em uma chamada de input(). Importe math e use math.ceil para o teto e math.floor para o piso. Imprima "Teto: N" e, na linha seguinte, "Piso: M", ambos inteiros. Exemplo: entrada 3.2; saída: Teto: 4 e depois Piso: 3.',
    codigoInicial: "# Importe math e mostre o teto e o piso do número.",
    testes: [
      { entradas: ["3.2"], saidaEsperada: "Teto: 4\nPiso: 3" },
      { entradas: ["-3.2"], saidaEsperada: "Teto: -3\nPiso: -4" },
      { entradas: ["5.0"], saidaEsperada: "Teto: 5\nPiso: 5" },
      { entradas: ["7.9"], saidaEsperada: "Teto: 8\nPiso: 7" },
    ],
    dicas: [
      "Arredondar para cima e para baixo são operações diferentes de round.",
      "Use math.ceil para o menor inteiro maior ou igual e math.floor para o maior inteiro menor ou igual.",
      "Converta a entrada para float e imprima math.ceil(n) antes de math.floor(n).",
    ],
    solucaoReferencia: `import math
n = float(input())
print(f"Teto: {math.ceil(n)}")
print(f"Piso: {math.floor(n)}")`,
    solucaoComentada: `import math
n = float(input())
teto = math.ceil(n)  # ceil arredonda em direção ao próximo inteiro para cima.
piso = math.floor(n)  # floor arredonda em direção ao inteiro abaixo.
print(f"Teto: {teto}")
print(f"Piso: {piso}")`,
    conceitos: ["import", "math.ceil", "math.floor", "float"],
  },
  {
    id: "bib-facil-04",
    materiaId: "bibliotecas",
    dificuldade: "facil",
    titulo: "Área do círculo",
    enunciado:
      'Leia o raio como float em uma chamada de input(). Importe math e calcule a área usando math.pi × raio². Imprima "Área: X.XX" com duas casas decimais. Exemplo: entrada 1; saída: Área: 3.14.',
    codigoInicial: "# Importe math e calcule a área do círculo a partir do raio.",
    testes: [
      { entradas: ["1"], saidaEsperada: "Área: 3.14" },
      { entradas: ["2"], saidaEsperada: "Área: 12.57" },
      { entradas: ["0.5"], saidaEsperada: "Área: 0.79" },
      { entradas: ["10"], saidaEsperada: "Área: 314.16" },
    ],
    dicas: [
      "A área do círculo é π multiplicado pelo raio ao quadrado.",
      "Use math.pi e o operador ** para calcular o quadrado do raio.",
      "Leia o raio como float, calcule math.pi * raio ** 2 e formate com `:.2f`.",
    ],
    solucaoReferencia: `import math
raio = float(input())
area = math.pi * raio ** 2
print(f"Área: {area:.2f}")`,
    solucaoComentada: `import math
raio = float(input())
area = math.pi * raio ** 2  # math.pi fornece uma aproximação precisa de π.
print(f"Área: {area:.2f}")`,
    conceitos: ["import", "math.pi", "float", "potencia", "formatação"],
  },
  {
    id: "bib-facil-05",
    materiaId: "bibliotecas",
    dificuldade: "facil",
    titulo: "MDC",
    enunciado:
      'Leia dois inteiros não negativos, cada um em uma chamada de input(), nessa ordem. Importe math e use math.gcd para calcular o máximo divisor comum. Imprima "MDC: N". Exemplo: entradas 12 e 18; saída: MDC: 6.',
    codigoInicial: "# Importe math e calcule o máximo divisor comum dos dois números.",
    testes: [
      { entradas: ["12", "18"], saidaEsperada: "MDC: 6" },
      { entradas: ["7", "13"], saidaEsperada: "MDC: 1" },
      { entradas: ["100", "75"], saidaEsperada: "MDC: 25" },
      { entradas: ["0", "5"], saidaEsperada: "MDC: 5" },
    ],
    dicas: [
      "O MDC é o maior inteiro que divide os dois valores sem deixar resto.",
      "A função math.gcd recebe os dois inteiros como argumentos.",
      "Leia ambos com int(), chame math.gcd(a, b) e imprima o resultado com o rótulo MDC.",
    ],
    solucaoReferencia: `import math
a = int(input())
b = int(input())
print(f"MDC: {math.gcd(a, b)}")`,
    solucaoComentada: `import math
a = int(input())
b = int(input())
mdc = math.gcd(a, b)  # gcd calcula o máximo divisor comum.
print(f"MDC: {mdc}")`,
    conceitos: ["import", "math.gcd", "int"],
  },
  {
    id: "bib-medio-01",
    materiaId: "bibliotecas",
    dificuldade: "medio",
    titulo: "Raízes inteiras",
    enunciado:
      'Leia 5 inteiros não negativos, cada um em uma chamada de input(), na ordem. Importe math. Para cada valor cuja raiz quadrada seja inteira, imprima "N tem raiz inteira R", mantendo a ordem de leitura; zero e um também contam. Se nenhum tiver raiz inteira, imprima "Nenhuma raiz inteira". Exemplo: entradas 2, 4, 8, 15 e 25; saída: 4 tem raiz inteira 2 e depois 25 tem raiz inteira 5.',
    codigoInicial: "# Importe math e verifique quais entradas são quadrados perfeitos.",
    testes: [
      {
        entradas: ["2", "4", "8", "15", "25"],
        saidaEsperada: "4 tem raiz inteira 2\n25 tem raiz inteira 5",
      },
      {
        entradas: ["2", "3", "5", "6", "7"],
        saidaEsperada: "Nenhuma raiz inteira",
      },
      {
        entradas: ["0", "1", "9", "100", "50"],
        saidaEsperada:
          "0 tem raiz inteira 0\n1 tem raiz inteira 1\n9 tem raiz inteira 3\n100 tem raiz inteira 10",
      },
      {
        entradas: ["16", "16", "17", "18", "19"],
        saidaEsperada: "16 tem raiz inteira 4\n16 tem raiz inteira 4",
      },
    ],
    dicas: [
      "Um quadrado perfeito é um número que pode ser escrito como um inteiro multiplicado por ele mesmo.",
      "Use math.isqrt para obter a raiz inteira e compare o quadrado dela com o número original.",
      "Percorra as cinco entradas na ordem, imprima os casos em que raiz * raiz == número e use uma variável para detectar se encontrou algum.",
    ],
    solucaoReferencia: `import math
valores = [int(input()) for _ in range(5)]
encontrou = False
for numero in valores:
    raiz = math.isqrt(numero)
    if raiz * raiz == numero:
        print(f"{numero} tem raiz inteira {raiz}")
        encontrou = True
if not encontrou:
    print("Nenhuma raiz inteira")`,
    solucaoComentada: `import math
valores = [int(input()) for _ in range(5)]
encontrou = False
for numero in valores:
    raiz = math.isqrt(numero)  # isqrt devolve a parte inteira da raiz.
    if raiz * raiz == numero:  # A igualdade confirma que a raiz é exata.
        print(f"{numero} tem raiz inteira {raiz}")
        encontrou = True
if not encontrou:
    print("Nenhuma raiz inteira")`,
    conceitos: ["import", "math.isqrt", "laço for", "quadrado perfeito"],
  },
  {
    id: "bib-medio-02",
    materiaId: "bibliotecas",
    dificuldade: "medio",
    titulo: "Hipotenusa",
    enunciado:
      'Leia os dois catetos como floats, cada um em uma chamada de input(), nessa ordem. Importe math e calcule a hipotenusa com math.sqrt ou math.hypot. Imprima "Hipotenusa: X.XX" com duas casas decimais. Exemplo: entradas 3 e 4; saída: Hipotenusa: 5.00.',
    codigoInicial: "# Importe math e calcule a hipotenusa a partir dos dois catetos.",
    testes: [
      { entradas: ["3", "4"], saidaEsperada: "Hipotenusa: 5.00" },
      { entradas: ["1", "1"], saidaEsperada: "Hipotenusa: 1.41" },
      { entradas: ["5", "12"], saidaEsperada: "Hipotenusa: 13.00" },
      { entradas: ["2.5", "6"], saidaEsperada: "Hipotenusa: 6.50" },
    ],
    dicas: [
      "O teorema de Pitágoras combina os quadrados dos dois catetos.",
      "math.hypot recebe os dois catetos e calcula a raiz da soma dos quadrados.",
      "Leia os catetos como float, calcule math.hypot(a, b) e formate com `:.2f`.",
    ],
    solucaoReferencia: `import math
cateto_a = float(input())
cateto_b = float(input())
hipotenusa = math.hypot(cateto_a, cateto_b)
print(f"Hipotenusa: {hipotenusa:.2f}")`,
    solucaoComentada: `import math
cateto_a = float(input())
cateto_b = float(input())
hipotenusa = math.hypot(cateto_a, cateto_b)  # hypot aplica o teorema de Pitágoras.
print(f"Hipotenusa: {hipotenusa:.2f}")`,
    conceitos: ["import", "math.hypot", "float", "teorema de Pitágoras"],
  },
  {
    id: "bib-medio-03",
    materiaId: "bibliotecas",
    dificuldade: "medio",
    titulo: "Orçamento de piso circular",
    enunciado:
      'Leia o raio em metros como float e depois o preço por metro quadrado como float, cada valor em uma chamada de input(). Importe math, calcule a área com math.pi e use essa área sem arredondar para calcular o orçamento. Imprima "Área: X.XX m²" e, na linha seguinte, "Orçamento: R$ X.XX", arredondando apenas ao exibir. Exemplo: entradas 1 e 25; saída: Área: 3.14 m² e depois Orçamento: R$ 78.54.',
    codigoInicial: "# Importe math; mantenha a área sem arredondar para calcular o orçamento.",
    testes: [
      {
        entradas: ["1", "25"],
        saidaEsperada: "Área: 3.14 m²\nOrçamento: R$ 78.54",
      },
      {
        entradas: ["2", "25"],
        saidaEsperada: "Área: 12.57 m²\nOrçamento: R$ 314.16",
      },
      {
        entradas: ["10", "25"],
        saidaEsperada: "Área: 314.16 m²\nOrçamento: R$ 7853.98",
      },
      {
        entradas: ["0.5", "100"],
        saidaEsperada: "Área: 0.79 m²\nOrçamento: R$ 78.54",
      },
    ],
    dicas: [
      "A área é π vezes o raio ao quadrado, e o custo é a área multiplicada pelo preço por metro quadrado.",
      "Guarde a área completa em uma variável e reutilize essa mesma variável no cálculo do orçamento.",
      "Formate a área e o orçamento com `:.2f` somente nas f-strings, sem arredondar a área antes da multiplicação.",
    ],
    solucaoReferencia: `import math
raio = float(input())
preco_por_metro = float(input())
area = math.pi * raio ** 2
orcamento = area * preco_por_metro
print(f"Área: {area:.2f} m²")
print(f"Orçamento: R$ {orcamento:.2f}")`,
    solucaoComentada: `import math
raio = float(input())
preco_por_metro = float(input())
area = math.pi * raio ** 2  # Mantém a precisão completa para o cálculo seguinte.
orcamento = area * preco_por_metro
print(f"Área: {area:.2f} m²")  # O arredondamento ocorre somente na exibição.
print(f"Orçamento: R$ {orcamento:.2f}")`,
    conceitos: ["import", "math.pi", "float", "precisão", "formatação"],
  },
  {
    id: "bib-medio-04",
    materiaId: "bibliotecas",
    dificuldade: "medio",
    titulo: "Fatorial e combinações",
    enunciado:
      'Leia n e k como inteiros, cada um em uma chamada de input(), nessa ordem, com 0 ≤ k ≤ n. Importe math e use math.factorial e math.comb. Imprima "Fatorial de N: X" e, na linha seguinte, "Combinações C(N,K): Y". Exemplo: entradas 5 e 2; saída: Fatorial de 5: 120 e depois Combinações C(5,2): 10.',
    codigoInicial: "# Importe math e calcule o fatorial e o número de combinações.",
    testes: [
      {
        entradas: ["5", "2"],
        saidaEsperada: "Fatorial de 5: 120\nCombinações C(5,2): 10",
      },
      {
        entradas: ["10", "3"],
        saidaEsperada: "Fatorial de 10: 3628800\nCombinações C(10,3): 120",
      },
      {
        entradas: ["6", "0"],
        saidaEsperada: "Fatorial de 6: 720\nCombinações C(6,0): 1",
      },
      {
        entradas: ["4", "4"],
        saidaEsperada: "Fatorial de 4: 24\nCombinações C(4,4): 1",
      },
    ],
    dicas: [
      "math.factorial calcula n!, enquanto math.comb calcula quantos grupos de k itens podem ser escolhidos entre n.",
      "Converta as duas entradas para inteiros e chame as duas funções com os argumentos apropriados.",
      "Calcule math.factorial(n) e math.comb(n, k), depois imprima cada valor no formato solicitado.",
    ],
    solucaoReferencia: `import math
n = int(input())
k = int(input())
print(f"Fatorial de {n}: {math.factorial(n)}")
print(f"Combinações C({n},{k}): {math.comb(n, k)}")`,
    solucaoComentada: `import math
n = int(input())
k = int(input())
fatorial = math.factorial(n)  # Calcula n!.
combinacoes = math.comb(n, k)  # Conta grupos de k elementos escolhidos entre n.
print(f"Fatorial de {n}: {fatorial}")
print(f"Combinações C({n},{k}): {combinacoes}")`,
    conceitos: ["import", "math.factorial", "math.comb", "int"],
  },
  {
    id: "bib-medio-05",
    materiaId: "bibliotecas",
    dificuldade: "medio",
    titulo: "Logaritmos",
    enunciado:
      'Leia n como float positivo em uma chamada de input(). Importe math e use math.log10 e math.log2. Imprima "log10: X.XX" e, na linha seguinte, "log2: Y.YY", ambos com duas casas decimais. Exemplo: entrada 100; saída: log10: 2.00 e depois log2: 6.64.',
    codigoInicial: "# Importe math e calcule os logaritmos de base 10 e base 2.",
    testes: [
      { entradas: ["100"], saidaEsperada: "log10: 2.00\nlog2: 6.64" },
      { entradas: ["8"], saidaEsperada: "log10: 0.90\nlog2: 3.00" },
      { entradas: ["1"], saidaEsperada: "log10: 0.00\nlog2: 0.00" },
      { entradas: ["1000"], saidaEsperada: "log10: 3.00\nlog2: 9.97" },
    ],
    dicas: [
      "O logaritmo responde a qual expoente produz o número a partir de uma base.",
      "Use math.log10 para a base 10 e math.log2 para a base 2.",
      "Leia n como float, calcule os dois valores e imprima cada um com `:.2f`.",
    ],
    solucaoReferencia: `import math
n = float(input())
print(f"log10: {math.log10(n):.2f}")
print(f"log2: {math.log2(n):.2f}")`,
    solucaoComentada: `import math
n = float(input())
logaritmo_decimal = math.log10(n)
logaritmo_binario = math.log2(n)
print(f"log10: {logaritmo_decimal:.2f}")
print(f"log2: {logaritmo_binario:.2f}")`,
    conceitos: ["import", "math.log10", "math.log2", "float"],
  },
  {
    id: "bib-dificil-01",
    materiaId: "bibliotecas",
    dificuldade: "dificil",
    titulo: "Semente reprodutível",
    enunciado:
      'Leia uma semente como int em uma chamada de input(). Importe random e faça random.seed(semente) antes de qualquer outra chamada aleatória. Depois, gere cinco inteiros chamando random.randint(1, 100) cinco vezes, nessa ordem. Imprima "Números: [...]" com a lista no formato padrão do Python. Exemplo: entrada 1; saída: Números: [18, 73, 98, 9, 33].',
    codigoInicial: "# Importe random, inicialize a semente e gere cinco números.",
    testes: [
      {
        entradas: ["1"],
        saidaEsperada: "Números: [18, 73, 98, 9, 33]",
      },
      {
        entradas: ["42"],
        saidaEsperada: "Números: [82, 15, 4, 95, 36]",
      },
      {
        entradas: ["123"],
        saidaEsperada: "Números: [7, 35, 12, 99, 53]",
      },
      {
        entradas: ["0"],
        saidaEsperada: "Números: [50, 98, 54, 6, 34]",
      },
      {
        entradas: ["2024"],
        saidaEsperada: "Números: [61, 24, 94, 75, 39]",
      },
      {
        entradas: ["11"],
        saidaEsperada: "Números: [58, 72, 100, 60, 58]",
      },
    ],
    dicas: [
      "Uma semente faz o gerador pseudoaleatório produzir a mesma sequência em execuções repetidas.",
      "Converta a primeira entrada para int e chame random.seed antes de sortear qualquer valor.",
      "Depois da semente, faça cinco chamadas a random.randint(1, 100), guarde os valores em uma lista e imprima essa lista.",
    ],
    solucaoReferencia: `import random
semente = int(input())
random.seed(semente)
numeros = [random.randint(1, 100) for _ in range(5)]
print(f"Números: {numeros}")`,
    solucaoComentada: `import random
semente = int(input())
random.seed(semente)  # Reinicia o gerador para tornar a sequência reproduzível.
numeros = []
for _ in range(5):
    numeros.append(random.randint(1, 100))  # Cada chamada gera o próximo valor.
print(f"Números: {numeros}")`,
    conceitos: ["import", "random.seed", "random.randint", "listas"],
  },
  {
    id: "bib-dificil-02",
    materiaId: "bibliotecas",
    dificuldade: "dificil",
    titulo: "Lançamento de dois dados",
    enunciado:
      'Leia uma semente como int em uma chamada de input(). Importe random e chame random.seed(semente) antes de qualquer outra chamada aleatória. Faça cinco rodadas; em cada uma, chame random.randint(1, 6) primeiro para o dado A e depois para o dado B. Imprima "Rodada i: A + B = S" em cada linha e, ao final, "Total: T". Exemplo: entrada 42; saída: Rodada 1: 6 + 1 = 7, seguida pelas outras quatro rodadas na ordem, e Total: 30.',
    codigoInicial: "# Importe random e simule cinco rodadas na ordem A, depois B.",
    testes: [
      {
        entradas: ["1"],
        saidaEsperada:
          "Rodada 1: 2 + 5 = 7\nRodada 2: 1 + 3 = 4\nRodada 3: 1 + 4 = 5\nRodada 4: 4 + 4 = 8\nRodada 5: 6 + 4 = 10\nTotal: 34",
      },
      {
        entradas: ["42"],
        saidaEsperada:
          "Rodada 1: 6 + 1 = 7\nRodada 2: 1 + 6 = 7\nRodada 3: 3 + 2 = 5\nRodada 4: 2 + 2 = 4\nRodada 5: 6 + 1 = 7\nTotal: 30",
      },
      {
        entradas: ["7"],
        saidaEsperada:
          "Rodada 1: 3 + 2 = 5\nRodada 2: 4 + 6 = 10\nRodada 3: 1 + 1 = 2\nRodada 4: 5 + 1 = 6\nRodada 5: 3 + 5 = 8\nTotal: 31",
      },
      {
        entradas: ["2024"],
        saidaEsperada:
          "Rodada 1: 4 + 2 = 6\nRodada 2: 6 + 5 = 11\nRodada 3: 3 + 2 = 5\nRodada 4: 6 + 4 = 10\nRodada 5: 6 + 3 = 9\nTotal: 41",
      },
    ],
    dicas: [
      "Com random, a ordem das chamadas altera a sequência de resultados.",
      "Em cada repetição, sorteie A antes de sortear B e acumule a soma da rodada.",
      "Inicialize a semente uma vez, repita cinco vezes, imprima cada rodada e depois mostre o total acumulado.",
    ],
    solucaoReferencia: `import random
semente = int(input())
random.seed(semente)
total = 0
for rodada in range(1, 6):
    dado_a = random.randint(1, 6)
    dado_b = random.randint(1, 6)
    soma = dado_a + dado_b
    total += soma
    print(f"Rodada {rodada}: {dado_a} + {dado_b} = {soma}")
print(f"Total: {total}")`,
    solucaoComentada: `import random
semente = int(input())
random.seed(semente)  # A mesma semente reproduz os mesmos lançamentos.
total = 0
for rodada in range(1, 6):
    dado_a = random.randint(1, 6)  # A chamada do dado A vem primeiro.
    dado_b = random.randint(1, 6)
    soma = dado_a + dado_b
    total += soma
    print(f"Rodada {rodada}: {dado_a} + {dado_b} = {soma}")
print(f"Total: {total}")`,
    conceitos: ["import", "random.seed", "random.randint", "ordem de execução"],
  },
  {
    id: "bib-dificil-03",
    materiaId: "bibliotecas",
    dificuldade: "dificil",
    titulo: "Sorteio de frutas",
    enunciado:
      'Use a lista fixa frutas = ["maçã", "banana", "uva", "pêra", "manga", "coco", "melancia", "mamão", "laranja", "abacaxi", "kiwi", "ameixa"]. Leia uma semente como int em uma chamada de input(). Importe random e chame random.seed(semente) antes de qualquer outra chamada aleatória. Faça uma única chamada random.choices(frutas, k=3), que pode repetir frutas, e imprima "Sorteadas: [...]" com a lista no formato padrão do Python. Exemplo: entrada 1; saída: Sorteadas: [\'banana\', \'kiwi\', \'abacaxi\'].',
    codigoInicial: "# Importe random, declare a lista de frutas e use a semente lida.",
    testes: [
      {
        entradas: ["1"],
        saidaEsperada: "Sorteadas: ['banana', 'kiwi', 'abacaxi']",
      },
      {
        entradas: ["42"],
        saidaEsperada: "Sorteadas: ['mamão', 'maçã', 'pêra']",
      },
      {
        entradas: ["123"],
        saidaEsperada: "Sorteadas: ['maçã', 'banana', 'manga']",
      },
      {
        entradas: ["0"],
        saidaEsperada: "Sorteadas: ['kiwi', 'abacaxi', 'coco']",
      },
    ],
    dicas: [
      "random.choices seleciona vários itens e permite que um item apareça mais de uma vez.",
      "Declare a lista na ordem indicada e inicialize o gerador com a semente antes do sorteio.",
      "Faça uma chamada a random.choices com k=3 e imprima o resultado como lista precedido por Sorteadas:.",
    ],
    solucaoReferencia: `import random
frutas = ["maçã", "banana", "uva", "pêra", "manga", "coco", "melancia", "mamão", "laranja", "abacaxi", "kiwi", "ameixa"]
semente = int(input())
random.seed(semente)
sorteadas = random.choices(frutas, k=3)
print(f"Sorteadas: {sorteadas}")`,
    solucaoComentada: `import random
frutas = ["maçã", "banana", "uva", "pêra", "manga", "coco", "melancia", "mamão", "laranja", "abacaxi", "kiwi", "ameixa"]
semente = int(input())
random.seed(semente)  # Inicializa a sequência antes de qualquer sorteio.
sorteadas = random.choices(frutas, k=3)  # choices permite repetições.
print(f"Sorteadas: {sorteadas}")`,
    conceitos: ["import", "random.seed", "random.choices", "listas"],
  },
  {
    id: "bib-dificil-04",
    materiaId: "bibliotecas",
    dificuldade: "dificil",
    titulo: "Dezenas da Mega-Sena",
    enunciado:
      'Leia uma semente como int em uma chamada de input(). Importe random e chame random.seed(semente) antes de qualquer outra chamada aleatória. Faça uma única chamada random.sample(range(1, 61), 6) para obter seis dezenas distintas, ordene-as em ordem crescente e imprima "Dezenas: [...]" com a lista no formato padrão do Python. Exemplo: entrada 1; saída: Dezenas: [5, 9, 37, 49, 52, 55].',
    codigoInicial: "# Importe random, sorteie seis dezenas distintas e ordene a lista.",
    testes: [
      {
        entradas: ["1"],
        saidaEsperada: "Dezenas: [5, 9, 37, 49, 52, 55]",
      },
      {
        entradas: ["42"],
        saidaEsperada: "Dezenas: [2, 8, 16, 18, 41, 48]",
      },
      {
        entradas: ["123"],
        saidaEsperada: "Dezenas: [4, 6, 18, 27, 50, 59]",
      },
      {
        entradas: ["2024"],
        saidaEsperada: "Dezenas: [12, 13, 20, 31, 38, 47]",
      },
      {
        entradas: ["0"],
        saidaEsperada: "Dezenas: [3, 25, 27, 49, 55, 57]",
      },
    ],
    dicas: [
      "random.sample seleciona uma quantidade de elementos sem repetição.",
      "Use range(1, 61) para representar as dezenas de 1 a 60 e passe 6 como quantidade.",
      "Inicialize a semente, faça uma chamada a sample, ordene o resultado e imprima a lista com o rótulo solicitado.",
    ],
    solucaoReferencia: `import random
semente = int(input())
random.seed(semente)
dezenas = random.sample(range(1, 61), 6)
dezenas.sort()
print(f"Dezenas: {dezenas}")`,
    solucaoComentada: `import random
semente = int(input())
random.seed(semente)
dezenas = random.sample(range(1, 61), 6)  # sample não repete elementos.
dezenas.sort()  # A ordem sorteada é substituída pela ordem crescente.
print(f"Dezenas: {dezenas}")`,
    conceitos: ["import", "random.seed", "random.sample", "range", "sort"],
  },
  {
    id: "bib-dificil-05",
    materiaId: "bibliotecas",
    dificuldade: "dificil",
    titulo: "Estimando π (Monte Carlo)",
    enunciado:
      'Leia uma semente como int e depois uma quantidade N como int, cada valor em uma chamada de input(). Importe random e chame random.seed(semente) antes de qualquer outra chamada aleatória. Para cada um dos N pontos, chame random.random() para x e, em seguida, random.random() para y. O ponto está dentro do círculo se x*x + y*y <= 1. Imprima "Pontos dentro: K" e, na linha seguinte, "Pi estimado: P.PPPP", calculado como 4 × K / N e formatado com quatro casas decimais. Exemplo: entradas 1 e 100; saída: Pontos dentro: 80 e depois Pi estimado: 3.2000.',
    codigoInicial: "# Importe random e estime pi com pares de coordenadas aleatórias.",
    testes: [
      {
        entradas: ["1", "100"],
        saidaEsperada: "Pontos dentro: 80\nPi estimado: 3.2000",
      },
      {
        entradas: ["42", "1000"],
        saidaEsperada: "Pontos dentro: 782\nPi estimado: 3.1280",
      },
      {
        entradas: ["7", "500"],
        saidaEsperada: "Pontos dentro: 396\nPi estimado: 3.1680",
      },
      {
        entradas: ["123", "10000"],
        saidaEsperada: "Pontos dentro: 7818\nPi estimado: 3.1272",
      },
    ],
    dicas: [
      "Monte Carlo estima a área do quarto de círculo pela proporção de pontos dentro dele.",
      "Inicialize a semente e, em cada repetição, gere x primeiro e y logo depois com random.random().",
      "Conte os pares que satisfazem x*x + y*y <= 1, calcule 4 * dentro / N e formate com `:.4f`.",
    ],
    solucaoReferencia: `import random
semente = int(input())
quantidade = int(input())
random.seed(semente)
dentro = 0
for _ in range(quantidade):
    x = random.random()
    y = random.random()
    if x * x + y * y <= 1:
        dentro += 1
pi_estimado = 4 * dentro / quantidade
print(f"Pontos dentro: {dentro}")
print(f"Pi estimado: {pi_estimado:.4f}")`,
    solucaoComentada: `import random
semente = int(input())
quantidade = int(input())
random.seed(semente)  # Faz a simulação ser reproduzível.
dentro = 0
for _ in range(quantidade):
    x = random.random()  # A ordem das chamadas deve ser x e depois y.
    y = random.random()
    if x * x + y * y <= 1:  # Compara a distância ao centro com o raio unitário.
        dentro += 1
pi_estimado = 4 * dentro / quantidade
print(f"Pontos dentro: {dentro}")
print(f"Pi estimado: {pi_estimado:.4f}")`,
    conceitos: ["import", "random.seed", "random.random", "laço for", "Monte Carlo"],
  },
];
