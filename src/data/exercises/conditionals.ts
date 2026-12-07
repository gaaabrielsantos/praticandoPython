import type { Exercicio } from "../../types/domain";

export const conditionalsExercises: Exercicio[] = [
  {
    id: "cond-facil-01",
    materiaId: "condicionais",
    dificuldade: "facil",
    titulo: "Par ou ímpar",
    enunciado: 'Leia um inteiro e imprima "Par" ou "Ímpar".',
    codigoInicial: "# Leia o inteiro e escreva o resultado.\n",
    testes: [
      { entradas: ["4"], saidaEsperada: "Par" },
      { entradas: ["7"], saidaEsperada: "Ímpar" },
      { entradas: ["0"], saidaEsperada: "Par" },
    ],
    dicas: [
      "O resto da divisão por 2 distingue números pares e ímpares.",
      "Use o operador % para obter o resto.",
      "Compare n % 2 com zero.",
    ],
    solucaoReferencia: `numero = int(input())
if numero % 2 == 0:
    print("Par")
else:
    print("Ímpar")`,
    solucaoComentada: `numero = int(input())  # Converte a entrada para inteiro.
if numero % 2 == 0:  # Números pares têm resto zero na divisão por 2.
    print("Par")
else:
    print("Ímpar")`,
    conceitos: ["input", "int", "if/else", "operador módulo"],
  },
  {
    id: "cond-facil-02",
    materiaId: "condicionais",
    dificuldade: "facil",
    titulo: "Maior de dois",
    enunciado:
      'Leia dois inteiros e imprima o maior. Se forem iguais, imprima "Os números são iguais".',
    codigoInicial: "# Leia os dois inteiros e compare os valores.\n",
    testes: [
      { entradas: ["3", "9"], saidaEsperada: "9" },
      { entradas: ["10", "2"], saidaEsperada: "10" },
      {
        entradas: ["5", "5"],
        saidaEsperada: "Os números são iguais",
      },
    ],
    dicas: [
      "Leia cada número em uma chamada de input().",
      "Compare os valores com if e elif.",
      "Trate a igualdade antes de imprimir o maior.",
    ],
    solucaoReferencia: `primeiro = int(input())
segundo = int(input())
if primeiro == segundo:
    print("Os números são iguais")
elif primeiro > segundo:
    print(primeiro)
else:
    print(segundo)`,
    solucaoComentada: `primeiro = int(input())  # Lê o primeiro inteiro.
segundo = int(input())  # Lê o segundo inteiro.
if primeiro == segundo:  # A igualdade tem uma mensagem própria.
    print("Os números são iguais")
elif primeiro > segundo:  # Caso contrário, verifica qual é maior.
    print(primeiro)
else:
    print(segundo)`,
    conceitos: ["input", "int", "if/elif/else", "comparação"],
  },
  {
    id: "cond-facil-03",
    materiaId: "condicionais",
    dificuldade: "facil",
    titulo: "Positivo, negativo ou zero",
    enunciado:
      'Leia um inteiro e imprima "Positivo", "Negativo" ou "Zero".',
    codigoInicial: "# Leia o inteiro e classifique o valor.\n",
    testes: [
      { entradas: ["5"], saidaEsperada: "Positivo" },
      { entradas: ["-3"], saidaEsperada: "Negativo" },
      { entradas: ["0"], saidaEsperada: "Zero" },
    ],
    dicas: [
      "Um número pode ser maior, menor ou igual a zero.",
      "Verifique primeiro se o número é maior que zero.",
      "Use elif para verificar se é menor que zero; o caso restante é zero.",
    ],
    solucaoReferencia: `numero = int(input())
if numero > 0:
    print("Positivo")
elif numero < 0:
    print("Negativo")
else:
    print("Zero")`,
    solucaoComentada: `numero = int(input())  # Lê o valor como inteiro.
if numero > 0:  # Valores acima de zero são positivos.
    print("Positivo")
elif numero < 0:  # Valores abaixo de zero são negativos.
    print("Negativo")
else:  # Se não é maior nem menor, é igual a zero.
    print("Zero")`,
    conceitos: ["input", "int", "if/elif/else", "comparação"],
  },
  {
    id: "cond-facil-04",
    materiaId: "condicionais",
    dificuldade: "facil",
    titulo: "Maioridade",
    enunciado:
      'Leia uma idade inteira e imprima "Maior de idade" (18 ou mais) ou "Menor de idade".',
    codigoInicial: "# Leia a idade e verifique o limite indicado.\n",
    testes: [
      { entradas: ["18"], saidaEsperada: "Maior de idade" },
      { entradas: ["17"], saidaEsperada: "Menor de idade" },
      { entradas: ["40"], saidaEsperada: "Maior de idade" },
    ],
    dicas: [
      "A idade limite para maioridade neste exercício é 18.",
      "O limite inclui a própria idade 18.",
      "Compare a idade com 18 usando >=.",
    ],
    solucaoReferencia: `idade = int(input())
if idade >= 18:
    print("Maior de idade")
else:
    print("Menor de idade")`,
    solucaoComentada: `idade = int(input())  # Converte a idade para inteiro.
if idade >= 18:  # O operador >= inclui quem tem exatamente 18 anos.
    print("Maior de idade")
else:
    print("Menor de idade")`,
    conceitos: ["input", "int", "if/else", "comparação"],
  },
  {
    id: "cond-facil-05",
    materiaId: "condicionais",
    dificuldade: "facil",
    titulo: "Aprovado ou reprovado",
    enunciado:
      'Leia duas notas (float), calcule a média; se for ≥ 6 imprima "Aprovado", senão "Reprovado".',
    codigoInicial: "# Leia as duas notas e calcule a média.\n",
    testes: [
      { entradas: ["8", "6"], saidaEsperada: "Aprovado" },
      { entradas: ["4", "5"], saidaEsperada: "Reprovado" },
      { entradas: ["6", "6"], saidaEsperada: "Aprovado" },
    ],
    dicas: [
      "Converta as duas entradas para float.",
      "A média de duas notas é a soma delas dividida por 2.",
      "A aprovação inclui médias iguais a 6.",
    ],
    solucaoReferencia: `nota1 = float(input())
nota2 = float(input())
media = (nota1 + nota2) / 2
if media >= 6:
    print("Aprovado")
else:
    print("Reprovado")`,
    solucaoComentada: `nota1 = float(input())  # Lê a primeira nota como número decimal.
nota2 = float(input())  # Lê a segunda nota.
media = (nota1 + nota2) / 2  # Calcula a média aritmética.
if media >= 6:  # A nota mínima também conta como aprovação.
    print("Aprovado")
else:
    print("Reprovado")`,
    conceitos: ["input", "float", "média", "if/else"],
  },
  {
    id: "cond-medio-01",
    materiaId: "condicionais",
    dificuldade: "medio",
    titulo: "Faixa etária",
    enunciado:
      'Leia uma idade inteira e imprima "Faixa 0-25", "Faixa 26-50", "Faixa 51-75" ou "Faixa 76-100". Fora de 0 a 100: "Idade inválida".',
    codigoInicial: "# Leia a idade e verifique a faixa correspondente.\n",
    testes: [
      { entradas: ["10"], saidaEsperada: "Faixa 0-25" },
      { entradas: ["26"], saidaEsperada: "Faixa 26-50" },
      { entradas: ["75"], saidaEsperada: "Faixa 51-75" },
      { entradas: ["90"], saidaEsperada: "Faixa 76-100" },
      { entradas: ["150"], saidaEsperada: "Idade inválida" },
      { entradas: ["-1"], saidaEsperada: "Idade inválida" },
    ],
    dicas: [
      "Valide primeiro se a idade está entre 0 e 100.",
      "Use uma cadeia de condições ordenadas do menor limite para o maior.",
      "Os intervalos são inclusivos: 0-25, 26-50, 51-75 e 76-100.",
    ],
    solucaoReferencia: `idade = int(input())
if idade < 0 or idade > 100:
    print("Idade inválida")
elif idade <= 25:
    print("Faixa 0-25")
elif idade <= 50:
    print("Faixa 26-50")
elif idade <= 75:
    print("Faixa 51-75")
else:
    print("Faixa 76-100")`,
    solucaoComentada: `idade = int(input())  # Lê a idade como inteiro.
if idade < 0 or idade > 100:  # Rejeita valores fora do intervalo permitido.
    print("Idade inválida")
elif idade <= 25:  # As condições seguintes tratam limites superiores inclusivos.
    print("Faixa 0-25")
elif idade <= 50:
    print("Faixa 26-50")
elif idade <= 75:
    print("Faixa 51-75")
else:  # Após as validações, restam as idades de 76 a 100.
    print("Faixa 76-100")`,
    conceitos: ["input", "int", "if/elif/else", "intervalos"],
  },
  {
    id: "cond-medio-02",
    materiaId: "condicionais",
    dificuldade: "medio",
    titulo: "Nota válida",
    enunciado:
      'Leia uma nota (float). Se estiver entre 0 e 5 (inclusive), imprima "Nota válida", senão "Nota inválida".',
    codigoInicial: "# Leia a nota e valide os limites do intervalo.\n",
    testes: [
      { entradas: ["3"], saidaEsperada: "Nota válida" },
      { entradas: ["5"], saidaEsperada: "Nota válida" },
      { entradas: ["0"], saidaEsperada: "Nota válida" },
      { entradas: ["5.1"], saidaEsperada: "Nota inválida" },
      { entradas: ["-1"], saidaEsperada: "Nota inválida" },
    ],
    dicas: [
      "A nota deve respeitar um limite inferior e um limite superior.",
      "O operador and combina duas condições que precisam ser verdadeiras.",
      "Use 0 <= nota <= 5, incluindo os dois extremos.",
    ],
    solucaoReferencia: `nota = float(input())
if 0 <= nota <= 5:
    print("Nota válida")
else:
    print("Nota inválida")`,
    solucaoComentada: `nota = float(input())  # Converte a entrada para número decimal.
if 0 <= nota <= 5:  # A comparação encadeada inclui os limites 0 e 5.
    print("Nota válida")
else:
    print("Nota inválida")`,
    conceitos: ["input", "float", "comparação encadeada", "if/else"],
  },
  {
    id: "cond-medio-03",
    materiaId: "condicionais",
    dificuldade: "medio",
    titulo: "Urna eletrônica",
    enunciado:
      'Leia um voto inteiro: 1 a 4 imprime "Candidato N"; 5 imprime "Voto nulo"; 6 imprime "Voto em branco"; qualquer outro "Voto inválido".',
    codigoInicial: "# Leia o voto e selecione a mensagem correspondente.\n",
    testes: [
      { entradas: ["1"], saidaEsperada: "Candidato 1" },
      { entradas: ["4"], saidaEsperada: "Candidato 4" },
      { entradas: ["5"], saidaEsperada: "Voto nulo" },
      { entradas: ["6"], saidaEsperada: "Voto em branco" },
      { entradas: ["9"], saidaEsperada: "Voto inválido" },
    ],
    dicas: [
      "Os votos de candidato ocupam um intervalo de 1 a 4.",
      "Trate os valores 5 e 6 como casos separados.",
      "Depois de validar 1 a 4, 5 e 6, o caso restante é inválido.",
    ],
    solucaoReferencia: `voto = int(input())
if 1 <= voto <= 4:
    print(f"Candidato {voto}")
elif voto == 5:
    print("Voto nulo")
elif voto == 6:
    print("Voto em branco")
else:
    print("Voto inválido")`,
    solucaoComentada: `voto = int(input())  # Lê o número escolhido.
if 1 <= voto <= 4:  # Os quatro primeiros valores representam candidatos.
    print(f"Candidato {voto}")
elif voto == 5:  # O voto 5 é nulo.
    print("Voto nulo")
elif voto == 6:  # O voto 6 é em branco.
    print("Voto em branco")
else:  # Qualquer outro número não corresponde a uma opção válida.
    print("Voto inválido")`,
    conceitos: ["input", "int", "if/elif/else", "f-string", "intervalos"],
  },
  {
    id: "cond-medio-04",
    materiaId: "condicionais",
    dificuldade: "medio",
    titulo: "Abono salarial",
    enunciado:
      'Leia um salário (float). O abono é 10% do salário, com mínimo de R$ 200. Imprima "Abono: R$X.XX" (2 casas decimais).',
    codigoInicial: "# Leia o salário e calcule o abono.\n",
    testes: [
      { entradas: ["1172"], saidaEsperada: "Abono: R$200.00" },
      { entradas: ["2000"], saidaEsperada: "Abono: R$200.00" },
      { entradas: ["5130"], saidaEsperada: "Abono: R$513.00" },
      { entradas: ["7903"], saidaEsperada: "Abono: R$790.30" },
    ],
    dicas: [
      "Calcule primeiro 10% do salário.",
      "O abono final não pode ser menor que 200.",
      "Use max() para o mínimo e uma f-string com :.2f para formatar.",
    ],
    solucaoReferencia: `salario = float(input())
abono = max(salario * 0.10, 200)
print(f"Abono: R$\u007babono:.2f\u007d")`,
    solucaoComentada: `salario = float(input())  # Lê o salário como número decimal.
abono_calculado = salario * 0.10  # Calcula dez por cento do salário.
abono = max(abono_calculado, 200)  # Garante o valor mínimo do benefício.
print(f"Abono: R$\u007babono:.2f\u007d")  # Exibe sempre duas casas decimais.`,
    conceitos: ["input", "float", "max", "f-string", "formatação decimal"],
  },
  {
    id: "cond-medio-05",
    materiaId: "condicionais",
    dificuldade: "medio",
    titulo: "Situação com recuperação",
    enunciado:
      'Leia duas notas (float) e calcule a média: ≥ 6 "Aprovado"; de 4 (inclusive) até 6 "Recuperação"; abaixo de 4 "Reprovado".',
    codigoInicial: "# Leia as duas notas, calcule a média e classifique.\n",
    testes: [
      { entradas: ["8", "7"], saidaEsperada: "Aprovado" },
      { entradas: ["6", "6"], saidaEsperada: "Aprovado" },
      { entradas: ["5", "5"], saidaEsperada: "Recuperação" },
      { entradas: ["4", "4"], saidaEsperada: "Recuperação" },
      { entradas: ["2", "3"], saidaEsperada: "Reprovado" },
    ],
    dicas: [
      "Calcule a média antes de escolher uma situação.",
      "Verifique primeiro a média de aprovação.",
      "Depois verifique se a média é pelo menos 4; o restante é reprovação.",
    ],
    solucaoReferencia: `nota1 = float(input())
nota2 = float(input())
media = (nota1 + nota2) / 2
if media >= 6:
    print("Aprovado")
elif media >= 4:
    print("Recuperação")
else:
    print("Reprovado")`,
    solucaoComentada: `nota1 = float(input())  # Lê a primeira nota.
nota2 = float(input())  # Lê a segunda nota.
media = (nota1 + nota2) / 2  # Calcula a média aritmética.
if media >= 6:  # A aprovação tem prioridade.
    print("Aprovado")
elif media >= 4:  # Se não aprovou, verifica a faixa de recuperação.
    print("Recuperação")
else:  # Médias abaixo de 4 são reprovação.
    print("Reprovado")`,
    conceitos: ["input", "float", "média", "if/elif/else"],
  },
  {
    id: "cond-dificil-01",
    materiaId: "condicionais",
    dificuldade: "dificil",
    titulo: "Ano bissexto",
    enunciado:
      'Leia um ano e imprima "Bissexto" ou "Não bissexto". É bissexto se for divisível por 4 e não por 100, ou divisível por 400.',
    codigoInicial: "# Leia o ano e aplique as regras do calendário.\n",
    testes: [
      { entradas: ["2024"], saidaEsperada: "Bissexto" },
      { entradas: ["1900"], saidaEsperada: "Não bissexto" },
      { entradas: ["2000"], saidaEsperada: "Bissexto" },
      { entradas: ["2023"], saidaEsperada: "Não bissexto" },
    ],
    dicas: [
      "Anos divisíveis por 400 são bissextos.",
      "Anos divisíveis por 100, mas não por 400, não são bissextos.",
      "Para os demais anos, verifique a divisibilidade por 4.",
    ],
    solucaoReferencia: `ano = int(input())
bissexto = ano % 400 == 0 or (ano % 4 == 0 and ano % 100 != 0)
if bissexto:
    print("Bissexto")
else:
    print("Não bissexto")`,
    solucaoComentada: `ano = int(input())  # Lê o ano como inteiro.
# A exceção dos séculos só é bissexta quando o ano também é divisível por 400.
bissexto = ano % 400 == 0 or (ano % 4 == 0 and ano % 100 != 0)
if bissexto:
    print("Bissexto")
else:
    print("Não bissexto")`,
    conceitos: ["input", "int", "operador módulo", "and/or"],
  },
  {
    id: "cond-dificil-02",
    materiaId: "condicionais",
    dificuldade: "dificil",
    titulo: "Validador de data",
    enunciado:
      'Leia dia, mês e ano (nessa ordem) e imprima "Data válida" ou "Data inválida", considerando meses de 30/31 dias e fevereiro em ano bissexto.',
    codigoInicial: "# Leia dia, mês e ano e valide a quantidade de dias.\n",
    testes: [
      { entradas: ["29", "2", "2024"], saidaEsperada: "Data válida" },
      { entradas: ["29", "2", "2023"], saidaEsperada: "Data inválida" },
      { entradas: ["29", "2", "1900"], saidaEsperada: "Data inválida" },
      { entradas: ["29", "2", "2000"], saidaEsperada: "Data válida" },
      { entradas: ["31", "4", "2023"], saidaEsperada: "Data inválida" },
      { entradas: ["31", "12", "2023"], saidaEsperada: "Data válida" },
      { entradas: ["15", "13", "2023"], saidaEsperada: "Data inválida" },
    ],
    dicas: [
      "Valide primeiro se o mês está entre 1 e 12.",
      "Separe os meses de 31 dias, os de 30 dias e fevereiro.",
      "Em fevereiro, o limite é 29 em ano bissexto e 28 nos demais; valide também o dia mínimo.",
    ],
    solucaoReferencia: `dia = int(input())
mes = int(input())
ano = int(input())
bissexto = ano % 400 == 0 or (ano % 4 == 0 and ano % 100 != 0)
dias_por_mes = {
    1: 31, 2: 29 if bissexto else 28, 3: 31, 4: 30,
    5: 31, 6: 30, 7: 31, 8: 31, 9: 30, 10: 31, 11: 30, 12: 31
}
if mes in dias_por_mes and 1 <= dia <= dias_por_mes[mes]:
    print("Data válida")
else:
    print("Data inválida")`,
    solucaoComentada: `dia = int(input())  # A ordem das entradas é dia, mês e ano.
mes = int(input())
ano = int(input())
# Aplica a regra dos anos bissextos para determinar o limite de fevereiro.
bissexto = ano % 400 == 0 or (ano % 4 == 0 and ano % 100 != 0)
dias_por_mes = {
    1: 31, 2: 29 if bissexto else 28, 3: 31, 4: 30,
    5: 31, 6: 30, 7: 31, 8: 31, 9: 30, 10: 31, 11: 30, 12: 31
}
# A validação do mês evita consultar uma chave inexistente.
if mes in dias_por_mes and 1 <= dia <= dias_por_mes[mes]:
    print("Data válida")
else:
    print("Data inválida")`,
    conceitos: ["input", "int", "dicionário", "if/else", "ano bissexto"],
  },
  {
    id: "cond-dificil-03",
    materiaId: "condicionais",
    dificuldade: "dificil",
    titulo: "Tipo de triângulo",
    enunciado:
      'Leia três lados (inteiros). Se não formarem triângulo (cada lado deve ser menor que a soma dos outros dois): "Não forma triângulo". Senão: "Equilátero", "Isósceles" ou "Escaleno".',
    codigoInicial: "# Leia os lados, valide-os e classifique o triângulo.\n",
    testes: [
      { entradas: ["3", "3", "3"], saidaEsperada: "Equilátero" },
      { entradas: ["3", "3", "4"], saidaEsperada: "Isósceles" },
      { entradas: ["3", "4", "5"], saidaEsperada: "Escaleno" },
      { entradas: ["1", "2", "10"], saidaEsperada: "Não forma triângulo" },
    ],
    dicas: [
      "Verifique a desigualdade triangular para os três lados.",
      "Se a validação passar, compare os lados entre si.",
      "Três lados iguais são equiláteros; um par igual é isósceles; os demais são escalenos.",
    ],
    solucaoReferencia: `lado1 = int(input())
lado2 = int(input())
lado3 = int(input())
if lado1 < lado2 + lado3 and lado2 < lado1 + lado3 and lado3 < lado1 + lado2:
    if lado1 == lado2 == lado3:
        print("Equilátero")
    elif lado1 == lado2 or lado1 == lado3 or lado2 == lado3:
        print("Isósceles")
    else:
        print("Escaleno")
else:
    print("Não forma triângulo")`,
    solucaoComentada: `lado1 = int(input())  # Lê os três lados como inteiros.
lado2 = int(input())
lado3 = int(input())
# Cada lado precisa ser menor que a soma dos outros dois.
if lado1 < lado2 + lado3 and lado2 < lado1 + lado3 and lado3 < lado1 + lado2:
    if lado1 == lado2 == lado3:  # Todos iguais formam um equilátero.
        print("Equilátero")
    elif lado1 == lado2 or lado1 == lado3 or lado2 == lado3:
        print("Isósceles")  # Basta haver um par de lados iguais.
    else:
        print("Escaleno")
else:
    print("Não forma triângulo")`,
    conceitos: ["input", "int", "and/or", "comparações", "condicionais aninhadas"],
  },
  {
    id: "cond-dificil-04",
    materiaId: "condicionais",
    dificuldade: "dificil",
    titulo: "Orçamento de viagem",
    enunciado:
      'Leia o destino (1 a 4) e a quantidade de dias (inteiro). Hospedagem: R$150 por dia. Passeios por dia, por destino: 1→200, 2→400, 3→250, 4→300. Imprima "Total: R$X.XX". Destino fora de 1 a 4: "Destino inválido".',
    codigoInicial: "# Leia o destino e os dias para calcular o custo.\n",
    testes: [
      { entradas: ["1", "3"], saidaEsperada: "Total: R$1050.00" },
      { entradas: ["2", "2"], saidaEsperada: "Total: R$1100.00" },
      { entradas: ["4", "1"], saidaEsperada: "Total: R$450.00" },
      { entradas: ["5", "2"], saidaEsperada: "Destino inválido" },
    ],
    dicas: [
      "Valide o destino antes de calcular o valor.",
      "Associe cada destino ao custo diário dos passeios.",
      "Some hospedagem e passeio por dia, multiplique pelos dias e formate com duas casas.",
    ],
    solucaoReferencia: `destino = int(input())
dias = int(input())
if destino == 1:
    passeio_por_dia = 200
elif destino == 2:
    passeio_por_dia = 400
elif destino == 3:
    passeio_por_dia = 250
elif destino == 4:
    passeio_por_dia = 300
else:
    print("Destino inválido")
    raise SystemExit
total = (150 + passeio_por_dia) * dias
print(f"Total: R$\u007btotal:.2f\u007d")`,
    solucaoComentada: `destino = int(input())  # Lê o código do destino.
dias = int(input())  # Lê a quantidade de dias.
if destino == 1:
    passeio_por_dia = 200
elif destino == 2:
    passeio_por_dia = 400
elif destino == 3:
    passeio_por_dia = 250
elif destino == 4:
    passeio_por_dia = 300
else:
    print("Destino inválido")
    raise SystemExit  # Não calcula o orçamento para destinos desconhecidos.
total = (150 + passeio_por_dia) * dias  # Soma os custos diários e multiplica pelos dias.
print(f"Total: R$\u007btotal:.2f\u007d")`,
    conceitos: ["input", "int", "if/elif/else", "cálculo", "f-string"],
  },
  {
    id: "cond-dificil-05",
    materiaId: "condicionais",
    dificuldade: "dificil",
    titulo: "Calculadora",
    enunciado:
      'Leia dois números (float) e depois um operador (+, -, *, /). Imprima o resultado com 2 casas decimais. Divisão por zero: "Divisão por zero". Operador desconhecido: "Operador inválido".',
    codigoInicial: "# Leia os números e o operador para calcular o resultado.\n",
    testes: [
      { entradas: ["10", "5", "+"], saidaEsperada: "15.00" },
      { entradas: ["10", "5", "/"], saidaEsperada: "2.00" },
      { entradas: ["3", "4", "*"], saidaEsperada: "12.00" },
      { entradas: ["2", "9", "-"], saidaEsperada: "-7.00" },
      { entradas: ["10", "0", "/"], saidaEsperada: "Divisão por zero" },
      { entradas: ["3", "4", "^"], saidaEsperada: "Operador inválido" },
    ],
    dicas: [
      "Leia os dois valores como float e o operador como texto.",
      "Use uma cadeia de condições para identificar cada operador.",
      "Antes de dividir, verifique se o segundo número é zero; formate resultados com :.2f.",
    ],
    solucaoReferencia: `numero1 = float(input())
numero2 = float(input())
operador = input()
if operador == "+":
    resultado = numero1 + numero2
elif operador == "-":
    resultado = numero1 - numero2
elif operador == "*":
    resultado = numero1 * numero2
elif operador == "/":
    if numero2 == 0:
        print("Divisão por zero")
        raise SystemExit
    resultado = numero1 / numero2
else:
    print("Operador inválido")
    raise SystemExit
print(f"\u007bresultado:.2f\u007d")`,
    solucaoComentada: `numero1 = float(input())  # Lê o primeiro operando.
numero2 = float(input())  # Lê o segundo operando.
operador = input()  # O operador é texto, não número.
if operador == "+":
    resultado = numero1 + numero2
elif operador == "-":
    resultado = numero1 - numero2
elif operador == "*":
    resultado = numero1 * numero2
elif operador == "/":
    if numero2 == 0:  # Evita uma divisão indefinida.
        print("Divisão por zero")
        raise SystemExit
    resultado = numero1 / numero2
else:
    print("Operador inválido")
    raise SystemExit  # Encerra sem tentar imprimir um resultado inexistente.
print(f"\u007bresultado:.2f\u007d")  # Exibe o resultado com duas casas decimais.`,
    conceitos: ["input", "float", "if/elif/else", "operadores aritméticos", "f-string"],
  },
];
