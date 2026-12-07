import type { Exercicio } from "../../types/domain";

export const fundamentalsExercises: Exercicio[] = [
  {
    id: "fnd-facil-01",
    materiaId: "fundamentos",
    dificuldade: "facil",
    titulo: "Apresentação",
    enunciado:
      'Leia um nome como texto e depois uma idade inteira, cada valor em uma chamada de input(). Imprima com f-string "Meu nome é NOME e tenho N anos.". Exemplo: entradas Ana e 30; saída: Meu nome é Ana e tenho 30 anos.',
    codigoInicial: "# Leia o nome e a idade e monte a apresentação com f-string.",
    testes: [
      {
        entradas: ["Ana", "30"],
        saidaEsperada: "Meu nome é Ana e tenho 30 anos.",
      },
      {
        entradas: ["Gabriel", "25"],
        saidaEsperada: "Meu nome é Gabriel e tenho 25 anos.",
      },
      {
        entradas: ["Zé", "0"],
        saidaEsperada: "Meu nome é Zé e tenho 0 anos.",
      },
    ],
    dicas: [
      "input() devolve texto; para fazer operações ou apresentar idades inteiras, converta a entrada.",
      "Leia o nome com input() e converta a idade com int().",
      "Insira as duas variáveis em uma f-string com o texto exato solicitado.",
    ],
    solucaoReferencia: `nome = input()
idade = int(input())
print(f"Meu nome é {nome} e tenho {idade} anos.")`,
    solucaoComentada: `nome = input()  # Nomes são mantidos como texto.
idade = int(input())  # Converte a segunda entrada para inteiro.
print(f"Meu nome é {nome} e tenho {idade} anos.")`,
    conceitos: ["input", "int", "variáveis", "f-strings"],
  },
  {
    id: "fnd-facil-02",
    materiaId: "fundamentos",
    dificuldade: "facil",
    titulo: "Quatro operações",
    enunciado:
      'Leia dois inteiros a e b, cada um em uma chamada de input(); b é diferente de 0. Imprima 4 linhas: "Soma: X", "Subtração: X" com a - b, "Multiplicação: X" e "Divisão: X.XX" com a / b formatado com duas casas. Exemplo: entradas 10 e 4; saída: Soma: 14, Subtração: 6, Multiplicação: 40 e Divisão: 2.50.',
    codigoInicial: "# Leia a e b e mostre os resultados das quatro operações.",
    testes: [
      {
        entradas: ["10", "4"],
        saidaEsperada:
          "Soma: 14\nSubtração: 6\nMultiplicação: 40\nDivisão: 2.50",
      },
      {
        entradas: ["7", "2"],
        saidaEsperada:
          "Soma: 9\nSubtração: 5\nMultiplicação: 14\nDivisão: 3.50",
      },
      {
        entradas: ["9", "3"],
        saidaEsperada:
          "Soma: 12\nSubtração: 6\nMultiplicação: 27\nDivisão: 3.00",
      },
      {
        entradas: ["1", "3"],
        saidaEsperada:
          "Soma: 4\nSubtração: -2\nMultiplicação: 3\nDivisão: 0.33",
      },
    ],
    dicas: [
      "Converta as duas entradas para inteiros antes de calcular.",
      "Calcule soma, diferença, produto e divisão em expressões separadas.",
      "Use a / b e formate somente a divisão com `:.2f`; imprima cada resultado com seu rótulo.",
    ],
    solucaoReferencia: `a = int(input())
b = int(input())
print(f"Soma: {a + b}")
print(f"Subtração: {a - b}")
print(f"Multiplicação: {a * b}")
print(f"Divisão: {a / b:.2f}")`,
    solucaoComentada: `a = int(input())
b = int(input())
print(f"Soma: {a + b}")
print(f"Subtração: {a - b}")  # A ordem da subtração é a menos b.
print(f"Multiplicação: {a * b}")
print(f"Divisão: {a / b:.2f}")  # A formatação mantém duas casas decimais.`,
    conceitos: ["int", "variáveis", "operações aritméticas", "f-strings"],
  },
  {
    id: "fnd-facil-03",
    materiaId: "fundamentos",
    dificuldade: "facil",
    titulo: "Área do retângulo",
    enunciado:
      'Leia base e altura como floats, cada valor em uma chamada de input(). Calcule base × altura e imprima "Área: X.XX" com duas casas decimais. Exemplo: entradas 3 e 4; saída: Área: 12.00.',
    codigoInicial: "# Leia a base e a altura como float e calcule a área.",
    testes: [
      { entradas: ["3", "4"], saidaEsperada: "Área: 12.00" },
      { entradas: ["2.5", "2"], saidaEsperada: "Área: 5.00" },
      { entradas: ["10", "0.5"], saidaEsperada: "Área: 5.00" },
      { entradas: ["1.5", "1.5"], saidaEsperada: "Área: 2.25" },
    ],
    dicas: [
      "A área de um retângulo é o produto da base pela altura.",
      "Converta cada entrada para float para aceitar valores decimais.",
      "Multiplique base por altura e imprima o resultado com `:.2f`.",
    ],
    solucaoReferencia: `base = float(input())
altura = float(input())
area = base * altura
print(f"Área: {area:.2f}")`,
    solucaoComentada: `base = float(input())  # A base pode ter parte decimal.
altura = float(input())
area = base * altura  # Área do retângulo = base multiplicada pela altura.
print(f"Área: {area:.2f}")`,
    conceitos: ["float", "variáveis", "multiplicação", "formatação"],
  },
  {
    id: "fnd-facil-04",
    materiaId: "fundamentos",
    dificuldade: "facil",
    titulo: "Troca de variáveis",
    enunciado:
      'Leia dois textos a e b, cada um em uma chamada de input(). Troque os valores entre as variáveis e imprima "a = X" e, na linha seguinte, "b = Y" usando os valores já trocados. Exemplo: entradas 1 e 2; saída: a = 2 e depois b = 1.',
    codigoInicial: "# Leia os dois textos, troque os valores e imprima as variáveis.",
    testes: [
      {
        entradas: ["1", "2"],
        saidaEsperada: "a = 2\nb = 1",
      },
      {
        entradas: ["x", "y"],
        saidaEsperada: "a = y\nb = x",
      },
      {
        entradas: ["10", "10"],
        saidaEsperada: "a = 10\nb = 10",
      },
      {
        entradas: ["sol", "lua"],
        saidaEsperada: "a = lua\nb = sol",
      },
    ],
    dicas: [
      "Atribuir diretamente uma variável à outra pode sobrescrever um dos valores.",
      "Guarde temporariamente o valor de a antes de atualizar a e b.",
      "Use uma variável temporária para fazer a troca e só então imprima as duas.",
    ],
    solucaoReferencia: `a = input()
b = input()
temporaria = a
a = b
b = temporaria
print(f"a = {a}")
print(f"b = {b}")`,
    solucaoComentada: `a = input()
b = input()
temporaria = a  # Preserva o primeiro valor antes de sobrescrevê-lo.
a = b
b = temporaria
print(f"a = {a}")
print(f"b = {b}")`,
    conceitos: ["variáveis", "input", "atribuição", "variável temporária"],
  },
  {
    id: "fnd-facil-05",
    materiaId: "fundamentos",
    dificuldade: "facil",
    titulo: "Repetição de texto",
    enunciado:
      'Leia uma palavra como texto e depois um inteiro n (n >= 1), cada valor em uma chamada de input(). Imprima a palavra repetida n vezes sem separador, usando o operador * para texto, e na linha seguinte "Tamanho: T", com o tamanho do texto repetido. Exemplo: entradas ha e 3; saída: hahaha e depois Tamanho: 6.',
    codigoInicial: "# Leia a palavra e n; repita o texto e calcule seu tamanho.",
    testes: [
      {
        entradas: ["ha", "3"],
        saidaEsperada: "hahaha\nTamanho: 6",
      },
      {
        entradas: ["=", "10"],
        saidaEsperada: "==========\nTamanho: 10",
      },
      {
        entradas: ["Python", "1"],
        saidaEsperada: "Python\nTamanho: 6",
      },
      {
        entradas: ["oi", "2"],
        saidaEsperada: "oioi\nTamanho: 4",
      },
    ],
    dicas: [
      "O operador * pode repetir uma string um número inteiro de vezes.",
      "Converta n para int e multiplique a palavra por esse valor.",
      "Guarde o texto repetido, imprima-o e use len() para calcular o tamanho.",
    ],
    solucaoReferencia: `palavra = input()
n = int(input())
texto = palavra * n
print(texto)
print(f"Tamanho: {len(texto)}")`,
    solucaoComentada: `palavra = input()
n = int(input())
texto = palavra * n  # Multiplicar string por inteiro repete o conteúdo.
print(texto)
print(f"Tamanho: {len(texto)}")`,
    conceitos: ["strings", "int", "operador de repetição", "len"],
  },
  {
    id: "fnd-medio-01",
    materiaId: "fundamentos",
    dificuldade: "medio",
    titulo: "Quociente e resto",
    enunciado:
      'Leia dois inteiros: dividendo e divisor, cada um em uma chamada de input(); o divisor é maior ou igual a 1. Imprima "Quociente: Q" usando divisão inteira `//` e, na linha seguinte, "Resto: R" usando `%`. Exemplo: entradas 17 e 5; saída: Quociente: 3 e depois Resto: 2.',
    codigoInicial: "# Leia o dividendo e o divisor e calcule quociente e resto.",
    testes: [
      {
        entradas: ["17", "5"],
        saidaEsperada: "Quociente: 3\nResto: 2",
      },
      {
        entradas: ["20", "4"],
        saidaEsperada: "Quociente: 5\nResto: 0",
      },
      {
        entradas: ["3", "7"],
        saidaEsperada: "Quociente: 0\nResto: 3",
      },
      {
        entradas: ["100", "9"],
        saidaEsperada: "Quociente: 11\nResto: 1",
      },
    ],
    dicas: [
      "A divisão inteira devolve quantas vezes o divisor cabe completamente.",
      "Use `//` para o quociente e `%` para o resto.",
      "Converta as entradas para int e imprima as duas expressões com os rótulos pedidos.",
    ],
    solucaoReferencia: `dividendo = int(input())
divisor = int(input())
print(f"Quociente: {dividendo // divisor}")
print(f"Resto: {dividendo % divisor}")`,
    solucaoComentada: `dividendo = int(input())
divisor = int(input())
quociente = dividendo // divisor  # // descarta a parte fracionária.
resto = dividendo % divisor  # % devolve o restante da divisão inteira.
print(f"Quociente: {quociente}")
print(f"Resto: {resto}")`,
    conceitos: ["int", "divisão inteira", "operador módulo", "aritmética"],
  },
  {
    id: "fnd-medio-02",
    materiaId: "fundamentos",
    dificuldade: "medio",
    titulo: "Potência",
    enunciado:
      'Leia uma base e um expoente, ambos inteiros maiores ou iguais a 0, cada um em uma chamada de input(). Calcule usando o operador `**` e imprima "B ** E = R". Exemplo: entradas 2 e 10; saída: 2 ** 10 = 1024.',
    codigoInicial: "# Leia a base e o expoente e use ** para calcular a potência.",
    testes: [
      { entradas: ["2", "10"], saidaEsperada: "2 ** 10 = 1024" },
      { entradas: ["3", "4"], saidaEsperada: "3 ** 4 = 81" },
      { entradas: ["5", "0"], saidaEsperada: "5 ** 0 = 1" },
      { entradas: ["10", "3"], saidaEsperada: "10 ** 3 = 1000" },
    ],
    dicas: [
      "O operador ** eleva o valor à esquerda à potência indicada à direita.",
      "Leia base e expoente como inteiros.",
      "Calcule base ** expoente e inclua ambos, o operador e o resultado no texto.",
    ],
    solucaoReferencia: `base = int(input())
expoente = int(input())
resultado = base ** expoente
print(f"{base} ** {expoente} = {resultado}")`,
    solucaoComentada: `base = int(input())
expoente = int(input())
resultado = base ** expoente  # O operador ** calcula a potência.
print(f"{base} ** {expoente} = {resultado}")`,
    conceitos: ["int", "operador de potência", "f-strings"],
  },
  {
    id: "fnd-medio-03",
    materiaId: "fundamentos",
    dificuldade: "medio",
    titulo: "Horas e minutos",
    enunciado:
      'Leia um total de minutos como inteiro maior ou igual a 0 em uma chamada de input(). Converta para horas completas e minutos restantes e imprima "H h M min". Exemplo: entrada 135; saída: 2 h 15 min.',
    codigoInicial: "# Leia o total de minutos e converta para horas e minutos restantes.",
    testes: [
      { entradas: ["135"], saidaEsperada: "2 h 15 min" },
      { entradas: ["60"], saidaEsperada: "1 h 0 min" },
      { entradas: ["59"], saidaEsperada: "0 h 59 min" },
      { entradas: ["600"], saidaEsperada: "10 h 0 min" },
      { entradas: ["1"], saidaEsperada: "0 h 1 min" },
    ],
    dicas: [
      "Uma hora tem 60 minutos.",
      "Use `// 60` para as horas completas e `% 60` para os minutos restantes.",
      "Calcule as duas partes a partir do total e imprima-as na frase solicitada.",
    ],
    solucaoReferencia: `total_minutos = int(input())
horas = total_minutos // 60
minutos = total_minutos % 60
print(f"{horas} h {minutos} min")`,
    solucaoComentada: `total_minutos = int(input())
horas = total_minutos // 60  # Conta somente as horas completas.
minutos = total_minutos % 60  # O resto são os minutos após as horas completas.
print(f"{horas} h {minutos} min")`,
    conceitos: ["int", "divisão inteira", "operador módulo", "conversão de unidades"],
  },
  {
    id: "fnd-medio-04",
    materiaId: "fundamentos",
    dificuldade: "medio",
    titulo: "Compra parcelada",
    enunciado:
      'Leia o preço unitário como float e a quantidade como inteiro, cada valor em uma chamada de input(). Calcule o total e imprima "Total: R$ T.TT"; na linha seguinte, imprima "3x de R$ P.PP", com o total dividido por 3. Ambos os valores têm duas casas decimais. Exemplo: entradas 90 e 2; saída: Total: R$ 180.00 e depois 3x de R$ 60.00.',
    codigoInicial: "# Leia o preço e a quantidade; calcule o total e cada parcela.",
    testes: [
      {
        entradas: ["90", "2"],
        saidaEsperada: "Total: R$ 180.00\n3x de R$ 60.00",
      },
      {
        entradas: ["100", "1"],
        saidaEsperada: "Total: R$ 100.00\n3x de R$ 33.33",
      },
      {
        entradas: ["49.9", "3"],
        saidaEsperada: "Total: R$ 149.70\n3x de R$ 49.90",
      },
      {
        entradas: ["12.5", "4"],
        saidaEsperada: "Total: R$ 50.00\n3x de R$ 16.67",
      },
    ],
    dicas: [
      "O total é o preço unitário multiplicado pela quantidade.",
      "Converta o preço para float e a quantidade para int.",
      "Divida o total por 3 com `/` e formate os dois valores com duas casas decimais.",
    ],
    solucaoReferencia: `preco = float(input())
quantidade = int(input())
total = preco * quantidade
parcela = total / 3
print(f"Total: R$ {total:.2f}")
print(f"3x de R$ {parcela:.2f}")`,
    solucaoComentada: `preco = float(input())
quantidade = int(input())
total = preco * quantidade
parcela = total / 3  # A divisão comum mantém o valor fracionário da parcela.
print(f"Total: R$ {total:.2f}")
print(f"3x de R$ {parcela:.2f}")`,
    conceitos: ["float", "int", "multiplicação", "divisão", "formatação"],
  },
  {
    id: "fnd-medio-05",
    materiaId: "fundamentos",
    dificuldade: "medio",
    titulo: "Dígitos",
    enunciado:
      'Leia um inteiro de 100 a 999 em uma chamada de input(). Imprima 3 linhas: "Centena: C", "Dezena: D" e "Unidade: U". Use `//` e `%` para separar os dígitos, sem converter o número para texto. Exemplo: entrada 345; saída: Centena: 3, Dezena: 4 e Unidade: 5.',
    codigoInicial: "# Separe centena, dezena e unidade com // e %.",
    testes: [
      {
        entradas: ["345"],
        saidaEsperada: "Centena: 3\nDezena: 4\nUnidade: 5",
      },
      {
        entradas: ["100"],
        saidaEsperada: "Centena: 1\nDezena: 0\nUnidade: 0",
      },
      {
        entradas: ["999"],
        saidaEsperada: "Centena: 9\nDezena: 9\nUnidade: 9",
      },
      {
        entradas: ["507"],
        saidaEsperada: "Centena: 5\nDezena: 0\nUnidade: 7",
      },
    ],
    dicas: [
      "A divisão inteira por 100 remove os dois últimos dígitos.",
      "Use restos para isolar a parte final e outra divisão inteira para a dezena.",
      "Calcule centena com n // 100, dezena com (n // 10) % 10 e unidade com n % 10.",
    ],
    solucaoReferencia: `numero = int(input())
centena = numero // 100
dezena = (numero // 10) % 10
unidade = numero % 10
print(f"Centena: {centena}")
print(f"Dezena: {dezena}")
print(f"Unidade: {unidade}")`,
    solucaoComentada: `numero = int(input())
centena = numero // 100  # Descarta dezena e unidade.
dezena = (numero // 10) % 10  # Remove a unidade e mantém somente a dezena.
unidade = numero % 10  # O último resto é o dígito das unidades.
print(f"Centena: {centena}")
print(f"Dezena: {dezena}")
print(f"Unidade: {unidade}")`,
    conceitos: ["int", "divisão inteira", "operador módulo", "dígitos"],
  },
  {
    id: "fnd-dificil-01",
    materiaId: "fundamentos",
    dificuldade: "dificil",
    titulo: "Salário líquido",
    enunciado:
      'Leia o salário bruto como float em uma chamada de input(). Os descontos somam 14% do bruto (8% de INSS mais 6% de vale-transporte). Imprima 3 linhas com duas casas: "Bruto: X.XX", "Descontos: X.XX" e "Líquido: X.XX". Exemplo: entrada 1000; saída: Bruto: 1000.00, Descontos: 140.00 e Líquido: 860.00.',
    codigoInicial: "# Leia o salário bruto e calcule descontos e salário líquido.",
    testes: [
      {
        entradas: ["1000"],
        saidaEsperada:
          "Bruto: 1000.00\nDescontos: 140.00\nLíquido: 860.00",
      },
      {
        entradas: ["2500"],
        saidaEsperada:
          "Bruto: 2500.00\nDescontos: 350.00\nLíquido: 2150.00",
      },
      {
        entradas: ["1234.5"],
        saidaEsperada:
          "Bruto: 1234.50\nDescontos: 172.83\nLíquido: 1061.67",
      },
      {
        entradas: ["3000"],
        saidaEsperada:
          "Bruto: 3000.00\nDescontos: 420.00\nLíquido: 2580.00",
      },
    ],
    dicas: [
      "Some as duas porcentagens para encontrar a taxa total de desconto.",
      "Calcule o desconto como 14% do salário e subtraia-o do bruto.",
      "Use `salario * 0.14` e formate bruto, desconto e líquido com duas casas.",
    ],
    solucaoReferencia: `bruto = float(input())
descontos = bruto * 0.14
liquido = bruto - descontos
print(f"Bruto: {bruto:.2f}")
print(f"Descontos: {descontos:.2f}")
print(f"Líquido: {liquido:.2f}")`,
    solucaoComentada: `bruto = float(input())
descontos = bruto * 0.14  # INSS e vale-transporte somam 14%.
liquido = bruto - descontos
print(f"Bruto: {bruto:.2f}")
print(f"Descontos: {descontos:.2f}")
print(f"Líquido: {liquido:.2f}")`,
    conceitos: ["float", "porcentagem", "operações", "formatação"],
  },
  {
    id: "fnd-dificil-02",
    materiaId: "fundamentos",
    dificuldade: "dificil",
    titulo: "Relógio em segundos",
    enunciado:
      'Leia um total de segundos como inteiro maior ou igual a 0 em uma chamada de input(). Converta para dias, horas, minutos e segundos e imprima no formato "DD:HH:MM:SS", com cada parte preenchida com zeros à esquerda e duas posições usando `:02d`. Um dia tem 86400 segundos. Exemplo: entrada 90061; saída: 01:01:01:01.',
    codigoInicial: "# Converta os segundos para dias, horas, minutos e segundos.",
    testes: [
      { entradas: ["90061"], saidaEsperada: "01:01:01:01" },
      { entradas: ["0"], saidaEsperada: "00:00:00:00" },
      { entradas: ["3661"], saidaEsperada: "00:01:01:01" },
      { entradas: ["86400"], saidaEsperada: "01:00:00:00" },
      { entradas: ["1000000"], saidaEsperada: "11:13:46:40" },
      { entradas: ["59"], saidaEsperada: "00:00:00:59" },
    ],
    dicas: [
      "Use divisão inteira e resto para extrair cada unidade de tempo.",
      "Separe os dias primeiro, depois calcule horas, minutos e segundos a partir do restante.",
      "Use `:02d` em cada parte da f-string para completar com zero à esquerda.",
    ],
    solucaoReferencia: `total = int(input())
dias = total // 86400
restante = total % 86400
horas = restante // 3600
restante = restante % 3600
minutos = restante // 60
segundos = restante % 60
print(f"{dias:02d}:{horas:02d}:{minutos:02d}:{segundos:02d}")`,
    solucaoComentada: `total = int(input())
dias = total // 86400  # Converte primeiro os dias completos.
restante = total % 86400
horas = restante // 3600
restante = restante % 3600
minutos = restante // 60
segundos = restante % 60
print(f"{dias:02d}:{horas:02d}:{minutos:02d}:{segundos:02d}")`,
    conceitos: ["int", "divisão inteira", "operador módulo", "f-string", "formatação"],
  },
  {
    id: "fnd-dificil-03",
    materiaId: "fundamentos",
    dificuldade: "dificil",
    titulo: "Troco em notas e moedas",
    enunciado:
      'Leia um valor inteiro em reais, maior ou igual a 0, em uma chamada de input(). Calcule o menor número de notas/moedas de R$ 100, 50, 20, 10, 5, 2 e 1. Imprima 7 linhas nessa ordem, no formato "R$ V: N". Exemplo: entrada 289; saída: R$ 100: 2, R$ 50: 1, R$ 20: 1, R$ 10: 1, R$ 5: 1, R$ 2: 2 e R$ 1: 0, uma linha por valor.',
    codigoInicial: "# Decomponha o valor nas maiores notas/moedas possíveis.",
    testes: [
      {
        entradas: ["289"],
        saidaEsperada:
          "R$ 100: 2\nR$ 50: 1\nR$ 20: 1\nR$ 10: 1\nR$ 5: 1\nR$ 2: 2\nR$ 1: 0",
      },
      {
        entradas: ["0"],
        saidaEsperada:
          "R$ 100: 0\nR$ 50: 0\nR$ 20: 0\nR$ 10: 0\nR$ 5: 0\nR$ 2: 0\nR$ 1: 0",
      },
      {
        entradas: ["1"],
        saidaEsperada:
          "R$ 100: 0\nR$ 50: 0\nR$ 20: 0\nR$ 10: 0\nR$ 5: 0\nR$ 2: 0\nR$ 1: 1",
      },
      {
        entradas: ["100"],
        saidaEsperada:
          "R$ 100: 1\nR$ 50: 0\nR$ 20: 0\nR$ 10: 0\nR$ 5: 0\nR$ 2: 0\nR$ 1: 0",
      },
      {
        entradas: ["97"],
        saidaEsperada:
          "R$ 100: 0\nR$ 50: 1\nR$ 20: 2\nR$ 10: 0\nR$ 5: 1\nR$ 2: 1\nR$ 1: 0",
      },
    ],
    dicas: [
      "Comece pela maior denominação e use divisão inteira para contar quantas cabem.",
      "Depois de contar uma denominação, calcule o valor restante com o operador de resto.",
      "Repita os cálculos para 100, 50, 20, 10, 5, 2 e 1 e imprima cada quantidade.",
    ],
    solucaoReferencia: `valor = int(input())
for denominacao in [100, 50, 20, 10, 5, 2, 1]:
    quantidade = valor // denominacao
    print(f"R$ {denominacao}: {quantidade}")
    valor = valor % denominacao`,
    solucaoComentada: `valor = int(input())
for denominacao in [100, 50, 20, 10, 5, 2, 1]:
    quantidade = valor // denominacao  # Usa a maior quantidade possível desta nota.
    print(f"R$ {denominacao}: {quantidade}")
    valor = valor % denominacao  # Atualiza para o restante antes da próxima nota.`,
    conceitos: ["int", "divisão inteira", "operador módulo", "laços", "acumulador"],
  },
  {
    id: "fnd-dificil-04",
    materiaId: "fundamentos",
    dificuldade: "dificil",
    titulo: "Juros compostos",
    enunciado:
      'Leia o capital como float, a taxa de juros mensal em porcentagem como float e o número de meses como inteiro, cada valor em uma chamada de input(). Calcule montante = capital × (1 + taxa/100) ** meses. Imprima "Montante: X.XX" e, na linha seguinte, "Juros: X.XX", que é montante menos capital. Exemplo: entradas 1000, 10, 3; saída: Montante: 1331.00 e depois Juros: 331.00.',
    codigoInicial: "# Leia capital, taxa e meses e calcule o montante composto.",
    testes: [
      {
        entradas: ["1000", "10", "3"],
        saidaEsperada: "Montante: 1331.00\nJuros: 331.00",
      },
      {
        entradas: ["200", "50", "2"],
        saidaEsperada: "Montante: 450.00\nJuros: 250.00",
      },
      {
        entradas: ["100", "2", "2"],
        saidaEsperada: "Montante: 104.04\nJuros: 4.04",
      },
      {
        entradas: ["500", "0", "5"],
        saidaEsperada: "Montante: 500.00\nJuros: 0.00",
      },
    ],
    dicas: [
      "Juros compostos aplicam a taxa sobre o valor acumulado em cada período.",
      "Transforme a porcentagem em fator com `1 + taxa / 100` e eleve-o ao número de meses.",
      "Multiplique o capital pelo fator elevado e subtraia o capital para encontrar os juros.",
    ],
    solucaoReferencia: `capital = float(input())
taxa = float(input())
meses = int(input())
montante = capital * (1 + taxa / 100) ** meses
juros = montante - capital
print(f"Montante: {montante:.2f}")
print(f"Juros: {juros:.2f}")`,
    solucaoComentada: `capital = float(input())
taxa = float(input())
meses = int(input())
montante = capital * (1 + taxa / 100) ** meses  # A potência representa a capitalização mensal.
juros = montante - capital
print(f"Montante: {montante:.2f}")
print(f"Juros: {juros:.2f}")`,
    conceitos: ["float", "int", "porcentagem", "potência", "juros compostos"],
  },
  {
    id: "fnd-dificil-05",
    materiaId: "fundamentos",
    dificuldade: "dificil",
    titulo: "Divisão de conta",
    enunciado:
      'Leia o total da conta como float, o número de pessoas como inteiro maior ou igual a 1 e a gorjeta em porcentagem como float, cada valor em uma chamada de input(). Calcule o total com gorjeta e imprima "Total com gorjeta: X.XX"; na linha seguinte, imprima "Por pessoa: X.XX", dividindo o total com gorjeta pelo número de pessoas. Exemplo: entradas 200, 4, 10; saída: Total com gorjeta: 220.00 e depois Por pessoa: 55.00.',
    codigoInicial: "# Leia a conta, quantidade de pessoas e gorjeta; calcule a divisão.",
    testes: [
      {
        entradas: ["200", "4", "10"],
        saidaEsperada: "Total com gorjeta: 220.00\nPor pessoa: 55.00",
      },
      {
        entradas: ["150", "3", "0"],
        saidaEsperada: "Total com gorjeta: 150.00\nPor pessoa: 50.00",
      },
      {
        entradas: ["100", "3", "10"],
        saidaEsperada: "Total com gorjeta: 110.00\nPor pessoa: 36.67",
      },
      {
        entradas: ["87.5", "5", "20"],
        saidaEsperada: "Total com gorjeta: 105.00\nPor pessoa: 21.00",
      },
    ],
    dicas: [
      "A gorjeta é uma porcentagem do total da conta.",
      "Calcule a gorjeta como total × percentual / 100 e some-a à conta.",
      "Divida o total já acrescido da gorjeta pelo número de pessoas e formate ambos os valores com duas casas.",
    ],
    solucaoReferencia: `total = float(input())
pessoas = int(input())
gorjeta_percentual = float(input())
total_com_gorjeta = total * (1 + gorjeta_percentual / 100)
por_pessoa = total_com_gorjeta / pessoas
print(f"Total com gorjeta: {total_com_gorjeta:.2f}")
print(f"Por pessoa: {por_pessoa:.2f}")`,
    solucaoComentada: `total = float(input())
pessoas = int(input())
gorjeta_percentual = float(input())
total_com_gorjeta = total * (1 + gorjeta_percentual / 100)
por_pessoa = total_com_gorjeta / pessoas  # Divide o total já acrescido da gorjeta.
print(f"Total com gorjeta: {total_com_gorjeta:.2f}")
print(f"Por pessoa: {por_pessoa:.2f}")`,
    conceitos: ["float", "int", "porcentagem", "divisão", "formatação"],
  },
];
