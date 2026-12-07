import type { Exercicio } from "../../types/domain";

export const functionsExercises: Exercicio[] = [
  {
    id: "fun-facil-01",
    materiaId: "funcoes",
    dificuldade: "facil",
    titulo: "Função com parâmetro",
    enunciado:
      'Defina a função `saudacao(nome)`, que imprime "Olá, NOME!". Leia um nome com uma chamada de input(), chame a função e deixe que ela imprima a saudação. Exemplo: entrada Ana; saída: Olá, Ana!.',
    codigoInicial: "# Defina a função saudacao(nome).\n# Leia um nome e chame a função.",
    testes: [
      { entradas: ["Ana"], saidaEsperada: "Olá, Ana!" },
      { entradas: ["Gabriel"], saidaEsperada: "Olá, Gabriel!" },
      { entradas: ["Zé"], saidaEsperada: "Olá, Zé!" },
    ],
    dicas: [
      "Uma função recebe dados pelos parâmetros entre parênteses.",
      "Defina saudacao com o parâmetro nome e use uma f-string dentro dela.",
      "Depois de definir a função, leia o nome e chame saudacao passando esse valor.",
    ],
    solucaoReferencia: `def saudacao(nome):
    print(f"Olá, {nome}!")

nome = input()
saudacao(nome)`,
    solucaoComentada: `def saudacao(nome):  # O parâmetro recebe o nome informado.
    print(f"Olá, {nome}!")  # A função imprime a mensagem formatada.

nome = input()
saudacao(nome)  # Chama a função passando o valor lido.`,
    conceitos: ["funções", "parâmetros", "input", "f-strings"],
  },
  {
    id: "fun-facil-02",
    materiaId: "funcoes",
    dificuldade: "facil",
    titulo: "Função com retorno",
    enunciado:
      "Defina `quadrado(n)`, que retorna n elevado ao quadrado. Leia um inteiro com uma chamada de input(), chame a função e imprima o valor retornado. Exemplo: entrada 3; saída: 9.",
    codigoInicial: "# Defina a função quadrado(n).\n# Leia um inteiro e imprima o retorno.",
    testes: [
      { entradas: ["3"], saidaEsperada: "9" },
      { entradas: ["-4"], saidaEsperada: "16" },
      { entradas: ["0"], saidaEsperada: "0" },
      { entradas: ["12"], saidaEsperada: "144" },
    ],
    dicas: [
      "Uma função pode devolver um resultado usando return.",
      "Defina quadrado com o parâmetro n e retorne n multiplicado por n.",
      "Leia o inteiro, chame quadrado com ele e passe o resultado diretamente para print().",
    ],
    solucaoReferencia: `def quadrado(n):
    return n * n

numero = int(input())
print(quadrado(numero))`,
    solucaoComentada: `def quadrado(n):  # Recebe o número que será elevado ao quadrado.
    return n * n  # Devolve o resultado para quem chamou a função.

numero = int(input())
resultado = quadrado(numero)
print(resultado)`,
    conceitos: ["funções", "parâmetros", "return", "int"],
  },
  {
    id: "fun-facil-03",
    materiaId: "funcoes",
    dificuldade: "facil",
    titulo: "Média de dois",
    enunciado:
      'Defina `media(a, b)`, que retorna a média dos dois valores. Leia dois floats, cada um em uma chamada de input(), chame a função e imprima "Média: X.XX" com duas casas decimais. Exemplo: entradas 8 e 6; saída: Média: 7.00.',
    codigoInicial: "# Defina a função media(a, b).\n# Leia dois floats e mostre a média.",
    testes: [
      {
        entradas: ["8", "6"],
        saidaEsperada: "Média: 7.00",
      },
      {
        entradas: ["10", "0"],
        saidaEsperada: "Média: 5.00",
      },
      {
        entradas: ["7.5", "8.5"],
        saidaEsperada: "Média: 8.00",
      },
    ],
    dicas: [
      "A média de dois valores é a soma deles dividida por 2.",
      "Crie media com dois parâmetros e retorne o cálculo.",
      "Leia cada valor com float(), chame a função e formate o resultado com duas casas.",
    ],
    solucaoReferencia: `def media(a, b):
    return (a + b) / 2

primeiro = float(input())
segundo = float(input())
print(f"Média: {media(primeiro, segundo):.2f}")`,
    solucaoComentada: `def media(a, b):  # Recebe os dois valores.
    return (a + b) / 2  # Calcula e devolve a média aritmética.

primeiro = float(input())
segundo = float(input())
resultado = media(primeiro, segundo)
print(f"Média: {resultado:.2f}")`,
    conceitos: ["funções", "parâmetros", "return", "float", "formatação"],
  },
  {
    id: "fun-facil-04",
    materiaId: "funcoes",
    dificuldade: "facil",
    titulo: "Par ou ímpar",
    enunciado:
      'Defina `eh_par(n)`, que retorna True se n for par ou False caso contrário. Leia um inteiro com uma chamada de input(), use a função e imprima "Par" ou "Ímpar". Exemplo: entrada 4; saída: Par.',
    codigoInicial: "# Defina a função eh_par(n).\n# Leia um inteiro e use o resultado.",
    testes: [
      { entradas: ["4"], saidaEsperada: "Par" },
      { entradas: ["7"], saidaEsperada: "Ímpar" },
      { entradas: ["0"], saidaEsperada: "Par" },
      { entradas: ["-3"], saidaEsperada: "Ímpar" },
    ],
    dicas: [
      "Um número é par quando sua divisão por 2 tem resto zero.",
      "Faça eh_par retornar o resultado da comparação entre n % 2 e zero.",
      "Leia n, chame eh_par e use if/else para imprimir a palavra correspondente.",
    ],
    solucaoReferencia: `def eh_par(n):
    return n % 2 == 0

numero = int(input())
if eh_par(numero):
    print("Par")
else:
    print("Ímpar")`,
    solucaoComentada: `def eh_par(n):  # A função responde uma pergunta sobre n.
    return n % 2 == 0  # O resto zero indica um número par.

numero = int(input())
if eh_par(numero):
    print("Par")
else:
    print("Ímpar")`,
    conceitos: ["funções", "return", "booleanos", "operador módulo"],
  },
  {
    id: "fun-facil-05",
    materiaId: "funcoes",
    dificuldade: "facil",
    titulo: "Conversor de temperatura",
    enunciado:
      'Defina `celsius_para_fahrenheit(c)`, que calcula F = C × 9/5 + 32. Leia a temperatura em Celsius como float com uma chamada de input(), chame a função e imprima "Fahrenheit: X.X" com uma casa decimal. Exemplo: entrada 100; saída: Fahrenheit: 212.0.',
    codigoInicial:
      "# Defina celsius_para_fahrenheit(c).\n# Leia Celsius e mostre Fahrenheit.",
    testes: [
      { entradas: ["100"], saidaEsperada: "Fahrenheit: 212.0" },
      { entradas: ["0"], saidaEsperada: "Fahrenheit: 32.0" },
      { entradas: ["-40"], saidaEsperada: "Fahrenheit: -40.0" },
      { entradas: ["37"], saidaEsperada: "Fahrenheit: 98.6" },
    ],
    dicas: [
      "A conversão multiplica Celsius por 9/5 e depois soma 32.",
      "Defina a função com o parâmetro c e retorne a expressão da conversão.",
      "Leia um float, chame a função e formate o resultado com `:.1f`.",
    ],
    solucaoReferencia: `def celsius_para_fahrenheit(c):
    return c * 9 / 5 + 32

celsius = float(input())
fahrenheit = celsius_para_fahrenheit(celsius)
print(f"Fahrenheit: {fahrenheit:.1f}")`,
    solucaoComentada: `def celsius_para_fahrenheit(c):  # Recebe a temperatura em Celsius.
    return c * 9 / 5 + 32  # Aplica a fórmula de conversão.

celsius = float(input())
fahrenheit = celsius_para_fahrenheit(celsius)
print(f"Fahrenheit: {fahrenheit:.1f}")`,
    conceitos: ["funções", "parâmetros", "return", "float", "fórmula"],
  },
  {
    id: "fun-medio-01",
    materiaId: "funcoes",
    dificuldade: "medio",
    titulo: "Retornar vários valores",
    enunciado:
      'Defina `estatisticas(lista)`, que retorna uma tupla com menor valor, maior valor e média, nessa ordem. Leia 5 inteiros, cada um em uma chamada de input(), chame a função e imprima três linhas: "Menor: X", "Maior: Y" e "Média: Z.ZZ". Exemplo: entradas 1, 2, 3, 4, 5; saída: Menor: 1, Maior: 5 e Média: 3.00.',
    codigoInicial:
      "# Defina estatisticas(lista), que retorna menor, maior e média.\n# Leia cinco inteiros e imprima os três resultados.",
    testes: [
      {
        entradas: ["1", "2", "3", "4", "5"],
        saidaEsperada: "Menor: 1\nMaior: 5\nMédia: 3.00",
      },
      {
        entradas: ["10", "10", "10", "10", "10"],
        saidaEsperada: "Menor: 10\nMaior: 10\nMédia: 10.00",
      },
      {
        entradas: ["-5", "0", "5", "10", "-10"],
        saidaEsperada: "Menor: -10\nMaior: 10\nMédia: 0.00",
      },
      {
        entradas: ["7", "3", "9", "1", "5"],
        saidaEsperada: "Menor: 1\nMaior: 9\nMédia: 5.00",
      },
    ],
    dicas: [
      "Uma função pode devolver vários valores separados por vírgulas.",
      "Use min(), max() e sum()/len() dentro de estatisticas(lista).",
      "Desempacote os três retornos ao chamar a função e imprima cada um no formato correspondente.",
    ],
    solucaoReferencia: `def estatisticas(lista):
    menor = min(lista)
    maior = max(lista)
    media = sum(lista) / len(lista)
    return menor, maior, media

numeros = []
for _ in range(5):
    numeros.append(int(input()))
menor, maior, media = estatisticas(numeros)
print(f"Menor: {menor}")
print(f"Maior: {maior}")
print(f"Média: {media:.2f}")`,
    solucaoComentada: `def estatisticas(lista):
    menor = min(lista)
    maior = max(lista)
    media = sum(lista) / len(lista)
    return menor, maior, media  # Python devolve os três valores em uma tupla.

numeros = []
for _ in range(5):
    numeros.append(int(input()))
menor, maior, media = estatisticas(numeros)  # Desempacota o retorno.
print(f"Menor: {menor}")
print(f"Maior: {maior}")
print(f"Média: {media:.2f}")`,
    conceitos: ["funções", "tuplas", "return", "listas", "sum", "min", "max"],
  },
  {
    id: "fun-medio-02",
    materiaId: "funcoes",
    dificuldade: "medio",
    titulo: "Boletim",
    enunciado:
      'Defina `boletim(notas)`, que retorna uma tupla com a média e a situação: "Aprovado" se a média for maior ou igual a 6; caso contrário, "Reprovado". Leia 4 notas float, cada uma em uma chamada de input(), chame a função e imprima "Média: X.XX - SITUAÇÃO". Exemplo: entradas 6, 6, 6, 6; saída: Média: 6.00 - Aprovado.',
    codigoInicial:
      "# Defina boletim(notas), que retorna média e situação.\n# Leia quatro floats e imprima o resultado.",
    testes: [
      {
        entradas: ["5", "5", "5", "5"],
        saidaEsperada: "Média: 5.00 - Reprovado",
      },
      {
        entradas: ["6", "6", "6", "6"],
        saidaEsperada: "Média: 6.00 - Aprovado",
      },
      {
        entradas: ["10", "2", "6", "2"],
        saidaEsperada: "Média: 5.00 - Reprovado",
      },
      {
        entradas: ["9", "8", "7", "6"],
        saidaEsperada: "Média: 7.50 - Aprovado",
      },
    ],
    dicas: [
      "A média das notas é a soma dividida pela quantidade de notas.",
      "Dentro da função, calcule a média e use if/else para escolher a situação.",
      "Retorne média e situação; ao chamar a função, formate a média com duas casas.",
    ],
    solucaoReferencia: `def boletim(notas):
    media = sum(notas) / len(notas)
    if media >= 6:
        situacao = "Aprovado"
    else:
        situacao = "Reprovado"
    return media, situacao

notas = []
for _ in range(4):
    notas.append(float(input()))
media, situacao = boletim(notas)
print(f"Média: {media:.2f} - {situacao}")`,
    solucaoComentada: `def boletim(notas):
    media = sum(notas) / len(notas)
    if media >= 6:  # A média 6 também é suficiente.
        situacao = "Aprovado"
    else:
        situacao = "Reprovado"
    return media, situacao

notas = []
for _ in range(4):
    notas.append(float(input()))
media, situacao = boletim(notas)
print(f"Média: {media:.2f} - {situacao}")`,
    conceitos: ["funções", "listas", "média", "condicionais", "tuplas"],
  },
  {
    id: "fun-medio-03",
    materiaId: "funcoes",
    dificuldade: "medio",
    titulo: "Parâmetro padrão",
    enunciado:
      'Defina `preco_final(preco, desconto=10)`, que retorna preco * (1 - desconto/100). Leia o preço como float e depois o desconto como int, cada um em uma chamada de input(). Se o desconto lido for 0, chame `preco_final(preco)` para usar o padrão de 10%; caso contrário, chame `preco_final(preco, desconto)`. Imprima "Preço final: X.XX" com duas casas. Exemplo: entradas 200 e 0; saída: Preço final: 180.00.',
    codigoInicial:
      "# Defina preco_final(preco, desconto=10).\n# Leia preço e desconto e chame a função corretamente.",
    testes: [
      {
        entradas: ["200", "0"],
        saidaEsperada: "Preço final: 180.00",
      },
      {
        entradas: ["200", "50"],
        saidaEsperada: "Preço final: 100.00",
      },
      {
        entradas: ["99.9", "0"],
        saidaEsperada: "Preço final: 89.91",
      },
      {
        entradas: ["50", "100"],
        saidaEsperada: "Preço final: 0.00",
      },
      {
        entradas: ["80", "25"],
        saidaEsperada: "Preço final: 60.00",
      },
    ],
    dicas: [
      "Um parâmetro padrão é usado quando a chamada não fornece esse argumento.",
      "Defina desconto com valor padrão 10 e escolha a forma da chamada com base no desconto lido.",
      "Com desconto zero, omita o segundo argumento; caso contrário, informe-o, e formate o retorno com duas casas.",
    ],
    solucaoReferencia: `def preco_final(preco, desconto=10):
    return preco * (1 - desconto / 100)

preco = float(input())
desconto = int(input())
if desconto == 0:
    resultado = preco_final(preco)
else:
    resultado = preco_final(preco, desconto)
print(f"Preço final: {resultado:.2f}")`,
    solucaoComentada: `def preco_final(preco, desconto=10):  # O desconto padrão é 10%.
    return preco * (1 - desconto / 100)

preco = float(input())
desconto = int(input())
if desconto == 0:
    resultado = preco_final(preco)  # Omitir o argumento usa o valor padrão.
else:
    resultado = preco_final(preco, desconto)
print(f"Preço final: {resultado:.2f}")`,
    conceitos: ["funções", "parâmetros padrão", "float", "condicionais"],
  },
  {
    id: "fun-medio-04",
    materiaId: "funcoes",
    dificuldade: "medio",
    titulo: "Contar vogais",
    enunciado:
      'Defina `contar_vogais(texto)`, que retorna a quantidade das vogais a, e, i, o, u, em letras minúsculas ou maiúsculas, sem considerar letras acentuadas. Leia uma frase com uma chamada de input(), chame a função e imprima "Vogais: N". Exemplo: entrada Banana; saída: Vogais: 3.',
    codigoInicial:
      "# Defina contar_vogais(texto).\n# Leia uma frase e imprima o retorno.",
    testes: [
      { entradas: ["Python"], saidaEsperada: "Vogais: 1" },
      { entradas: ["Banana"], saidaEsperada: "Vogais: 3" },
      { entradas: ["AEIOU"], saidaEsperada: "Vogais: 5" },
      { entradas: ["rhythm"], saidaEsperada: "Vogais: 0" },
      {
        entradas: ["Programacao de computadores"],
        saidaEsperada: "Vogais: 11",
      },
    ],
    dicas: [
      "As vogais podem ser comparadas depois de converter cada caractere para minúsculo.",
      "Percorra o texto com um laço e some um quando o caractere estiver em `aeiou`.",
      "Faça contar_vogais retornar a contagem; depois leia o texto e imprima o resultado.",
    ],
    solucaoReferencia: `def contar_vogais(texto):
    quantidade = 0
    for caractere in texto.lower():
        if caractere in "aeiou":
            quantidade += 1
    return quantidade

texto = input()
print(f"Vogais: {contar_vogais(texto)}")`,
    solucaoComentada: `def contar_vogais(texto):
    quantidade = 0
    for caractere in texto.lower():  # Normaliza maiúsculas e minúsculas.
        if caractere in "aeiou":  # Vogais acentuadas não fazem parte deste conjunto.
            quantidade += 1
    return quantidade

texto = input()
print(f"Vogais: {contar_vogais(texto)}")`,
    conceitos: ["funções", "strings", "lower", "laços", "contadores"],
  },
  {
    id: "fun-medio-05",
    materiaId: "funcoes",
    dificuldade: "medio",
    titulo: "Funções que chamam funções",
    enunciado:
      'Defina `quadrado(n)`, que retorna o quadrado de n, e `soma_de_quadrados(a, b)`, que usa quadrado() e retorna a soma dos quadrados. Leia dois inteiros em chamadas separadas de input(), chame soma_de_quadrados e imprima "Soma dos quadrados: N". Exemplo: entradas 3 e 4; saída: Soma dos quadrados: 25.',
    codigoInicial:
      "# Defina quadrado(n) e soma_de_quadrados(a, b), usando a primeira função.\n# Leia dois inteiros e mostre o resultado.",
    testes: [
      {
        entradas: ["3", "4"],
        saidaEsperada: "Soma dos quadrados: 25",
      },
      {
        entradas: ["0", "5"],
        saidaEsperada: "Soma dos quadrados: 25",
      },
      {
        entradas: ["-2", "2"],
        saidaEsperada: "Soma dos quadrados: 8",
      },
      {
        entradas: ["1", "1"],
        saidaEsperada: "Soma dos quadrados: 2",
      },
    ],
    dicas: [
      "Uma função pode chamar outra para reutilizar seu cálculo.",
      "Faça quadrado retornar n*n; dentro de soma_de_quadrados, chame-a para a e b.",
      "Some os dois retornos, leia os inteiros e imprima o retorno da função externa.",
    ],
    solucaoReferencia: `def quadrado(n):
    return n * n

def soma_de_quadrados(a, b):
    return quadrado(a) + quadrado(b)

primeiro = int(input())
segundo = int(input())
print(f"Soma dos quadrados: {soma_de_quadrados(primeiro, segundo)}")`,
    solucaoComentada: `def quadrado(n):
    return n * n

def soma_de_quadrados(a, b):
    return quadrado(a) + quadrado(b)  # Reutiliza a função quadrado.

primeiro = int(input())
segundo = int(input())
resultado = soma_de_quadrados(primeiro, segundo)
print(f"Soma dos quadrados: {resultado}")`,
    conceitos: ["funções", "reutilização", "parâmetros", "return"],
  },
  {
    id: "fun-dificil-01",
    materiaId: "funcoes",
    dificuldade: "dificil",
    titulo: "Orçamento de viagem",
    enunciado:
      'Os dados fixos são: hospedagem custa R$ 150 por dia; o carro consome 14 km/l; gasolina custa R$ 5 por litro; passeios por dia por destino são {1: 200, 2: 400, 3: 250, 4: 300}; distância de ida por destino em km é {1: 850, 2: 800, 3: 300, 4: 550}. Defina `gasto_hotel(dias)`, `gasto_combustivel(destino)` (ida e volta: 2 × distância × preço ÷ consumo) e `gasto_passeios(destino, dias)`. Leia o destino inteiro e depois os dias inteiros, cada valor em uma chamada de input(). Para destino fora de 1 a 4, imprima "Destino inválido"; caso contrário, imprima 4 linhas com duas casas: "Hospedagem: X", "Combustível: X", "Passeios: X", "Total: X". O total usa valores sem arredondamento intermediário. Exemplo: entradas 1 e 3; saída: Hospedagem: 450.00, Combustível: 607.14, Passeios: 600.00 e Total: 1657.14.',
    codigoInicial:
      "# Defina gasto_hotel(dias), gasto_combustivel(destino) e gasto_passeios(destino, dias).\n# Leia destino e dias, valide e calcule o orçamento.",
    testes: [
      {
        entradas: ["1", "3"],
        saidaEsperada:
          "Hospedagem: 450.00\nCombustível: 607.14\nPasseios: 600.00\nTotal: 1657.14",
      },
      {
        entradas: ["2", "2"],
        saidaEsperada:
          "Hospedagem: 300.00\nCombustível: 571.43\nPasseios: 800.00\nTotal: 1671.43",
      },
      {
        entradas: ["3", "1"],
        saidaEsperada:
          "Hospedagem: 150.00\nCombustível: 214.29\nPasseios: 250.00\nTotal: 614.29",
      },
      {
        entradas: ["4", "5"],
        saidaEsperada:
          "Hospedagem: 750.00\nCombustível: 392.86\nPasseios: 1500.00\nTotal: 2642.86",
      },
      {
        entradas: ["5", "2"],
        saidaEsperada: "Destino inválido",
      },
    ],
    dicas: [
      "Separe os cálculos de hospedagem, combustível e passeios em funções.",
      "Use dicionários para as distâncias e os custos de passeios por destino.",
      "Valide o destino antes de chamar as funções; some os valores completos e só formate ao imprimir.",
    ],
    solucaoReferencia: `passeios_por_dia = {1: 200, 2: 400, 3: 250, 4: 300}
distancias = {1: 850, 2: 800, 3: 300, 4: 550}

def gasto_hotel(dias):
    return 150 * dias

def gasto_combustivel(destino):
    return 2 * distancias[destino] * 5 / 14

def gasto_passeios(destino, dias):
    return passeios_por_dia[destino] * dias

destino = int(input())
dias = int(input())
if destino not in passeios_por_dia:
    print("Destino inválido")
else:
    hotel = gasto_hotel(dias)
    combustivel = gasto_combustivel(destino)
    passeios = gasto_passeios(destino, dias)
    total = hotel + combustivel + passeios
    print(f"Hospedagem: {hotel:.2f}")
    print(f"Combustível: {combustivel:.2f}")
    print(f"Passeios: {passeios:.2f}")
    print(f"Total: {total:.2f}")`,
    solucaoComentada: `passeios_por_dia = {1: 200, 2: 400, 3: 250, 4: 300}
distancias = {1: 850, 2: 800, 3: 300, 4: 550}

def gasto_hotel(dias):
    return 150 * dias

def gasto_combustivel(destino):
    return 2 * distancias[destino] * 5 / 14  # Ida e volta, sem arredondar.

def gasto_passeios(destino, dias):
    return passeios_por_dia[destino] * dias

destino = int(input())
dias = int(input())
if destino not in passeios_por_dia:
    print("Destino inválido")
else:
    hotel = gasto_hotel(dias)
    combustivel = gasto_combustivel(destino)
    passeios = gasto_passeios(destino, dias)
    total = hotel + combustivel + passeios  # Soma valores sem arredondamento intermediário.
    print(f"Hospedagem: {hotel:.2f}")
    print(f"Combustível: {combustivel:.2f}")
    print(f"Passeios: {passeios:.2f}")
    print(f"Total: {total:.2f}")`,
    conceitos: ["funções", "dicionários", "validação", "float", "formatação"],
  },
  {
    id: "fun-dificil-02",
    materiaId: "funcoes",
    dificuldade: "dificil",
    titulo: "Senha forte",
    enunciado:
      'Defina `senha_forte(senha)`, que retorna True se a senha tiver pelo menos 8 caracteres, pelo menos uma letra maiúscula, pelo menos uma letra minúscula e pelo menos um dígito. Leia a senha com uma chamada de input(), chame a função e imprima "Forte" ou "Fraca". Exemplo: entrada Abcdef12; saída: Forte.',
    codigoInicial:
      "# Defina senha_forte(senha).\n# Leia uma senha e imprima se é Forte ou Fraca.",
    testes: [
      { entradas: ["Abcdef12"], saidaEsperada: "Forte" },
      { entradas: ["Senha1234"], saidaEsperada: "Forte" },
      { entradas: ["abcdefgh1"], saidaEsperada: "Fraca" },
      { entradas: ["ABCDEFG1"], saidaEsperada: "Fraca" },
      { entradas: ["Abcdefgh"], saidaEsperada: "Fraca" },
      { entradas: ["Abc123"], saidaEsperada: "Fraca" },
    ],
    dicas: [
      "Uma senha forte precisa satisfazer todos os requisitos ao mesmo tempo.",
      "Use len() e any() com isupper(), islower() e isdigit() para testar os caracteres.",
      "Retorne a combinação lógica dos quatro critérios e use if/else para imprimir o resultado.",
    ],
    solucaoReferencia: `def senha_forte(senha):
    tem_maiuscula = any(caractere.isupper() for caractere in senha)
    tem_minuscula = any(caractere.islower() for caractere in senha)
    tem_digito = any(caractere.isdigit() for caractere in senha)
    return len(senha) >= 8 and tem_maiuscula and tem_minuscula and tem_digito

senha = input()
if senha_forte(senha):
    print("Forte")
else:
    print("Fraca")`,
    solucaoComentada: `def senha_forte(senha):
    tem_maiuscula = any(caractere.isupper() for caractere in senha)
    tem_minuscula = any(caractere.islower() for caractere in senha)
    tem_digito = any(caractere.isdigit() for caractere in senha)
    # Todos os critérios precisam ser verdadeiros.
    return len(senha) >= 8 and tem_maiuscula and tem_minuscula and tem_digito

senha = input()
if senha_forte(senha):
    print("Forte")
else:
    print("Fraca")`,
    conceitos: ["funções", "strings", "any", "isupper", "islower", "isdigit"],
  },
  {
    id: "fun-dificil-03",
    materiaId: "funcoes",
    dificuldade: "dificil",
    titulo: "Número perfeito",
    enunciado:
      'Defina `divisores(n)`, que retorna a lista crescente de todos os divisores de n, incluindo 1 e n, e `eh_perfeito(n)`, que retorna True quando a soma dos divisores próprios (todos menos o próprio n) é igual a n. Leia um inteiro N (N >= 1) com uma chamada de input() e imprima "Divisores: [...]" e, na linha seguinte, "Perfeito" ou "Não perfeito". Exemplo: entrada 6; saída: Divisores: [1, 2, 3, 6] e depois Perfeito.',
    codigoInicial:
      "# Defina divisores(n) e eh_perfeito(n).\n# Leia N e mostre a lista de divisores e a classificação.",
    testes: [
      {
        entradas: ["6"],
        saidaEsperada: "Divisores: [1, 2, 3, 6]\nPerfeito",
      },
      {
        entradas: ["28"],
        saidaEsperada: "Divisores: [1, 2, 4, 7, 14, 28]\nPerfeito",
      },
      {
        entradas: ["12"],
        saidaEsperada: "Divisores: [1, 2, 3, 4, 6, 12]\nNão perfeito",
      },
      {
        entradas: ["1"],
        saidaEsperada: "Divisores: [1]\nNão perfeito",
      },
      {
        entradas: ["7"],
        saidaEsperada: "Divisores: [1, 7]\nNão perfeito",
      },
    ],
    dicas: [
      "Um divisor é um inteiro que divide n sem deixar resto.",
      "Em divisores, teste candidatos de 1 até n; em eh_perfeito, some a lista sem o último elemento.",
      "Retorne a lista de divisores, compare a soma dos próprios com n e imprima a lista e a classificação.",
    ],
    solucaoReferencia: `def divisores(n):
    resultado = []
    for candidato in range(1, n + 1):
        if n % candidato == 0:
            resultado.append(candidato)
    return resultado

def eh_perfeito(n):
    return sum(divisores(n)[:-1]) == n

numero = int(input())
lista_divisores = divisores(numero)
print(f"Divisores: {lista_divisores}")
if eh_perfeito(numero):
    print("Perfeito")
else:
    print("Não perfeito")`,
    solucaoComentada: `def divisores(n):
    resultado = []
    for candidato in range(1, n + 1):
        if n % candidato == 0:  # Só adiciona divisores exatos.
            resultado.append(candidato)
    return resultado

def eh_perfeito(n):
    proprios = divisores(n)[:-1]  # O último divisor é o próprio número.
    return sum(proprios) == n

numero = int(input())
lista_divisores = divisores(numero)
print(f"Divisores: {lista_divisores}")
if eh_perfeito(numero):
    print("Perfeito")
else:
    print("Não perfeito")`,
    conceitos: ["funções", "listas", "divisores", "operador módulo", "sum"],
  },
  {
    id: "fun-dificil-04",
    materiaId: "funcoes",
    dificuldade: "dificil",
    titulo: "Pontos de campeonato",
    enunciado:
      'Defina `calcula_pontos(marcados, sofridos)`, que recebe duas listas de mesmo tamanho e retorna uma lista com pontos por jogo: vitória vale 3, empate vale 1 e derrota vale 0. Leia N (quantidade de jogos) e, para cada jogo, leia dois inteiros em chamadas separadas de input(): gols marcados e depois gols sofridos. Imprima 3 linhas: "Pontos por jogo: [...]", "Total: T" e "Aproveitamento: P.P%", em que aproveitamento é 100 × T ÷ (3 × N), com uma casa decimal. Exemplo: entradas 1, 0, 0; saída: Pontos por jogo: [1], Total: 1 e Aproveitamento: 33.3%.',
    codigoInicial:
      "# Defina calcula_pontos(marcados, sofridos).\n# Leia os placares e mostre pontos, total e aproveitamento.",
    testes: [
      {
        entradas: ["5", "2", "1", "1", "2", "3", "2", "1", "1", "0", "3"],
        saidaEsperada:
          "Pontos por jogo: [3, 0, 3, 1, 0]\nTotal: 7\nAproveitamento: 46.7%",
      },
      {
        entradas: ["1", "0", "0"],
        saidaEsperada:
          "Pontos por jogo: [1]\nTotal: 1\nAproveitamento: 33.3%",
      },
      {
        entradas: ["3", "4", "0", "0", "4", "2", "2"],
        saidaEsperada:
          "Pontos por jogo: [3, 0, 1]\nTotal: 4\nAproveitamento: 44.4%",
      },
      {
        entradas: ["2", "1", "0", "1", "0"],
        saidaEsperada:
          "Pontos por jogo: [3, 3]\nTotal: 6\nAproveitamento: 100.0%",
      },
    ],
    dicas: [
      "Compare os gols marcados e sofridos para decidir os pontos de cada jogo.",
      "Monte duas listas de placares e faça calcula_pontos percorrendo seus índices.",
      "Retorne os pontos, some-os e divida o total pelo máximo possível (3 × N) para calcular a porcentagem.",
    ],
    solucaoReferencia: `def calcula_pontos(marcados, sofridos):
    pontos = []
    for indice in range(len(marcados)):
        if marcados[indice] > sofridos[indice]:
            pontos.append(3)
        elif marcados[indice] == sofridos[indice]:
            pontos.append(1)
        else:
            pontos.append(0)
    return pontos

quantidade = int(input())
marcados = []
sofridos = []
for _ in range(quantidade):
    marcados.append(int(input()))
    sofridos.append(int(input()))
pontos = calcula_pontos(marcados, sofridos)
total = sum(pontos)
aproveitamento = 100 * total / (3 * quantidade)
print(f"Pontos por jogo: {pontos}")
print(f"Total: {total}")
print(f"Aproveitamento: {aproveitamento:.1f}%")`,
    solucaoComentada: `def calcula_pontos(marcados, sofridos):
    pontos = []
    for indice in range(len(marcados)):
        if marcados[indice] > sofridos[indice]:
            pontos.append(3)
        elif marcados[indice] == sofridos[indice]:
            pontos.append(1)  # Empate vale um ponto.
        else:
            pontos.append(0)
    return pontos

quantidade = int(input())
marcados = []
sofridos = []
for _ in range(quantidade):
    marcados.append(int(input()))
    sofridos.append(int(input()))
pontos = calcula_pontos(marcados, sofridos)
total = sum(pontos)
aproveitamento = 100 * total / (3 * quantidade)
print(f"Pontos por jogo: {pontos}")
print(f"Total: {total}")
print(f"Aproveitamento: {aproveitamento:.1f}%")`,
    conceitos: ["funções", "listas", "laços", "condicionais", "porcentagem"],
  },
  {
    id: "fun-dificil-05",
    materiaId: "funcoes",
    dificuldade: "dificil",
    titulo: "Calculadora com despacho por dicionário",
    enunciado:
      'Defina `somar(a, b)`, `subtrair(a, b)`, `multiplicar(a, b)` e `dividir(a, b)`. Crie um dicionário que associe os símbolos "+", "-", "*" e "/" às funções correspondentes. Leia dois números float e depois o operador, cada valor em uma chamada de input(). Imprima "Resultado: X.XX" com duas casas; para divisão por zero, imprima "Divisão por zero"; para operador fora do dicionário, imprima "Operador inválido". Exemplo: entradas 10, 5, +; saída: Resultado: 15.00.',
    codigoInicial:
      "# Defina as quatro funções e associe os operadores a elas em um dicionário.\n# Leia os valores, valide a operação e imprima o resultado.",
    testes: [
      {
        entradas: ["10", "5", "+"],
        saidaEsperada: "Resultado: 15.00",
      },
      {
        entradas: ["10", "5", "/"],
        saidaEsperada: "Resultado: 2.00",
      },
      {
        entradas: ["3", "4", "*"],
        saidaEsperada: "Resultado: 12.00",
      },
      {
        entradas: ["2", "9", "-"],
        saidaEsperada: "Resultado: -7.00",
      },
      {
        entradas: ["10", "0", "/"],
        saidaEsperada: "Divisão por zero",
      },
      {
        entradas: ["3", "4", "^"],
        saidaEsperada: "Operador inválido",
      },
    ],
    dicas: [
      "Um dicionário pode guardar funções como valores associados a chaves.",
      "Defina cada operação, monte o dicionário e valide se o operador está entre as chaves.",
      "Trate divisão por zero antes da chamada; nas demais operações use a função do dicionário e formate o retorno.",
    ],
    solucaoReferencia: `def somar(a, b):
    return a + b

def subtrair(a, b):
    return a - b

def multiplicar(a, b):
    return a * b

def dividir(a, b):
    return a / b

operacoes = {
    "+": somar,
    "-": subtrair,
    "*": multiplicar,
    "/": dividir,
}
primeiro = float(input())
segundo = float(input())
operador = input()
if operador not in operacoes:
    print("Operador inválido")
elif operador == "/" and segundo == 0:
    print("Divisão por zero")
else:
    resultado = operacoes[operador](primeiro, segundo)
    print(f"Resultado: {resultado:.2f}")`,
    solucaoComentada: `def somar(a, b):
    return a + b

def subtrair(a, b):
    return a - b

def multiplicar(a, b):
    return a * b

def dividir(a, b):
    return a / b

operacoes = {
    "+": somar,
    "-": subtrair,
    "*": multiplicar,
    "/": dividir,
}
primeiro = float(input())
segundo = float(input())
operador = input()
if operador not in operacoes:
    print("Operador inválido")
elif operador == "/" and segundo == 0:
    print("Divisão por zero")  # Evita chamar dividir com zero.
else:
    resultado = operacoes[operador](primeiro, segundo)  # Despacha para a função escolhida.
    print(f"Resultado: {resultado:.2f}")`,
    conceitos: ["funções", "dicionários", "funções como valores", "validação"],
  },
];
