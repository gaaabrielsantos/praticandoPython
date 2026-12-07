import type { Exercicio } from "../../types/domain";

export const dictionariesExercises: Exercicio[] = [
  {
    id: "dic-facil-01",
    materiaId: "dicionarios",
    dificuldade: "facil",
    titulo: "Consultar chave",
    enunciado:
      'O dicionário fixo é `estoque = {"maçã": 5, "banana": 3, "uva": 8}`. Leia o nome de uma fruta com uma chamada de input() e imprima sua quantidade em estoque. Se a fruta não existir, imprima "Fruta não encontrada". Exemplo: entrada banana; saída: 3.',
    codigoInicial: "# Consulte a fruta lida no dicionário de estoque.",
    testes: [
      { entradas: ["banana"], saidaEsperada: "3" },
      { entradas: ["uva"], saidaEsperada: "8" },
      { entradas: ["maçã"], saidaEsperada: "5" },
      {
        entradas: ["kiwi"],
        saidaEsperada: "Fruta não encontrada",
      },
    ],
    dicas: [
      "Uma chave pode ser consultada com colchetes ou com get().",
      "Use o nome lido para verificar se ele está no dicionário antes de buscar o valor.",
      "Se a fruta existir, imprima seu valor; caso contrário, imprima a mensagem indicada.",
    ],
    solucaoReferencia: `estoque = {"maçã": 5, "banana": 3, "uva": 8}
fruta = input()
if fruta in estoque:
    print(estoque[fruta])
else:
    print("Fruta não encontrada")`,
    solucaoComentada: `estoque = {"maçã": 5, "banana": 3, "uva": 8}
fruta = input()  # Lê uma chave possível do dicionário.
if fruta in estoque:  # Evita consultar uma chave inexistente.
    print(estoque[fruta])
else:
    print("Fruta não encontrada")`,
    conceitos: ["dicionários", "chaves", "input", "if/else"],
  },
  {
    id: "dic-facil-02",
    materiaId: "dicionarios",
    dificuldade: "facil",
    titulo: "Alterar valor",
    enunciado:
      `O dicionário fixo cadastro é {"matricula": 2000168933, "turma": "2E", "modalidade": "Presencial"}. Leia a nova turma com uma chamada de input(), atualize o valor associado à chave "turma" e imprima "Turma: X" e, na linha seguinte, "Matrícula: N". Exemplo: entrada 2G; saída: Turma: 2G e depois Matrícula: 2000168933.`,
    codigoInicial: "# Leia a turma, atualize o cadastro e mostre os dois campos.",
    testes: [
      {
        entradas: ["2G"],
        saidaEsperada: "Turma: 2G\nMatrícula: 2000168933",
      },
      {
        entradas: ["3A"],
        saidaEsperada: "Turma: 3A\nMatrícula: 2000168933",
      },
      {
        entradas: ["2E"],
        saidaEsperada: "Turma: 2E\nMatrícula: 2000168933",
      },
    ],
    dicas: [
      "Um valor de dicionário pode ser atualizado atribuindo um novo valor à sua chave.",
      'Leia a turma e atribua-a a `cadastro["turma"]`.',
      'Depois da atualização, imprima a turma e a matrícula com os rótulos e a ordem solicitados.',
    ],
    solucaoReferencia: `cadastro = {
    "matricula": 2000168933,
    "turma": "2E",
    "modalidade": "Presencial",
}
cadastro["turma"] = input()
print(f"Turma: {cadastro['turma']}")
print(f"Matrícula: {cadastro['matricula']}")`,
    solucaoComentada: `cadastro = {
    "matricula": 2000168933,
    "turma": "2E",
    "modalidade": "Presencial",
}
cadastro["turma"] = input()  # Atribuir à chave existente troca seu valor.
print(f"Turma: {cadastro['turma']}")
print(f"Matrícula: {cadastro['matricula']}")`,
    conceitos: ["dicionários", "chaves", "atualização", "f-strings"],
  },
  {
    id: "dic-facil-03",
    materiaId: "dicionarios",
    dificuldade: "facil",
    titulo: "Adicionar chaves",
    enunciado:
      'Comece com um dicionário vazio. Leia um nome e depois uma idade inteira, cada valor em uma chamada de input(). Guarde-os nas chaves "nome" e "idade", nessa ordem, e imprima "Nome: X", "Idade: N" e, na terceira linha, o dicionário inteiro com print(). Exemplo: entradas Ana e 30; saída: Nome: Ana, Idade: 30 e {"nome": "Ana", "idade": 30} na representação padrão do Python.',
    codigoInicial: "# Crie o dicionário e adicione o nome e a idade na ordem pedida.",
    testes: [
      {
        entradas: ["Ana", "30"],
        saidaEsperada: "Nome: Ana\nIdade: 30\n{'nome': 'Ana', 'idade': 30}",
      },
      {
        entradas: ["Gabriel", "25"],
        saidaEsperada:
          "Nome: Gabriel\nIdade: 25\n{'nome': 'Gabriel', 'idade': 25}",
      },
      {
        entradas: ["Zé", "0"],
        saidaEsperada: "Nome: Zé\nIdade: 0\n{'nome': 'Zé', 'idade': 0}",
      },
    ],
    dicas: [
      "Um dicionário vazio pode receber novas chaves por atribuição.",
      "Leia o nome primeiro, depois converta a segunda entrada com int().",
      'Crie o dicionário e atribua "nome" antes de "idade" para preservar a ordem exibida.',
    ],
    solucaoReferencia: `nome = input()
idade = int(input())
cadastro = {}
cadastro["nome"] = nome
cadastro["idade"] = idade
print(f"Nome: {cadastro['nome']}")
print(f"Idade: {cadastro['idade']}")
print(cadastro)`,
    solucaoComentada: `nome = input()
idade = int(input())
cadastro = {}
cadastro["nome"] = nome  # A primeira chave inserida é nome.
cadastro["idade"] = idade  # A segunda chave inserida é idade.
print(f"Nome: {cadastro['nome']}")
print(f"Idade: {cadastro['idade']}")
print(cadastro)  # print mostra o dicionário na representação padrão.`,
    conceitos: ["dicionários", "chaves", "ordem de inserção", "int"],
  },
  {
    id: "dic-facil-04",
    materiaId: "dicionarios",
    dificuldade: "facil",
    titulo: "Percorrer itens",
    enunciado:
      'O dicionário fixo notas é {"Matemática": 8, "Português": 7, "História": 9}. Leia um bônus inteiro com uma chamada de input(), some-o ao valor de cada disciplina e imprima uma linha por disciplina no formato "Disciplina: nota", percorrendo o dicionário com items(). Exemplo: entrada 1; saída: Matemática: 9, Português: 8 e História: 10, cada uma em sua linha.',
    codigoInicial: "# Leia o bônus e percorra as disciplinas e notas.",
    testes: [
      {
        entradas: ["0"],
        saidaEsperada: "Matemática: 8\nPortuguês: 7\nHistória: 9",
      },
      {
        entradas: ["1"],
        saidaEsperada: "Matemática: 9\nPortuguês: 8\nHistória: 10",
      },
      {
        entradas: ["2"],
        saidaEsperada: "Matemática: 10\nPortuguês: 9\nHistória: 11",
      },
    ],
    dicas: [
      "O método items() fornece a chave e o valor em cada repetição.",
      "Leia o bônus como inteiro e use um for para percorrer os pares.",
      "Em cada par, some o bônus à nota e imprima disciplina e novo valor no formato pedido.",
    ],
    solucaoReferencia: `notas = {"Matemática": 8, "Português": 7, "História": 9}
bonus = int(input())
for disciplina, nota in notas.items():
    print(f"{disciplina}: {nota + bonus}")`,
    solucaoComentada: `notas = {"Matemática": 8, "Português": 7, "História": 9}
bonus = int(input())
for disciplina, nota in notas.items():  # items() entrega chave e valor.
    nova_nota = nota + bonus
    print(f"{disciplina}: {nova_nota}")`,
    conceitos: ["dicionários", "items", "for", "int"],
  },
  {
    id: "dic-facil-05",
    materiaId: "dicionarios",
    dificuldade: "facil",
    titulo: "Remover chave",
    enunciado:
      'O dicionário fixo produtos é {"caneta": 2, "lápis": 1, "borracha": 3}. Leia um nome de produto com uma chamada de input(). Se existir, remova-o e imprima "Removido: X"; caso contrário, imprima "Não encontrado". Em seguida, imprima "Restam: N", com a quantidade de chaves restantes. Exemplo: entrada lápis; saída: Removido: lápis e depois Restam: 2.',
    codigoInicial: "# Remova o produto se existir e conte as chaves restantes.",
    testes: [
      {
        entradas: ["lápis"],
        saidaEsperada: "Removido: lápis\nRestam: 2",
      },
      {
        entradas: ["régua"],
        saidaEsperada: "Não encontrado\nRestam: 3",
      },
      {
        entradas: ["caneta"],
        saidaEsperada: "Removido: caneta\nRestam: 2",
      },
    ],
    dicas: [
      "O operador in permite verificar se a chave está no dicionário.",
      "Use del para remover uma chave existente.",
      "Imprima a mensagem apropriada e depois use len() para contar as chaves restantes.",
    ],
    solucaoReferencia: `produtos = {"caneta": 2, "lápis": 1, "borracha": 3}
produto = input()
if produto in produtos:
    del produtos[produto]
    print(f"Removido: {produto}")
else:
    print("Não encontrado")
print(f"Restam: {len(produtos)}")`,
    solucaoComentada: `produtos = {"caneta": 2, "lápis": 1, "borracha": 3}
produto = input()
if produto in produtos:  # Só remove uma chave existente.
    del produtos[produto]
    print(f"Removido: {produto}")
else:
    print("Não encontrado")
print(f"Restam: {len(produtos)}")  # len conta as chaves do dicionário.`,
    conceitos: ["dicionários", "in", "del", "len", "if/else"],
  },
  {
    id: "dic-medio-01",
    materiaId: "dicionarios",
    dificuldade: "medio",
    titulo: "Valor em estoque",
    enunciado:
      'O dicionário fixo produtos é {"Produto A": 300, "Produto B": 80, "Produto C": 60, "Produto D": 200, "Produto E": 250, "Produto F": 30}, com valores em reais. Leia um desconto percentual inteiro entre 0 e 100 com uma chamada de input(). Imprima "Total: X.XX", soma dos valores com o desconto aplicado e duas casas decimais; na linha seguinte, imprima "Maior valor: NOME", a chave de maior valor antes do desconto. Exemplo: entrada 10; saída: Total: 828.00 e depois Maior valor: Produto A.',
    codigoInicial: "# Aplique o desconto ao estoque e encontre a chave de maior valor.",
    testes: [
      {
        entradas: ["0"],
        saidaEsperada: "Total: 920.00\nMaior valor: Produto A",
      },
      {
        entradas: ["10"],
        saidaEsperada: "Total: 828.00\nMaior valor: Produto A",
      },
      {
        entradas: ["25"],
        saidaEsperada: "Total: 690.00\nMaior valor: Produto A",
      },
      {
        entradas: ["100"],
        saidaEsperada: "Total: 0.00\nMaior valor: Produto A",
      },
    ],
    dicas: [
      "A porcentagem de desconto pode ser convertida para um fator multiplicador.",
      "Percorra os valores para somar cada um após o desconto e use max() com key para achar a maior chave.",
      "Calcule o total como `valor * (1 - desconto / 100)` e formate com duas casas.",
    ],
    solucaoReferencia: `produtos = {
    "Produto A": 300,
    "Produto B": 80,
    "Produto C": 60,
    "Produto D": 200,
    "Produto E": 250,
    "Produto F": 30,
}
desconto = int(input())
total = 0
for valor in produtos.values():
    total += valor * (1 - desconto / 100)
maior_produto = max(produtos, key=produtos.get)
print(f"Total: {total:.2f}")
print(f"Maior valor: {maior_produto}")`,
    solucaoComentada: `produtos = {
    "Produto A": 300,
    "Produto B": 80,
    "Produto C": 60,
    "Produto D": 200,
    "Produto E": 250,
    "Produto F": 30,
}
desconto = int(input())
total = 0
for valor in produtos.values():
    total += valor * (1 - desconto / 100)  # Aplica o mesmo percentual a cada item.
maior_produto = max(produtos, key=produtos.get)  # Compara os valores das chaves.
print(f"Total: {total:.2f}")
print(f"Maior valor: {maior_produto}")`,
    conceitos: ["dicionários", "values", "max", "key", "porcentagem"],
  },
  {
    id: "dic-medio-02",
    materiaId: "dicionarios",
    dificuldade: "medio",
    titulo: "Frequência de palavras",
    enunciado:
      'Leia uma frase sem pontuação, com palavras separadas por espaços, em uma chamada de input(). Converta as palavras para minúsculas, conte quantas vezes cada uma aparece e imprima "palavra: N", uma por linha, na ordem da primeira aparição. Exemplo: entrada Sol sol lua; saída: sol: 2 e depois lua: 1.',
    codigoInicial: "# Conte as palavras da frase sem diferenciar maiúsculas de minúsculas.",
    testes: [
      {
        entradas: ["a b a"],
        saidaEsperada: "a: 2\nb: 1",
      },
      {
        entradas: ["um dois um dois um"],
        saidaEsperada: "um: 3\ndois: 2",
      },
      {
        entradas: ["Sol sol lua"],
        saidaEsperada: "sol: 2\nlua: 1",
      },
      {
        entradas: ["python"],
        saidaEsperada: "python: 1",
      },
    ],
    dicas: [
      "Um dicionário pode guardar cada palavra como chave e sua frequência como valor.",
      "Converta a frase para minúsculas antes de separá-la com split().",
      "Percorra as palavras em ordem e atualize cada contagem; a ordem de inserção preserva a primeira aparição.",
    ],
    solucaoReferencia: `frase = input().lower()
frequencias = {}
for palavra in frase.split():
    frequencias[palavra] = frequencias.get(palavra, 0) + 1
for palavra, quantidade in frequencias.items():
    print(f"{palavra}: {quantidade}")`,
    solucaoComentada: `frase = input().lower()  # Normaliza antes de contar.
frequencias = {}
for palavra in frase.split():
    frequencias[palavra] = frequencias.get(palavra, 0) + 1  # Soma uma ocorrência.
for palavra, quantidade in frequencias.items():  # Mantém a ordem da primeira aparição.
    print(f"{palavra}: {quantidade}")`,
    conceitos: ["dicionários", "frequência", "lower", "split", "items"],
  },
  {
    id: "dic-medio-03",
    materiaId: "dicionarios",
    dificuldade: "medio",
    titulo: "Aprovados",
    enunciado:
      'Leia 3 pares de entradas nesta ordem: nome, nota, nome, nota, nome, nota. Cada nome é lido como texto e cada nota como float; os nomes são distintos. Guarde em um dicionário nome→nota e imprima os aprovados (nota maior ou igual a 6) na ordem de leitura, no formato "Nome: X.X" com uma casa decimal. Se ninguém for aprovado, imprima "Ninguém aprovado". Exemplo: entradas Ana, 7, Bia, 5, Caio, 9; saída: Ana: 7.0 e depois Caio: 9.0.',
    codigoInicial: "# Guarde os três pares nome-nota e mostre quem foi aprovado.",
    testes: [
      {
        entradas: ["Ana", "7", "Bia", "5", "Caio", "9"],
        saidaEsperada: "Ana: 7.0\nCaio: 9.0",
      },
      {
        entradas: ["Ana", "3", "Bia", "5", "Caio", "2"],
        saidaEsperada: "Ninguém aprovado",
      },
      {
        entradas: ["Ana", "6", "Bia", "6.5", "Caio", "10"],
        saidaEsperada: "Ana: 6.0\nBia: 6.5\nCaio: 10.0",
      },
      {
        entradas: ["Zé", "5.9", "Lu", "6", "Max", "0"],
        saidaEsperada: "Lu: 6.0",
      },
    ],
    dicas: [
      "O dicionário pode associar cada nome à nota correspondente.",
      "Leia três pares em um laço, convertendo a nota para float.",
      "Percorra os pares na ordem de inserção, imprima apenas notas >= 6 e use uma variável para detectar se houve aprovados.",
    ],
    solucaoReferencia: `notas = {}
for _ in range(3):
    nome = input()
    nota = float(input())
    notas[nome] = nota
aprovado = False
for nome, nota in notas.items():
    if nota >= 6:
        print(f"{nome}: {nota:.1f}")
        aprovado = True
if not aprovado:
    print("Ninguém aprovado")`,
    solucaoComentada: `notas = {}
for _ in range(3):
    nome = input()
    nota = float(input())
    notas[nome] = nota  # Inserção preserva a ordem de leitura.
aprovado = False
for nome, nota in notas.items():
    if nota >= 6:
        print(f"{nome}: {nota:.1f}")
        aprovado = True
if not aprovado:  # A mensagem é usada somente quando ninguém atingiu a média.
    print("Ninguém aprovado")`,
    conceitos: ["dicionários", "items", "float", "condicionais", "formatação"],
  },
  {
    id: "dic-medio-04",
    materiaId: "dicionarios",
    dificuldade: "medio",
    titulo: "Abono salarial",
    enunciado:
      'Leia 3 salários float distintos, cada um em uma chamada de input(). Monte um dicionário salário→abono, em que o abono é 10% do salário, com mínimo de R$ 200. Imprima uma linha por salário no formato "Salário: S.SS | Abono: A.AA", com duas casas; no final imprima "Total de abonos: T.TT". Exemplo: entradas 1172, 2617, 5130; saída: Salário: 1172.00 | Abono: 200.00, depois as outras duas linhas e Total de abonos: 974.70.',
    codigoInicial: "# Calcule os abonos dos três salários e some os resultados.",
    testes: [
      {
        entradas: ["1172", "2617", "5130"],
        saidaEsperada:
          "Salário: 1172.00 | Abono: 200.00\nSalário: 2617.00 | Abono: 261.70\nSalário: 5130.00 | Abono: 513.00\nTotal de abonos: 974.70",
      },
      {
        entradas: ["1000", "1500", "1900"],
        saidaEsperada:
          "Salário: 1000.00 | Abono: 200.00\nSalário: 1500.00 | Abono: 200.00\nSalário: 1900.00 | Abono: 200.00\nTotal de abonos: 600.00",
      },
      {
        entradas: ["2000", "3000", "7903"],
        saidaEsperada:
          "Salário: 2000.00 | Abono: 200.00\nSalário: 3000.00 | Abono: 300.00\nSalário: 7903.00 | Abono: 790.30\nTotal de abonos: 1290.30",
      },
    ],
    dicas: [
      "Um dicionário pode usar os salários como chaves e os valores dos abonos como valores.",
      "Leia cada salário como float e calcule o maior valor entre 10% do salário e 200.",
      "Guarde cada abono, imprima os pares na ordem lida e acumule os abonos para o total.",
    ],
    solucaoReferencia: `abonos = {}
for _ in range(3):
    salario = float(input())
    abonos[salario] = max(salario * 0.1, 200)
total = 0
for salario, abono in abonos.items():
    print(f"Salário: {salario:.2f} | Abono: {abono:.2f}")
    total += abono
print(f"Total de abonos: {total:.2f}")`,
    solucaoComentada: `abonos = {}
for _ in range(3):
    salario = float(input())
    abonos[salario] = max(salario * 0.1, 200)  # Garante o mínimo de R$ 200.
total = 0
for salario, abono in abonos.items():
    print(f"Salário: {salario:.2f} | Abono: {abono:.2f}")
    total += abono  # Soma os valores sem arredondar antes.
print(f"Total de abonos: {total:.2f}")`,
    conceitos: ["dicionários", "float", "max", "porcentagem", "acumulador"],
  },
  {
    id: "dic-medio-05",
    materiaId: "dicionarios",
    dificuldade: "medio",
    titulo: "Loja com listas paralelas",
    enunciado:
      'O dicionário fixo loja é {"nomes": ["televisão", "celular", "notebook", "geladeira", "fogão"], "precos": [2000, 1500, 3500, 4000, 1500]}. Leia o nome de um produto com uma chamada de input(). Imprima "Preço: N", usando a posição do nome na lista nomes para encontrar o preço correspondente; se não existir, imprima "Produto não encontrado". Exemplo: entrada notebook; saída: Preço: 3500.',
    codigoInicial: "# Encontre o produto na lista de nomes e use a mesma posição nos preços.",
    testes: [
      {
        entradas: ["notebook"],
        saidaEsperada: "Preço: 3500",
      },
      {
        entradas: ["fogão"],
        saidaEsperada: "Preço: 1500",
      },
      {
        entradas: ["televisão"],
        saidaEsperada: "Preço: 2000",
      },
      {
        entradas: ["tablet"],
        saidaEsperada: "Produto não encontrado",
      },
    ],
    dicas: [
      "Listas paralelas usam a mesma posição para relacionar um nome e seu preço.",
      "Verifique se o produto está em nomes; depois use index() para encontrar sua posição.",
      "Imprima precos[posicao] se encontrado e a mensagem pedida caso contrário.",
    ],
    solucaoReferencia: `loja = {
    "nomes": ["televisão", "celular", "notebook", "geladeira", "fogão"],
    "precos": [2000, 1500, 3500, 4000, 1500],
}
produto = input()
if produto in loja["nomes"]:
    posicao = loja["nomes"].index(produto)
    print(f"Preço: {loja['precos'][posicao]}")
else:
    print("Produto não encontrado")`,
    solucaoComentada: `loja = {
    "nomes": ["televisão", "celular", "notebook", "geladeira", "fogão"],
    "precos": [2000, 1500, 3500, 4000, 1500],
}
produto = input()
if produto in loja["nomes"]:
    posicao = loja["nomes"].index(produto)  # Localiza a posição do produto.
    print(f"Preço: {loja['precos'][posicao]}")  # Usa a mesma posição na lista paralela.
else:
    print("Produto não encontrado")`,
    conceitos: ["dicionários", "listas paralelas", "index", "in"],
  },
  {
    id: "dic-dificil-01",
    materiaId: "dicionarios",
    dificuldade: "dificil",
    titulo: "Votação",
    enunciado:
      'Leia a quantidade inteira de votos V com uma chamada de input() e depois leia V nomes, um por chamada. Conte os votos em um dicionário. Imprima "Vencedor: NOME (N)" para o nome mais votado; se dois ou mais nomes empatarem no maior total, imprima "Empate". Exemplo: entradas 5, ana, bia, ana, caio, ana; saída: Vencedor: ana (3).',
    codigoInicial: "# Conte os votos em um dicionário e verifique se houve empate.",
    testes: [
      {
        entradas: ["5", "ana", "bia", "ana", "caio", "ana"],
        saidaEsperada: "Vencedor: ana (3)",
      },
      {
        entradas: ["4", "ana", "bia", "ana", "bia"],
        saidaEsperada: "Empate",
      },
      {
        entradas: ["1", "zé"],
        saidaEsperada: "Vencedor: zé (1)",
      },
      {
        entradas: ["6", "x", "y", "x", "y", "x", "z"],
        saidaEsperada: "Vencedor: x (3)",
      },
      {
        entradas: ["5", "a", "b", "a", "b", "c"],
        saidaEsperada: "Empate",
      },
    ],
    dicas: [
      "Use o nome como chave e a quantidade de votos como valor.",
      "Leia V nomes em um laço e incremente a contagem de cada um.",
      "Encontre a maior contagem, reúna os nomes com esse valor e só imprima vencedor quando houver exatamente um.",
    ],
    solucaoReferencia: `quantidade_votos = int(input())
votos = {}
for _ in range(quantidade_votos):
    nome = input()
    votos[nome] = votos.get(nome, 0) + 1
maior_quantidade = max(votos.values())
vencedores = []
for nome, quantidade in votos.items():
    if quantidade == maior_quantidade:
        vencedores.append(nome)
if len(vencedores) > 1:
    print("Empate")
else:
    print(f"Vencedor: {vencedores[0]} ({maior_quantidade})")`,
    solucaoComentada: `quantidade_votos = int(input())
votos = {}
for _ in range(quantidade_votos):
    nome = input()
    votos[nome] = votos.get(nome, 0) + 1  # Atualiza o contador do nome.
maior_quantidade = max(votos.values())
vencedores = []
for nome, quantidade in votos.items():
    if quantidade == maior_quantidade:
        vencedores.append(nome)  # Pode haver mais de um nome no topo.
if len(vencedores) > 1:
    print("Empate")
else:
    print(f"Vencedor: {vencedores[0]} ({maior_quantidade})")`,
    conceitos: ["dicionários", "contadores", "values", "items", "empate"],
  },
  {
    id: "dic-dificil-02",
    materiaId: "dicionarios",
    dificuldade: "dificil",
    titulo: "Agrupar por inicial",
    enunciado:
      'Leia um inteiro N e depois N palavras, cada uma em uma chamada de input(). Agrupe-as em um dicionário de listas pela primeira letra: a chave deve ser a letra em minúscula e a palavra deve ser guardada como foi digitada. Imprima uma linha por letra na ordem da primeira aparição, no formato "letra: [lista]", usando print() para a lista. Exemplo: entradas 4, ana, abacate, bola, arroz; saída: a: [\'ana\', \'abacate\', \'arroz\'] e depois b: [\'bola\'].',
    codigoInicial: "# Agrupe cada palavra na lista da sua inicial minúscula.",
    testes: [
      {
        entradas: ["4", "ana", "abacate", "bola", "arroz"],
        saidaEsperada: "a: ['ana', 'abacate', 'arroz']\nb: ['bola']",
      },
      {
        entradas: ["3", "casa", "Carro", "pé"],
        saidaEsperada: "c: ['casa', 'Carro']\np: ['pé']",
      },
      {
        entradas: ["1", "zebra"],
        saidaEsperada: "z: ['zebra']",
      },
      {
        entradas: ["5", "sol", "lua", "sapo", "lago", "sal"],
        saidaEsperada: "s: ['sol', 'sapo', 'sal']\nl: ['lua', 'lago']",
      },
    ],
    dicas: [
      "Cada chave do dicionário pode apontar para uma lista de palavras.",
      "Use palavra[0].lower() como chave e crie uma lista quando a inicial ainda não existir.",
      "Leia N palavras na ordem, acrescente cada uma à lista da inicial e percorra os grupos para imprimir.",
    ],
    solucaoReferencia: `quantidade = int(input())
grupos = {}
for _ in range(quantidade):
    palavra = input()
    inicial = palavra[0].lower()
    if inicial not in grupos:
        grupos[inicial] = []
    grupos[inicial].append(palavra)
for inicial, palavras in grupos.items():
    print(f"{inicial}: {palavras}")`,
    solucaoComentada: `quantidade = int(input())
grupos = {}
for _ in range(quantidade):
    palavra = input()
    inicial = palavra[0].lower()  # A chave não diferencia maiúsculas.
    if inicial not in grupos:
        grupos[inicial] = []  # Cria a lista na primeira palavra daquela inicial.
    grupos[inicial].append(palavra)  # Mantém a grafia original.
for inicial, palavras in grupos.items():
    print(f"{inicial}: {palavras}")`,
    conceitos: ["dicionários", "listas", "lower", "items", "agrupamento"],
  },
  {
    id: "dic-dificil-03",
    materiaId: "dicionarios",
    dificuldade: "dificil",
    titulo: "Controle de estoque",
    enunciado:
      'Leia comandos, um por linha (uma chamada de input() por comando), até receber "fim". Os comandos têm o formato "add item qtd" para somar uma quantidade inteira ao item ou "rem item qtd" para subtrair. Se o item de uma remoção não existir ou a quantidade for maior que o estoque, imprima "Estoque insuficiente" imediatamente e ignore o comando. Se o estoque chegar a zero, remova a chave. Ao receber "fim", imprima "item: qtd" por linha, na ordem de inserção atual; se o dicionário estiver vazio, imprima "Estoque vazio". Exemplo: entradas "add maçã 5", "add pera 2", "rem maçã 3", "fim"; saída: maçã: 2 e depois pera: 2.',
    codigoInicial: "# Leia comandos até fim e atualize o estoque em um dicionário.",
    testes: [
      {
        entradas: ["add maçã 5", "add pera 2", "rem maçã 3", "fim"],
        saidaEsperada: "maçã: 2\npera: 2",
      },
      {
        entradas: ["add a 1", "rem a 1", "fim"],
        saidaEsperada: "Estoque vazio",
      },
      {
        entradas: ["rem x 1", "fim"],
        saidaEsperada: "Estoque insuficiente\nEstoque vazio",
      },
      {
        entradas: ["add a 2", "add b 1", "add a 3", "rem b 5", "fim"],
        saidaEsperada: "Estoque insuficiente\na: 5\nb: 1",
      },
      {
        entradas: ["add a 1", "add b 1", "rem a 1", "add a 2", "fim"],
        saidaEsperada: "b: 1\na: 2",
      },
    ],
    dicas: [
      "Cada comando pode ser separado em partes com split().",
      'Use while True para ler até "fim" e trate as operações "add" e "rem" separadamente.',
      "Antes de subtrair, valide existência e quantidade; apague a chave quando o resultado for zero.",
    ],
    solucaoReferencia: `estoque = {}
while True:
    partes = input().split()
    if partes[0] == "fim":
        break
    operacao = partes[0]
    item = partes[1]
    quantidade = int(partes[2])
    if operacao == "add":
        estoque[item] = estoque.get(item, 0) + quantidade
    elif item not in estoque or quantidade > estoque[item]:
        print("Estoque insuficiente")
    else:
        estoque[item] -= quantidade
        if estoque[item] == 0:
            del estoque[item]
if not estoque:
    print("Estoque vazio")
else:
    for item, quantidade in estoque.items():
        print(f"{item}: {quantidade}")`,
    solucaoComentada: `estoque = {}
while True:
    partes = input().split()  # Divide o comando em operação, item e quantidade.
    if partes[0] == "fim":
        break
    operacao = partes[0]
    item = partes[1]
    quantidade = int(partes[2])
    if operacao == "add":
        estoque[item] = estoque.get(item, 0) + quantidade
    elif item not in estoque or quantidade > estoque[item]:
        print("Estoque insuficiente")  # O comando inválido não altera o estoque.
    else:
        estoque[item] -= quantidade
        if estoque[item] == 0:
            del estoque[item]  # Remover e reinserir muda a posição de inserção.
if not estoque:
    print("Estoque vazio")
else:
    for item, quantidade in estoque.items():
        print(f"{item}: {quantidade}")`,
    conceitos: ["dicionários", "while", "split", "del", "ordem de inserção"],
  },
  {
    id: "dic-dificil-04",
    materiaId: "dicionarios",
    dificuldade: "dificil",
    titulo: "Idades por setor",
    enunciado:
      'O dicionário fixo setores é {"Setor A": [22, 26, 30, 30, 35, 38, 40, 56, 57, 65], "Setor B": [22, 24, 26, 33, 41, 49, 50, 54, 60, 64], "Setor C": [23, 26, 26, 29, 34, 35, 36, 41, 52, 56], "Setor D": [19, 20, 25, 27, 34, 39, 42, 44, 50, 65]}. Leia o nome do setor e depois uma idade de corte inteira, cada uma em uma chamada de input(). Se o setor não existir, imprima "Setor inexistente". Caso contrário, imprima 3 linhas: "Média: X.XX", "Maior idade: N" e "Acima de C: K", em que K conta idades estritamente maiores que C. Exemplo: entradas Setor A e 30; saída: Média: 39.90, Maior idade: 65 e Acima de 30: 6.',
    codigoInicial: "# Consulte o setor e calcule as estatísticas das idades.",
    testes: [
      {
        entradas: ["Setor A", "30"],
        saidaEsperada:
          "Média: 39.90\nMaior idade: 65\nAcima de 30: 6",
      },
      {
        entradas: ["Setor B", "50"],
        saidaEsperada:
          "Média: 42.30\nMaior idade: 64\nAcima de 50: 3",
      },
      {
        entradas: ["Setor C", "100"],
        saidaEsperada:
          "Média: 35.80\nMaior idade: 56\nAcima de 100: 0",
      },
      {
        entradas: ["Setor D", "0"],
        saidaEsperada:
          "Média: 36.50\nMaior idade: 65\nAcima de 0: 10",
      },
      {
        entradas: ["Setor Z", "10"],
        saidaEsperada: "Setor inexistente",
      },
    ],
    dicas: [
      "A média, o máximo e a quantidade acima de um limite podem ser calculados a partir da lista de idades.",
      "Verifique primeiro se a chave do setor existe no dicionário.",
      "Use sum()/len(), max() e um contador com comparação estrita `idade > corte`.",
    ],
    solucaoReferencia: `setores = {
    "Setor A": [22, 26, 30, 30, 35, 38, 40, 56, 57, 65],
    "Setor B": [22, 24, 26, 33, 41, 49, 50, 54, 60, 64],
    "Setor C": [23, 26, 26, 29, 34, 35, 36, 41, 52, 56],
    "Setor D": [19, 20, 25, 27, 34, 39, 42, 44, 50, 65],
}
setor = input()
corte = int(input())
if setor not in setores:
    print("Setor inexistente")
else:
    idades = setores[setor]
    media = sum(idades) / len(idades)
    acima = 0
    for idade in idades:
        if idade > corte:
            acima += 1
    print(f"Média: {media:.2f}")
    print(f"Maior idade: {max(idades)}")
    print(f"Acima de {corte}: {acima}")`,
    solucaoComentada: `setores = {
    "Setor A": [22, 26, 30, 30, 35, 38, 40, 56, 57, 65],
    "Setor B": [22, 24, 26, 33, 41, 49, 50, 54, 60, 64],
    "Setor C": [23, 26, 26, 29, 34, 35, 36, 41, 52, 56],
    "Setor D": [19, 20, 25, 27, 34, 39, 42, 44, 50, 65],
}
setor = input()
corte = int(input())
if setor not in setores:
    print("Setor inexistente")
else:
    idades = setores[setor]
    media = sum(idades) / len(idades)
    acima = 0
    for idade in idades:
        if idade > corte:  # A idade igual ao corte não é contada.
            acima += 1
    print(f"Média: {media:.2f}")
    print(f"Maior idade: {max(idades)}")
    print(f"Acima de {corte}: {acima}")`,
    conceitos: ["dicionários", "listas", "sum", "max", "comparação"],
  },
  {
    id: "dic-dificil-05",
    materiaId: "dicionarios",
    dificuldade: "dificil",
    titulo: "Ranking de alunos",
    enunciado:
      'Leia um inteiro N e, para cada aluno, leia 4 entradas em chamadas separadas de input(): nome, nota1, nota2 e nota3; as notas são float e os nomes são distintos. Guarde nome→média em um dicionário e imprima o ranking decrescente de média, no formato "P. Nome: M.MM", com posição e média com duas casas. Empates mantêm a ordem de leitura. Exemplo: entradas 3, Ana, 8, 7, 9, Bia, 10, 10, 10, Caio, 5, 6, 7; saída: 1. Bia: 10.00, 2. Ana: 8.00, 3. Caio: 6.00.',
    codigoInicial: "# Calcule a média de cada aluno e monte o ranking decrescente.",
    testes: [
      {
        entradas: [
          "3",
          "Ana",
          "8",
          "7",
          "9",
          "Bia",
          "10",
          "10",
          "10",
          "Caio",
          "5",
          "6",
          "7",
        ],
        saidaEsperada:
          "1. Bia: 10.00\n2. Ana: 8.00\n3. Caio: 6.00",
      },
      {
        entradas: ["2", "Lia", "6", "6", "6", "Dan", "6", "6", "6"],
        saidaEsperada: "1. Lia: 6.00\n2. Dan: 6.00",
      },
      {
        entradas: ["1", "Zé", "0", "0", "0"],
        saidaEsperada: "1. Zé: 0.00",
      },
      {
        entradas: [
          "4",
          "A",
          "9",
          "9",
          "9",
          "B",
          "7",
          "8",
          "9",
          "C",
          "9",
          "9",
          "9",
          "D",
          "1",
          "2",
          "3",
        ],
        saidaEsperada:
          "1. A: 9.00\n2. C: 9.00\n3. B: 8.00\n4. D: 2.00",
      },
    ],
    dicas: [
      "Guarde a média de cada aluno usando o nome como chave.",
      "Calcule a soma das três notas dividida por 3; depois ordene os pares do dicionário pelo valor.",
      "Use sorted() com `key` baseado na média e `reverse=True`; a ordenação estável mantém os empates na ordem de inserção.",
    ],
    solucaoReferencia: `quantidade = int(input())
medias = {}
for _ in range(quantidade):
    nome = input()
    nota1 = float(input())
    nota2 = float(input())
    nota3 = float(input())
    medias[nome] = (nota1 + nota2 + nota3) / 3
ranking = sorted(medias.items(), key=lambda item: item[1], reverse=True)
for posicao, (nome, media) in enumerate(ranking, start=1):
    print(f"{posicao}. {nome}: {media:.2f}")`,
    solucaoComentada: `quantidade = int(input())
medias = {}
for _ in range(quantidade):
    nome = input()
    nota1 = float(input())
    nota2 = float(input())
    nota3 = float(input())
    medias[nome] = (nota1 + nota2 + nota3) / 3
ranking = sorted(
    medias.items(),
    key=lambda item: item[1],  # Usa a média como chave de ordenação.
    reverse=True,
)
for posicao, (nome, media) in enumerate(ranking, start=1):
    print(f"{posicao}. {nome}: {media:.2f}")`,
    conceitos: ["dicionários", "sorted", "lambda", "ordenação estável", "média"],
  },
];
