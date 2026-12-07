import type { Exercicio } from "../../types/domain";

export const loopsExercises: Exercicio[] = [
  {
    id: "lac-facil-01",
    materiaId: "lacos",
    dificuldade: "facil",
    titulo: "Contagem até N",
    enunciado:
      "Leia um inteiro N (N >= 1) e imprima os números de 1 até N, um por linha. Exemplo: entrada 3; saída: 1, 2 e 3 em linhas separadas.",
    codigoInicial: "# Leia N.\n# Escreva seu código abaixo.",
    testes: [
      { entradas: ["3"], saidaEsperada: "1\n2\n3" },
      { entradas: ["1"], saidaEsperada: "1" },
      { entradas: ["5"], saidaEsperada: "1\n2\n3\n4\n5" },
    ],
    dicas: [
      "Uma contagem crescente pode ser feita com range().",
      "Use um for com range começando em 1 e incluindo N.",
      "Percorra os valores de 1 até N e imprima cada valor em uma linha.",
    ],
    solucaoReferencia: `n = int(input())
for numero in range(1, n + 1):
    print(numero)`,
    solucaoComentada: `n = int(input())  # Lê o limite da contagem.
for numero in range(1, n + 1):  # O fim do range não é incluído.
    print(numero)  # Cada print escreve um número em uma linha.`,
    conceitos: ["input", "int", "for", "range"],
  },
  {
    id: "lac-facil-02",
    materiaId: "lacos",
    dificuldade: "facil",
    titulo: "Soma de 1 até N",
    enunciado:
      "Leia um inteiro N (N >= 1) e imprima a soma dos números de 1 até N, inclusive. Exemplo: entrada 4; saída: 10.",
    codigoInicial: "# Leia N.\n# Some os valores do intervalo.",
    testes: [
      { entradas: ["10"], saidaEsperada: "55" },
      { entradas: ["100"], saidaEsperada: "5050" },
      { entradas: ["1"], saidaEsperada: "1" },
    ],
    dicas: [
      "Acumule cada valor em uma variável de soma.",
      "Use um for com range para visitar de 1 até N.",
      "Comece a soma em zero, adicione cada número e imprima o total.",
    ],
    solucaoReferencia: `n = int(input())
soma = 0
for numero in range(1, n + 1):
    soma += numero
print(soma)`,
    solucaoComentada: `n = int(input())  # Lê o limite superior.
soma = 0  # Guarda o acumulado.
for numero in range(1, n + 1):
    soma += numero  # Adiciona o valor atual.
print(soma)`,
    conceitos: ["acumulador", "for", "range", "soma"],
  },
  {
    id: "lac-facil-03",
    materiaId: "lacos",
    dificuldade: "facil",
    titulo: "Pares até N",
    enunciado:
      "Leia um inteiro N (N >= 2) e imprima os números pares de 1 até N, inclusive, um por linha. Exemplo: entrada 7; saída: 2, 4 e 6 em linhas separadas.",
    codigoInicial: "# Leia N.\n# Percorra o intervalo e selecione os pares.",
    testes: [
      { entradas: ["10"], saidaEsperada: "2\n4\n6\n8\n10" },
      { entradas: ["7"], saidaEsperada: "2\n4\n6" },
      { entradas: ["2"], saidaEsperada: "2" },
    ],
    dicas: [
      "Um número é par quando o resto da divisão por 2 é zero.",
      "Percorra os números com for e teste cada um com if.",
      "Para cada valor de 1 até N, imprima-o somente quando valor % 2 for zero.",
    ],
    solucaoReferencia: `n = int(input())
for numero in range(1, n + 1):
    if numero % 2 == 0:
        print(numero)`,
    solucaoComentada: `n = int(input())  # Lê o limite.
for numero in range(1, n + 1):
    if numero % 2 == 0:  # Mantém somente os valores pares.
        print(numero)`,
    conceitos: ["for", "range", "if", "operador módulo"],
  },
  {
    id: "lac-facil-04",
    materiaId: "lacos",
    dificuldade: "facil",
    titulo: "Tabuada",
    enunciado:
      'Leia um inteiro N e imprima a tabuada de N de 1 a 10, uma por linha, no formato "N x i = produto". Exemplo: entrada 3; primeira linha "3 x 1 = 3" e última linha "3 x 10 = 30".',
    codigoInicial: "# Leia N.\n# Gere as dez linhas da tabuada.",
    testes: [
      {
        entradas: ["3"],
        saidaEsperada:
          "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30",
      },
      {
        entradas: ["7"],
        saidaEsperada:
          "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70",
      },
      {
        entradas: ["10"],
        saidaEsperada:
          "10 x 1 = 10\n10 x 2 = 20\n10 x 3 = 30\n10 x 4 = 40\n10 x 5 = 50\n10 x 6 = 60\n10 x 7 = 70\n10 x 8 = 80\n10 x 9 = 90\n10 x 10 = 100",
      },
    ],
    dicas: [
      "A tabuada repete uma multiplicação com um fator que vai de 1 a 10.",
      "Use um for com range(1, 11).",
      "Em cada repetição, calcule N vezes o contador e monte a linha no formato pedido.",
    ],
    solucaoReferencia: `n = int(input())
for multiplicador in range(1, 11):
    produto = n * multiplicador
    print(f"{n} x {multiplicador} = {produto}")`,
    solucaoComentada: `n = int(input())  # Lê o número da tabuada.
for multiplicador in range(1, 11):  # Gera os fatores de 1 a 10.
    produto = n * multiplicador
    print(f"{n} x {multiplicador} = {produto}")  # Formata cada linha.`,
    conceitos: ["for", "range", "multiplicação", "f-string"],
  },
  {
    id: "lac-facil-05",
    materiaId: "lacos",
    dificuldade: "facil",
    titulo: "Contagem regressiva",
    enunciado:
      'Leia um inteiro N (N >= 1) e imprima de N até 1, um número por linha. Depois, imprima "Fogo!". Exemplo: entrada 3; saída: 3, 2, 1 e Fogo!, cada um em sua linha.',
    codigoInicial: "# Leia N.\n# Faça a contagem regressiva e encerre.",
    testes: [
      { entradas: ["3"], saidaEsperada: "3\n2\n1\nFogo!" },
      { entradas: ["1"], saidaEsperada: "1\nFogo!" },
      { entradas: ["5"], saidaEsperada: "5\n4\n3\n2\n1\nFogo!" },
    ],
    dicas: [
      "O range aceita um passo negativo para contar para trás.",
      "Use for com range começando em N e terminando antes de zero.",
      "Imprima cada contador e, após o laço, imprima Fogo! em outra linha.",
    ],
    solucaoReferencia: `n = int(input())
for numero in range(n, 0, -1):
    print(numero)
print("Fogo!")`,
    solucaoComentada: `n = int(input())  # Lê o início da contagem.
for numero in range(n, 0, -1):  # O passo -1 reduz o valor a cada volta.
    print(numero)
print("Fogo!")  # Esta linha roda depois do laço.`,
    conceitos: ["for", "range", "passo negativo"],
  },
  {
    id: "lac-medio-01",
    materiaId: "lacos",
    dificuldade: "medio",
    titulo: "Fatorial",
    enunciado:
      "Leia um inteiro N (N >= 0) e imprima N!, o produto dos inteiros positivos até N. Por definição, 0! = 1. Exemplo: entrada 5; saída: 120.",
    codigoInicial: "# Leia N.\n# Calcule o produto dos fatores.",
    testes: [
      { entradas: ["5"], saidaEsperada: "120" },
      { entradas: ["0"], saidaEsperada: "1" },
      { entradas: ["1"], saidaEsperada: "1" },
      { entradas: ["10"], saidaEsperada: "3628800" },
    ],
    dicas: [
      "O fatorial é um produto acumulado, não uma soma.",
      "Comece o acumulador em 1 e use um for pelos fatores de 1 a N.",
      "Multiplique o acumulador por cada fator e imprima-o; para N igual a zero, ele permanece 1.",
    ],
    solucaoReferencia: `n = int(input())
fatorial = 1
for fator in range(1, n + 1):
    fatorial *= fator
print(fatorial)`,
    solucaoComentada: `n = int(input())  # Lê o valor do fatorial.
fatorial = 1  # O produto começa em 1; isso também resolve 0!.
for fator in range(1, n + 1):
    fatorial *= fator
print(fatorial)`,
    conceitos: ["acumulador", "for", "range", "multiplicação"],
  },
  {
    id: "lac-medio-02",
    materiaId: "lacos",
    dificuldade: "medio",
    titulo: "Número primo",
    enunciado:
      'Leia um inteiro e imprima "Primo" se ele for primo ou "Não primo" caso contrário. Números menores que 2 não são primos. Exemplo: entrada 7; saída: Primo.',
    codigoInicial: "# Leia o inteiro.\n# Verifique se há divisores.",
    testes: [
      { entradas: ["7"], saidaEsperada: "Primo" },
      { entradas: ["1"], saidaEsperada: "Não primo" },
      { entradas: ["2"], saidaEsperada: "Primo" },
      { entradas: ["9"], saidaEsperada: "Não primo" },
      { entradas: ["0"], saidaEsperada: "Não primo" },
      { entradas: ["13"], saidaEsperada: "Primo" },
      { entradas: ["15"], saidaEsperada: "Não primo" },
    ],
    dicas: [
      "Um número primo tem exatamente dois divisores positivos.",
      "Trate valores menores que 2 antes de testar divisores em um for.",
      "Comece considerando o número primo; se algum valor de 2 até N-1 dividir N sem resto, marque-o como não primo.",
    ],
    solucaoReferencia: `numero = int(input())
primo = numero >= 2
for divisor in range(2, numero):
    if numero % divisor == 0:
        primo = False
if primo:
    print("Primo")
else:
    print("Não primo")`,
    solucaoComentada: `numero = int(input())  # Lê o candidato.
primo = numero >= 2  # 0, 1 e negativos não são primos.
for divisor in range(2, numero):
    if numero % divisor == 0:  # Um divisor exato prova que não é primo.
        primo = False
if primo:
    print("Primo")
else:
    print("Não primo")`,
    conceitos: ["for", "range", "if", "operador módulo", "primalidade"],
  },
  {
    id: "lac-medio-03",
    materiaId: "lacos",
    dificuldade: "medio",
    titulo: "Média com sentinela",
    enunciado:
      'Leia temperaturas como float até receber -273, que é o sentinela e não deve entrar no cálculo. Imprima "Média: X.XX" com duas casas decimais; se nenhuma temperatura válida for lida, imprima "Nenhuma temperatura". Exemplo: entradas 20, 30, -273; saída: Média: 25.00.',
    codigoInicial: "# Leia temperaturas até o sentinela.\n# Calcule e mostre a média.",
    testes: [
      { entradas: ["20", "30", "-273"], saidaEsperada: "Média: 25.00" },
      { entradas: ["10", "-273"], saidaEsperada: "Média: 10.00" },
      { entradas: ["-273"], saidaEsperada: "Nenhuma temperatura" },
      {
        entradas: ["15", "20", "25", "-273"],
        saidaEsperada: "Média: 20.00",
      },
      { entradas: ["0", "10", "-273"], saidaEsperada: "Média: 5.00" },
    ],
    dicas: [
      "Um valor sentinela encerra a leitura sem ser tratado como dado.",
      "Use while True e interrompa com break quando a temperatura for -273.",
      "Leia, verifique o sentinela antes de somar, conte somente valores válidos e trate o caso em que a contagem ficou zero.",
    ],
    solucaoReferencia: `soma = 0.0
quantidade = 0
while True:
    temperatura = float(input())
    if temperatura == -273:
        break
    soma += temperatura
    quantidade += 1
if quantidade == 0:
    print("Nenhuma temperatura")
else:
    media = soma / quantidade
    print(f"Média: {media:.2f}")`,
    solucaoComentada: `soma = 0.0  # Acumula somente temperaturas válidas.
quantidade = 0
while True:
    temperatura = float(input())
    if temperatura == -273:  # O sentinela é verificado antes da soma.
        break
    soma += temperatura
    quantidade += 1
if quantidade == 0:
    print("Nenhuma temperatura")
else:
    media = soma / quantidade
    print(f"Média: {media:.2f}")  # Mantém duas casas decimais.`,
    conceitos: ["while", "sentinela", "acumulador", "float", "média"],
  },
  {
    id: "lac-medio-04",
    materiaId: "lacos",
    dificuldade: "medio",
    titulo: "Validação de nota",
    enunciado:
      'Leia notas como float até receber uma nota entre 0 e 5, inclusive. Para cada valor fora do intervalo, imprima "Nota inválida" e continue. Para a primeira nota válida, imprima "Nota registrada: X.X" com uma casa decimal e encerre. Exemplo: entradas 7, 4.5; saídas: Nota inválida e Nota registrada: 4.5.',
    codigoInicial: "# Leia e valide as notas.\n# Encerre ao receber uma nota válida.",
    testes: [
      { entradas: ["3"], saidaEsperada: "Nota registrada: 3.0" },
      {
        entradas: ["7", "-1", "4.5"],
        saidaEsperada:
          "Nota inválida\nNota inválida\nNota registrada: 4.5",
      },
      { entradas: ["5"], saidaEsperada: "Nota registrada: 5.0" },
      {
        entradas: ["6", "0"],
        saidaEsperada: "Nota inválida\nNota registrada: 0.0",
      },
    ],
    dicas: [
      "A validação combina os limites inferior e superior do intervalo.",
      "Use while True, com if para a nota válida e else para a mensagem de erro.",
      "Leia uma nota por volta; quando 0 <= nota <= 5, formate com uma casa decimal e use break.",
    ],
    solucaoReferencia: `while True:
    nota = float(input())
    if 0 <= nota <= 5:
        print(f"Nota registrada: {nota:.1f}")
        break
    print("Nota inválida")`,
    solucaoComentada: `while True:
    nota = float(input())  # Cada volta lê uma nova nota.
    if 0 <= nota <= 5:  # Os limites são inclusivos.
        print(f"Nota registrada: {nota:.1f}")
        break  # Encerra após a primeira nota válida.
    print("Nota inválida")`,
    conceitos: ["while", "validação", "if/else", "break", "float"],
  },
  {
    id: "lac-medio-05",
    materiaId: "lacos",
    dificuldade: "medio",
    titulo: "Contar múltiplos de 3",
    enunciado:
      "Leia um inteiro N (N >= 1) e imprima quantos múltiplos de 3 existem entre 1 e N, inclusive. Exemplo: entrada 10; saída: 3.",
    codigoInicial: "# Leia N.\n# Conte os múltiplos de 3 até N.",
    testes: [
      { entradas: ["50"], saidaEsperada: "16" },
      { entradas: ["10"], saidaEsperada: "3" },
      { entradas: ["2"], saidaEsperada: "0" },
      { entradas: ["9"], saidaEsperada: "3" },
      { entradas: ["100"], saidaEsperada: "33" },
    ],
    dicas: [
      "Um múltiplo de 3 tem resto zero na divisão por 3.",
      "Percorra de 1 até N com um for e use um contador.",
      "Inicie o contador em zero, incremente quando numero % 3 for zero e imprima-o ao final.",
    ],
    solucaoReferencia: `n = int(input())
quantidade = 0
for numero in range(1, n + 1):
    if numero % 3 == 0:
        quantidade += 1
print(quantidade)`,
    solucaoComentada: `n = int(input())  # Lê o limite.
quantidade = 0
for numero in range(1, n + 1):
    if numero % 3 == 0:  # Seleciona os múltiplos de 3.
        quantidade += 1
print(quantidade)`,
    conceitos: ["for", "range", "contador", "operador módulo"],
  },
  {
    id: "lac-dificil-01",
    materiaId: "lacos",
    dificuldade: "dificil",
    titulo: "Distribuição de idades",
    enunciado:
      'Leia idades inteiras até receber um número negativo, que encerra a leitura e não entra na contagem. Idades acima de 100 devem imprimir "Idade inválida" imediatamente. Ao final, imprima "Distribuição de idades:" e, em linhas separadas, "[0-25]: a", "[26-50]: b", "[51-75]: c" e "[76-100]: d". Exemplo: entrada 10, -1; saída: Distribuição de idades: e as quatro faixas, cada uma com contagem 0, exceto [0-25] com 1.',
    codigoInicial: "# Leia idades até um valor negativo.\n# Conte cada faixa etária.",
    testes: [
      {
        entradas: ["10", "30", "60", "80", "-1"],
        saidaEsperada:
          "Distribuição de idades:\n[0-25]: 1\n[26-50]: 1\n[51-75]: 1\n[76-100]: 1",
      },
      {
        entradas: ["5", "25", "26", "50", "51", "75", "76", "100", "-1"],
        saidaEsperada:
          "Distribuição de idades:\n[0-25]: 2\n[26-50]: 2\n[51-75]: 2\n[76-100]: 2",
      },
      {
        entradas: ["150", "20", "-5"],
        saidaEsperada:
          "Idade inválida\nDistribuição de idades:\n[0-25]: 1\n[26-50]: 0\n[51-75]: 0\n[76-100]: 0",
      },
      {
        entradas: ["-1"],
        saidaEsperada:
          "Distribuição de idades:\n[0-25]: 0\n[26-50]: 0\n[51-75]: 0\n[76-100]: 0",
      },
    ],
    dicas: [
      "Use quatro contadores, um para cada faixa, e um valor sentinela.",
      "Leia em um while e escolha a faixa com uma cadeia de if/elif.",
      "Encerre ao ler idade negativa; rejeite acima de 100; classifique as demais incluindo os limites 25, 50, 75 e 100.",
    ],
    solucaoReferencia: `faixa_0_25 = 0
faixa_26_50 = 0
faixa_51_75 = 0
faixa_76_100 = 0
while True:
    idade = int(input())
    if idade < 0:
        break
    if idade > 100:
        print("Idade inválida")
    elif idade <= 25:
        faixa_0_25 += 1
    elif idade <= 50:
        faixa_26_50 += 1
    elif idade <= 75:
        faixa_51_75 += 1
    else:
        faixa_76_100 += 1
print("Distribuição de idades:")
print(f"[0-25]: {faixa_0_25}")
print(f"[26-50]: {faixa_26_50}")
print(f"[51-75]: {faixa_51_75}")
print(f"[76-100]: {faixa_76_100}")`,
    solucaoComentada: `faixa_0_25 = 0
faixa_26_50 = 0
faixa_51_75 = 0
faixa_76_100 = 0
while True:
    idade = int(input())  # Continua lendo até o sentinela.
    if idade < 0:
        break  # O valor negativo não é contado.
    if idade > 100:
        print("Idade inválida")
    elif idade <= 25:
        faixa_0_25 += 1
    elif idade <= 50:
        faixa_26_50 += 1
    elif idade <= 75:
        faixa_51_75 += 1
    else:
        faixa_76_100 += 1
print("Distribuição de idades:")
print(f"[0-25]: {faixa_0_25}")
print(f"[26-50]: {faixa_26_50}")
print(f"[51-75]: {faixa_51_75}")
print(f"[76-100]: {faixa_76_100}")`,
    conceitos: ["while", "sentinela", "contadores", "if/elif/else"],
  },
  {
    id: "lac-dificil-02",
    materiaId: "lacos",
    dificuldade: "dificil",
    titulo: "Apuração de votos",
    enunciado:
      'Leia primeiro a quantidade de votos V e depois V votos inteiros, um por chamada de input(). Votos de 1 a 4 contam para candidatos; 5 é nulo; 6 é branco. Para qualquer outro voto, imprima "Voto inválido" imediatamente e não o conte. Ao final, imprima as contagens de Candidato 1 a 4, Votos nulos e Votos em branco. Exemplo: entrada 2, 1, 5; saída: Candidato 1: 1, Candidato 2: 0, Candidato 3: 0, Candidato 4: 0, Votos nulos: 1, Votos em branco: 0, cada item em uma linha.',
    codigoInicial: "# Leia a quantidade de votos e apure cada um.\n# Mostre o resultado final.",
    testes: [
      {
        entradas: ["6", "1", "2", "2", "5", "6", "3"],
        saidaEsperada:
          "Candidato 1: 1\nCandidato 2: 2\nCandidato 3: 1\nCandidato 4: 0\nVotos nulos: 1\nVotos em branco: 1",
      },
      {
        entradas: ["3", "9", "1", "1"],
        saidaEsperada:
          "Voto inválido\nCandidato 1: 2\nCandidato 2: 0\nCandidato 3: 0\nCandidato 4: 0\nVotos nulos: 0\nVotos em branco: 0",
      },
      {
        entradas: ["2", "4", "4"],
        saidaEsperada:
          "Candidato 1: 0\nCandidato 2: 0\nCandidato 3: 0\nCandidato 4: 2\nVotos nulos: 0\nVotos em branco: 0",
      },
    ],
    dicas: [
      "Use contadores separados para os quatro candidatos, votos nulos e votos em branco.",
      "Leia V antes do laço e use for para processar exatamente V votos.",
      "Em cada voto, atualize somente o contador correspondente ou imprima a mensagem inválida; depois mostre todas as contagens.",
    ],
    solucaoReferencia: `quantidade_votos = int(input())
candidato_1 = 0
candidato_2 = 0
candidato_3 = 0
candidato_4 = 0
nulos = 0
brancos = 0
for _ in range(quantidade_votos):
    voto = int(input())
    if voto == 1:
        candidato_1 += 1
    elif voto == 2:
        candidato_2 += 1
    elif voto == 3:
        candidato_3 += 1
    elif voto == 4:
        candidato_4 += 1
    elif voto == 5:
        nulos += 1
    elif voto == 6:
        brancos += 1
    else:
        print("Voto inválido")
print(f"Candidato 1: {candidato_1}")
print(f"Candidato 2: {candidato_2}")
print(f"Candidato 3: {candidato_3}")
print(f"Candidato 4: {candidato_4}")
print(f"Votos nulos: {nulos}")
print(f"Votos em branco: {brancos}")`,
    solucaoComentada: `quantidade_votos = int(input())  # Define quantas entradas serão lidas.
candidato_1 = 0
candidato_2 = 0
candidato_3 = 0
candidato_4 = 0
nulos = 0
brancos = 0
for _ in range(quantidade_votos):
    voto = int(input())
    if voto == 1:
        candidato_1 += 1
    elif voto == 2:
        candidato_2 += 1
    elif voto == 3:
        candidato_3 += 1
    elif voto == 4:
        candidato_4 += 1
    elif voto == 5:
        nulos += 1
    elif voto == 6:
        brancos += 1
    else:
        print("Voto inválido")  # O voto inválido não altera contadores.
print(f"Candidato 1: {candidato_1}")
print(f"Candidato 2: {candidato_2}")
print(f"Candidato 3: {candidato_3}")
print(f"Candidato 4: {candidato_4}")
print(f"Votos nulos: {nulos}")
print(f"Votos em branco: {brancos}")`,
    conceitos: ["for", "contadores", "if/elif/else", "validação"],
  },
  {
    id: "lac-dificil-03",
    materiaId: "lacos",
    dificuldade: "dificil",
    titulo: "Fibonacci",
    enunciado:
      "Leia um inteiro N (N >= 1) e imprima os N primeiros termos de Fibonacci (0, 1, 1, 2, 3...), em uma única linha separados por espaços. Exemplo: entrada 7; saída: 0 1 1 2 3 5 8.",
    codigoInicial: "# Leia N.\n# Gere os primeiros termos da sequência.",
    testes: [
      { entradas: ["1"], saidaEsperada: "0" },
      { entradas: ["2"], saidaEsperada: "0 1" },
      { entradas: ["7"], saidaEsperada: "0 1 1 2 3 5 8" },
      { entradas: ["10"], saidaEsperada: "0 1 1 2 3 5 8 13 21 34" },
    ],
    dicas: [
      "Cada termo após os dois primeiros é a soma dos dois anteriores.",
      "Mantenha duas variáveis e repita a atualização com um for.",
      "Em cada volta, guarde o termo atual, atualize o par somando os dois valores e imprima os termos na mesma linha separados por espaço.",
    ],
    solucaoReferencia: `n = int(input())
anterior = 0
atual = 1
termos = []
for _ in range(n):
    termos.append(anterior)
    proximo = anterior + atual
    anterior = atual
    atual = proximo
print(*termos)`,
    solucaoComentada: `n = int(input())  # Lê quantos termos serão exibidos.
anterior = 0
atual = 1
termos = []
for _ in range(n):
    termos.append(anterior)  # Guarda o termo antes de avançar.
    proximo = anterior + atual
    anterior = atual
    atual = proximo
print(*termos)  # O desempacotamento separa os valores por espaços.`,
    conceitos: ["for", "sequência", "variáveis", "listas"],
  },
  {
    id: "lac-dificil-04",
    materiaId: "lacos",
    dificuldade: "dificil",
    titulo: "Colônias de bactérias",
    enunciado:
      'Leia quatro valores float, nesta ordem: população inicial de A, população inicial de B, taxa diária de crescimento de A em porcentagem e taxa diária de B em porcentagem. A cada dia, multiplique cada população por (1 + taxa/100). Imprima "Dias: N", com os dias até A ficar estritamente maior que B; se A já começar maior, N é 0. Exemplo: entradas 20, 10, 3, 1; saída: Dias: 0.',
    codigoInicial: "# Leia as populações e as taxas.\n# Simule o crescimento diário até A ultrapassar B.",
    testes: [
      {
        entradas: ["4", "10", "3", "1.5"],
        saidaEsperada: "Dias: 63",
      },
      {
        entradas: ["10", "10", "2", "1"],
        saidaEsperada: "Dias: 1",
      },
      {
        entradas: ["1", "2", "100", "0"],
        saidaEsperada: "Dias: 2",
      },
      {
        entradas: ["20", "10", "3", "1"],
        saidaEsperada: "Dias: 0",
      },
    ],
    dicas: [
      "A cada dia, atualize as duas populações aplicando suas taxas.",
      "Use while enquanto A ainda não for estritamente maior que B.",
      "Comece os dias em zero; dentro do laço atualize ambas as populações e incremente os dias uma vez por ciclo.",
    ],
    solucaoReferencia: `populacao_a = float(input())
populacao_b = float(input())
taxa_a = float(input()) / 100
taxa_b = float(input()) / 100
dias = 0
while populacao_a <= populacao_b:
    populacao_a *= 1 + taxa_a
    populacao_b *= 1 + taxa_b
    dias += 1
print(f"Dias: {dias}")`,
    solucaoComentada: `populacao_a = float(input())  # Valores iniciais das populações.
populacao_b = float(input())
taxa_a = float(input()) / 100  # Converte porcentagens para taxas decimais.
taxa_b = float(input()) / 100
dias = 0
while populacao_a <= populacao_b:  # A precisa ultrapassar, não apenas empatar.
    populacao_a *= 1 + taxa_a
    populacao_b *= 1 + taxa_b
    dias += 1
print(f"Dias: {dias}")`,
    conceitos: ["while", "float", "porcentagem", "simulação"],
  },
  {
    id: "lac-dificil-05",
    materiaId: "lacos",
    dificuldade: "dificil",
    titulo: "Jogo de adivinhação",
    enunciado:
      'Leia primeiro o número secreto e depois palpites inteiros até acertar. Se o palpite for menor, imprima "Maior"; se for maior, imprima "Menor". Ao acertar, imprima "Acertou! Tentativas: N", contando todos os palpites, inclusive o correto. Exemplo: entradas 7, 3, 9, 7; saídas: Maior, Menor e Acertou! Tentativas: 3, cada uma em uma linha.',
    codigoInicial: "# Leia o número secreto e os palpites.\n# Conte tentativas até acertar.",
    testes: [
      {
        entradas: ["7", "3", "9", "7"],
        saidaEsperada: "Maior\nMenor\nAcertou! Tentativas: 3",
      },
      {
        entradas: ["5", "5"],
        saidaEsperada: "Acertou! Tentativas: 1",
      },
      {
        entradas: ["10", "1", "2", "3", "10"],
        saidaEsperada:
          "Maior\nMaior\nMaior\nAcertou! Tentativas: 4",
      },
    ],
    dicas: [
      "O jogo deve repetir a leitura de um palpite até que ele seja igual ao segredo.",
      "Use while True com condições para palpite menor, maior ou igual.",
      "Incremente as tentativas em cada palpite; dê a dica correspondente nos dois casos diferentes e encerre com break quando acertar.",
    ],
    solucaoReferencia: `secreto = int(input())
tentativas = 0
while True:
    palpite = int(input())
    tentativas += 1
    if palpite < secreto:
        print("Maior")
    elif palpite > secreto:
        print("Menor")
    else:
        print(f"Acertou! Tentativas: {tentativas}")
        break`,
    solucaoComentada: `secreto = int(input())  # Lê o valor que deve ser adivinhado.
tentativas = 0
while True:
    palpite = int(input())
    tentativas += 1  # Conta também o palpite correto.
    if palpite < secreto:
        print("Maior")
    elif palpite > secreto:
        print("Menor")
    else:
        print(f"Acertou! Tentativas: {tentativas}")
        break  # O jogo termina somente após acertar.`,
    conceitos: ["while", "input", "contador", "if/elif/else", "break"],
  },
];
