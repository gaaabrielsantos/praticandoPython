import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { loadPyodide } from "pyodide";
import { saidasCorrespondem } from "../../python/outputComparison";
import { allExercises } from "./index";
import { executarSolucaoPython } from "./referenceTestUtils";

let pyodide: Awaited<ReturnType<typeof loadPyodide>>;

beforeAll(async () => {
  pyodide = await loadPyodide();
}, 120_000);

afterAll(() => {
  pyodide?.globals.destroy();
});

const incorrectSolutions: Record<string, string> = {
  "lac-medio-02": `numero = int(input())
primo = numero >= 1
for divisor in range(2, numero):
    if numero % divisor == 0:
        primo = False
print("Primo" if primo else "Não primo")`,
  "lac-medio-03": `soma = 0.0
quantidade = 0
while True:
    temperatura = float(input())
    soma += temperatura
    quantidade += 1
    if temperatura == -273:
        break
print(f"Média: {soma / quantidade:.2f}")`,
  "lac-dificil-04": `populacao_a = float(input())
populacao_b = float(input())
taxa_a = float(input()) / 100
taxa_b = float(input()) / 100
dias = 0
while populacao_a < populacao_b:
    populacao_a *= 1 + taxa_a
    populacao_b *= 1 + taxa_b
    dias += 1
print(f"Dias: {dias}")`,
  "lis-medio-04": `numeros = []
for _ in range(5):
    numeros.append(int(input()))
media = sum(numeros) / len(numeros)
print(f"Média: {media:.2f}")
for numero in numeros:
    if numero >= media:
        print(numero)`,
  "lis-dificil-03": `numeros = []
for _ in range(6):
    numeros.append(int(input()))
numeros.sort()
print(f"Segundo maior: {numeros[-2]}")`,
  "lis-dificil-04": `gabarito = ["D", "A", "C", "B", "A", "D", "C", "C", "A", "B"]
respostas = []
for _ in range(10):
    respostas.append(input())
acertos = 0
for indice in range(10):
    if respostas[indice] == gabarito[indice]:
        acertos += 1
print(f"Acertos: {acertos}")
if acertos >= 6:
    print("Aprovado")
else:
    print("Reprovado")`,
  "dic-medio-02": `frequencias = {}
for palavra in input().split():
    frequencias[palavra] = frequencias.get(palavra, 0) + 1
for palavra, quantidade in frequencias.items():
    print(f"{palavra}: {quantidade}")`,
  "dic-medio-04": `abonos = {}
for _ in range(3):
    salario = float(input())
    abonos[salario] = salario * 0.1
total = 0
for salario, abono in abonos.items():
    print(f"Salário: {salario:.2f} | Abono: {abono:.2f}")
    total += abono
print(f"Total de abonos: {total:.2f}")`,
  "dic-dificil-01": `quantidade_votos = int(input())
votos = {}
for _ in range(quantidade_votos):
    nome = input()
    votos[nome] = votos.get(nome, 0) + 1
vencedor = max(votos, key=votos.get)
print(f"Vencedor: {vencedor} ({votos[vencedor]})")`,
  "dic-dificil-03": `estoque = {}
while True:
    partes = input().split()
    if partes[0] == "fim":
        break
    operacao, item, quantidade_texto = partes
    quantidade = int(quantidade_texto)
    if operacao == "add":
        estoque[item] = estoque.get(item, 0) + quantidade
    elif item not in estoque or quantidade > estoque[item]:
        print("Estoque insuficiente")
    else:
        estoque[item] -= quantidade
if not estoque:
    print("Estoque vazio")
else:
    for item, quantidade in estoque.items():
        print(f"{item}: {quantidade}")`,
  "dic-dificil-05": `quantidade = int(input())
medias = {}
for _ in range(quantidade):
    nome = input()
    notas = [float(input()), float(input()), float(input())]
    medias[nome] = sum(notas) / 3
ranking = sorted(medias.items(), key=lambda item: item[1])
for posicao, (nome, media) in enumerate(ranking, start=1):
    print(f"{posicao}. {nome}: {media:.2f}")`,
  "fun-medio-03": `def preco_final(preco, desconto=10):
    return preco * (1 - desconto / 100)

preco = float(input())
desconto = int(input())
print(f"Preço final: {preco_final(preco):.2f}")`,
  "fun-medio-04": `texto = input()
quantidade = 0
for caractere in texto:
    if caractere in "aeiou":
        quantidade += 1
print(f"Vogais: {quantidade}")`,
  "fun-dificil-01": `passeios_por_dia = {1: 200, 2: 400, 3: 250, 4: 300}
distancias = {1: 850, 2: 800, 3: 300, 4: 550}

def gasto_hotel(dias):
    return 150 * dias

def gasto_combustivel(destino):
    return distancias[destino] * 5 / 14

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
  "fun-dificil-02": `def senha_forte(senha):
    tem_maiuscula = any(caractere.isupper() for caractere in senha)
    tem_minuscula = any(caractere.islower() for caractere in senha)
    tem_digito = any(caractere.isdigit() for caractere in senha)
    return tem_maiuscula and tem_minuscula and tem_digito

senha = input()
print("Forte" if senha_forte(senha) else "Fraca")`,
  "fun-dificil-03": `def divisores(n):
    resultado = []
    for candidato in range(1, n + 1):
        if n % candidato == 0:
            resultado.append(candidato)
    return resultado

def eh_perfeito(n):
    return sum(divisores(n)) == n

numero = int(input())
lista_divisores = divisores(numero)
print(f"Divisores: {lista_divisores}")
print("Perfeito" if eh_perfeito(numero) else "Não perfeito")`,
  "fun-dificil-04": `def calcula_pontos(marcados, sofridos):
    pontos = []
    for indice in range(len(marcados)):
        if marcados[indice] > sofridos[indice]:
            pontos.append(3)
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
  "lam-medio-02": `notas = []
for _ in range(5):
    notas.append(float(input()))
bonus = float(input())
com_bonus = list(map(lambda x: x + bonus, notas))
print(com_bonus)`,
  "lam-medio-03": `palavras = input().split()
longas = list(filter(lambda palavra: len(palavra) > 5, palavras))
print(longas)`,
  "lam-medio-05": `notas = []
for _ in range(5):
    notas.append(float(input()))
aprovados = list(filter(lambda nota: nota > 6, notas))
print(f"Aprovados: {aprovados}")`,
  "lam-dificil-01": `numeros = []
for _ in range(6):
    numeros.append(int(input()))
pares = filter(lambda x: x % 2 == 0, numeros)
cubos = list(map(lambda x: x ** 3, pares))
print(cubos)
print(f"Soma: {sum(cubos)}")`,
  "lam-dificil-02": `quantidade = int(input())
palavras = []
for _ in range(quantidade):
    palavras.append(input())
print(sorted(palavras))`,
  "lam-dificil-03": `quantidade = int(input())
participantes = []
for _ in range(quantidade):
    nome = input()
    pontos = int(input())
    participantes.append((nome, pontos))
ranking = sorted(participantes, key=lambda participante: participante[1])
for posicao, (nome, pontos) in enumerate(ranking, start=1):
    print(f"{posicao}. {nome} - {pontos}")`,
  "lam-dificil-04": `precos = []
for _ in range(5):
    precos.append(float(input()))
com_desconto = list(
    map(lambda preco: preco * 0.8 if preco >= 100 else preco, precos)
)
abaixo_de_100 = list(filter(lambda preco: preco < 100, com_desconto))
print(f"Abaixo de 100: {len(abaixo_de_100)}")
print(f"Total: {sum(abaixo_de_100):.2f}")`,
  "bui-medio-04": `frase = input()
letra = input()
print(f"Ocorrências: {frase.count(letra)}")`,
  "bui-dificil-01": `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
meio = quantidade // 2
if quantidade % 2 == 1:
    mediana = valores[meio]
else:
    mediana = (valores[meio - 1] + valores[meio]) / 2
print(f"Mediana: {mediana:.1f}")`,
  "bui-dificil-02": `quantidade = int(input())
valores = []
for _ in range(quantidade):
    valores.append(int(input()))
moda = max(set(valores), key=lambda valor: (valores.count(valor), valor))
print(f"Moda: {moda}")`,
  "bui-dificil-03": `palavras = input().split()
enumeradas = list(enumerate(palavras))
mais_longa = max(enumeradas, key=lambda par: (len(par[1]), par[0]))[1]
mais_curta = min(enumeradas, key=lambda par: (len(par[1]), -par[0]))[1]
print(f"Mais longa: {mais_longa} ({len(mais_longa)})")
print(f"Mais curta: {mais_curta} ({len(mais_curta)})")`,
  "bui-dificil-04": `notas = []
for _ in range(5):
    notas.append(float(input()))
maior = max(notas)
menor = min(notas)
restantes = [nota for nota in notas if nota != maior and nota != menor]
if restantes:
    media = sum(restantes) / len(restantes)
else:
    media = 0
print(f"Média: {media:.2f}")`,
  "bui-dificil-05": `quantidade = int(input())
notas = {}
for _ in range(quantidade):
    nome = input()
    nota = float(input())
    notas[nome] = nota
media = sum(notas.values()) / len(notas)
melhor = max(notas, key=notas.get)
pior = min(notas, key=notas.get)
acima = sum(1 for nota in notas.values() if nota >= media)
print(f"Média da turma: {media:.2f}")
print(f"Melhor: {melhor} ({notas[melhor]:.1f})")
print(f"Pior: {pior} ({notas[pior]:.1f})")
print(f"Acima da média: {acima}")`,
  "fnd-facil-04": `a = input()
b = input()
b = a
print(f"a = {a}")
print(f"b = {b}")`,
  "fnd-medio-01": `dividendo = int(input())
divisor = int(input())
print(f"Quociente: {dividendo / divisor}")
print(f"Resto: {dividendo % divisor}")`,
  "fnd-medio-03": `total_minutos = int(input())
horas = total_minutos // 60
minutos = total_minutos
print(f"{horas} h {minutos} min")`,
  "fnd-medio-04": `preco = float(input())
quantidade = int(input())
total = preco * quantidade
parcela = total // 3
print(f"Total: R$ {total:.2f}")
print(f"3x de R$ {parcela:.2f}")`,
  "fnd-dificil-02": `total = int(input())
dias = total // 86400
restante = total % 86400
horas = restante // 3600
restante = restante % 3600
minutos = restante // 60
segundos = restante % 60
print(f"{dias}:{horas}:{minutos}:{segundos}")`,
  "fnd-dificil-03": `valor = int(input())
for denominacao in [100, 50, 20, 10, 5, 2, 1]:
    quantidade = valor // denominacao
    print(f"R$ {denominacao}: {quantidade}")`,
  "fnd-dificil-04": `capital = float(input())
taxa = float(input())
meses = int(input())
montante = capital * (1 + taxa / 100 * meses)
juros = montante - capital
print(f"Montante: {montante:.2f}")
print(f"Juros: {juros:.2f}")`,
  "fnd-dificil-05": `total = float(input())
pessoas = int(input())
gorjeta_percentual = float(input())
total_com_gorjeta = total * (1 + gorjeta_percentual / 100)
por_pessoa = total / pessoas
print(f"Total com gorjeta: {total_com_gorjeta:.2f}")
print(f"Por pessoa: {por_pessoa:.2f}")`,
  "bib-facil-03": `import math
numero = float(input())
print(f"Teto: {round(numero)}")
print(f"Piso: {round(numero)}")`,
  "bib-medio-01": `import math
encontrou = False
for _ in range(5):
    numero = int(input())
    raiz = math.isqrt(numero)
    if numero > 0 and raiz * raiz == numero:
        print(f"{numero} tem raiz inteira {raiz}")
        encontrou = True
if not encontrou:
    print("Nenhuma raiz inteira")`,
  "bib-medio-03": `import math
raio = float(input())
preco_por_metro = float(input())
area = round(math.pi * raio ** 2, 2)
orcamento = area * preco_por_metro
print(f"Área: {area:.2f} m²")
print(f"Orçamento: R$ {orcamento:.2f}")`,
  "bib-medio-04": `import math
n = int(input())
k = int(input())
print(f"Fatorial de {n}: {math.factorial(n)}")
print(f"Combinações C({n},{k}): {math.factorial(n) // math.factorial(k)}")`,
  "bib-dificil-01": `import random
semente = int(input())
random.seed(semente)
numeros = [random.randrange(1, 100) for _ in range(5)]
print(f"Números: {numeros}")`,
  "bib-dificil-02": `import random
semente = int(input())
random.seed(semente)
total = 0
for rodada in range(1, 6):
    dado_b = random.randint(1, 6)
    dado_a = random.randint(1, 6)
    soma = dado_a + dado_b
    total += soma
    print(f"Rodada {rodada}: {dado_a} + {dado_b} = {soma}")
print(f"Total: {total}")`,
  "bib-dificil-03": `import random
frutas = ["maçã", "banana", "uva", "pêra", "manga", "coco", "melancia", "mamão", "laranja", "abacaxi", "kiwi", "ameixa"]
semente = int(input())
random.seed(semente)
sorteadas = [random.choice(frutas) for _ in range(3)]
print(f"Sorteadas: {sorteadas}")`,
  "bib-dificil-04": `import random
semente = int(input())
random.seed(semente)
dezenas = random.sample(range(1, 61), 6)
print(f"Dezenas: {dezenas}")`,
  "bib-dificil-05": `import random
semente = int(input())
quantidade = int(input())
random.seed(semente)
dentro = 0
for _ in range(quantidade):
    x = random.random()
    y = x
    if x * x + y * y <= 1:
        dentro += 1
pi_estimado = 4 * dentro / quantidade
print(f"Pontos dentro: {dentro}")
print(f"Pi estimado: {pi_estimado:.4f}")`,
};

describe("soluções incorretas conhecidas", () => {
  for (const [exerciseId, source] of Object.entries(incorrectSolutions)) {
    it(`${exerciseId} falha em pelo menos um caso de teste`, () => {
      const exercise = allExercises.find(({ id }) => id === exerciseId);
      if (!exercise) {
        throw new Error(`Exercício de referência não encontrado: ${exerciseId}`);
      }

      const falhou = exercise.testes.some((testCase) => {
        const actual = executarSolucaoPython(
          pyodide,
          source,
          testCase.entradas,
        );
        return !saidasCorrespondem(actual, testCase.saidaEsperada);
      });

      expect(falhou).toBe(true);
    });
  }
});
