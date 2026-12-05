---
number: "06"
slug: "ddd-domain-driven-design-arquitetura-e-software"
title: "Domain-Driven Design (DDD): como estruturar softwares complexos a partir do negócio"
seo_title: "Domain-Driven Design (DDD): o que é e como aplicar"
meta_description: "Domain-Driven Design (DDD) de Eric Evans na prática: Linguagem Ubíqua, Contextos Delimitados, Agregados, Entidades e Arquitetura em Camadas, com exemplos."
excerpt: "Entenda o Domain-Driven Design de Eric Evans: Linguagem Ubíqua, Bounded Contexts, Agregados, Entidades e Arquitetura em Camadas, e quando vale a pena aplicá-lo."
focus_keyword: "Domain-Driven Design"
secondary_keywords:
  - "DDD Eric Evans"
  - "Linguagem Ubíqua"
  - "Bounded Context"
  - "Agregados e Entidades"
  - "arquitetura de software"
  - "modelagem de domínio"
category: "Engenharia"
author: "Matheus Lobo Camara"
author_title: "CTO e Software Engineer"
published_at: "2026-08-03"
updated_at: "2026-08-03"
hero_alt: "Esquema geométrico em fundo escuro com anéis concêntricos e nós em cobre representando a modelagem de domínio com Domain-Driven Design"
---

# Domain-Driven Design (DDD): como estruturar softwares complexos a partir do negócio

**Por Matheus Lobo Camara — CTO e Software Engineer da Korventi Technologies**

## Resposta rápida

Domain-Driven Design (DDD) é uma abordagem de Eric Evans em que o código nasce do modelo do negócio, construído junto com especialistas da área. Para estruturar um software complexo, defina Contextos Delimitados, adote uma Linguagem Ubíqua, modele Entidades, Objetos de Valor e Agregados e isole o domínio da infraestrutura em camadas.

## Resumo executivo

- O foco é a complexidade do domínio: o DDD tende a compensar em softwares com regras de negócio intrinsecamente complexas. Para CRUDs simples, traz sobre-engenharia.
- Design Estratégico antes do Tático: dividir o sistema em Contextos Delimitados (Bounded Contexts) e unificar o vocabulário com a Linguagem Ubíqua pesa mais do que criar classes de Entidades.
- Linguagem Ubíqua vai além de um glossário: é uma linguagem rigorosa, falada por especialistas e desenvolvedores e expressa em código, nomes de métodos, testes e eventos.
- Contextos Delimitados fixam significados: "Cliente" tem atributos e comportamentos diferentes em Vendas, Logística e Financeiro, e um modelo único para a empresa inteira não se sustenta.
- Agregados definem limites transacionais: são grupos de Entidades e Objetos de Valor modificados como uma única unidade de consistência atômica, protegidos pela Raiz do Agregado (Aggregate Root).
- Repositórios operam apenas sobre Raízes de Agregados: não se cria um repositório para cada tabela do banco.
- Arquitetura em Camadas isola o domínio: o Domínio fica no centro, sem dependência de frameworks, interfaces gráficas ou bancos de dados, e a infraestrutura se acopla a ele por inversão de dependência.

## O que é Domain-Driven Design (DDD)?

Domain-Driven Design é uma abordagem de desenvolvimento em que a estrutura e o código da aplicação são moldados pelas regras, pela terminologia e pelos processos do negócio real, em colaboração contínua com especialistas da área. Foi formalizada por Eric Evans em 2003 e rende mais onde as regras de negócio são complexas.

Evans publicou a abordagem em *Domain-Driven Design: Tackling Complexity in the Heart of Software*. O DDD trata de modelagem e arquitetura do núcleo do negócio; ele não prescreve um padrão de código nem regras para frameworks ORM. Este guia percorre os pilares estratégicos e táticos do DDD clássico, desfaz alguns mitos e mostra como aplicá-lo.

## Qual problema o DDD resolve?

O DDD resolve o descompasso entre a complexidade do negócio e a estrutura do código. Quando o modelo de software não reflete o modelo mental dos especialistas que operam a empresa, cada mudança exige tradução, cada refatoração gera regressão e as regras se espalham pelo sistema.

Em sistemas corporativos de longa vida, esse descompasso costuma pesar mais na degradação do que a escolha do banco de dados ou a sintaxe do framework.

### Complexidade essencial e complexidade acidental

Fred Brooks, no ensaio *No Silver Bullet*, dividiu a complexidade do software em duas categorias:

1. Complexidade acidental: dificuldades decorrentes das ferramentas, linguagens, configurações de servidores e detalhes de infraestrutura.
2. Complexidade essencial: a complexidade inerente ao problema de negócio que o software se propõe a resolver.

É comum que equipes dediquem meses à complexidade acidental, como trocar a biblioteca de UI ou refazer pipelines de build, e deixem a essencial sem cuidado. O resultado é o modelo anêmico ou o monólito de regras confusas, em que regras fiscais, validações de crédito e cálculos de frete se misturam em controladores HTTP.

O DDD direciona a engenharia para a complexidade essencial. Ele defende que o código seja uma projeção direta do modelo de domínio, criado em colaboração contínua entre engenheiros e especialistas de domínio (Domain Experts).

## O que é Design Estratégico no DDD?

Design Estratégico é a etapa em que se define como o negócio se divide em contextos e qual linguagem cada contexto usa, antes de qualquer classe ou tabela. Ele organiza a visão macro: quais áreas existem, onde ficam as fronteiras entre modelos e como a informação flui entre elas.

### O que é a Linguagem Ubíqua (Ubiquitous Language)?

Linguagem Ubíqua é o vocabulário único e rigoroso que especialistas do negócio e desenvolvedores compartilham, e que aparece igual nas conversas, na documentação e no código. Ela vai além de um glossário: cada termo do negócio vira nome de classe, método, teste ou evento.

Se o especialista em logística fala "despachar pedido" e o código contém o método `Order.setStatus(4)`, a linguagem ubíqua foi quebrada. Se a equipe de vendas fala em "proposta aceita" e o banco de dados armazena `is_active = true`, há ruído de tradução.

Algumas regras práticas:

- A linguagem é falada em reuniões, escrita em documentação e codificada em nomes de classes, métodos, variáveis e testes.
- Se um termo muda no negócio, ele muda no código. Se um termo é ambíguo no código, a conversa com o especialista deve esclarecê-lo.
- Jargões puramente técnicos, como `OrderDTOManager` ou `ProcessPayload`, ficam fora do coração do domínio.

### O que é um Bounded Context (Contexto Delimitado)?

Um Bounded Context é a fronteira explícita dentro da qual um modelo de domínio se aplica por inteiro. O mesmo termo, como "Cliente", pode ter atributos e comportamentos diferentes em contextos distintos, como Vendas e Logística, e cada contexto mantém só o que precisa.

Na prática, a palavra "Cliente" muda de significado conforme o departamento:

- No contexto de Vendas, Cliente é um *Lead* com score de crédito, histórico de contatos e perfil de consumo.
- No contexto de Logística, Cliente é um nome e um *Endereço de Entrega* com restrições de horário.
- No contexto Financeiro, Cliente é uma *Razão Social* com CNPJ, limite de crédito e dados de faturamento.

Forçar todos esses atributos em uma única classe `Customer` gera um objeto inchado, cheio de campos nulos e condicionais. Por isso o DDD parte da constatação de que um "Modelo Único de Dados" para a empresa inteira dificilmente se sustenta. Dentro do Bounded Context de Logística, a classe `Cliente` contém apenas o que a logística necessita.

### Como os Bounded Contexts se comunicam? (Context Mapping)

Eles se comunicam por padrões de Mapeamento de Contextos, definidos por Evans: Shared Kernel, Customer-Supplier, Conformist, Anti-Corruption Layer e Open Host Service com Published Language. A escolha depende de quanto cada equipe controla o modelo da outra.

- Shared Kernel (Núcleo Compartilhado): dois contextos compartilham um pequeno subconjunto do modelo e do código. Exige alinhamento constante entre as equipes.
- Customer-Supplier (Cliente-Fornecedor): o contexto fornecedor adapta suas entregas às necessidades do contexto cliente.
- Conformist (Conformista): o contexto cliente aceita o modelo do fornecedor como ele é, sem adaptação.
- Anti-Corruption Layer (ACL, Camada Anticorrupção): uma camada tradutora que isola um contexto moderno de um modelo legado ou externo mal desenhado, para que conceitos poluídos não entrem no domínio limpo.
- Open Host Service / Published Language: o contexto fornecedor oferece um protocolo de integração aberto (como uma API REST bem versionada) e uma linguagem de publicação (como JSON ou Protobuf) para vários consumidores.

[INSERIR DIAGRAMA 01 — “Bounded Contexts e Anti-Corruption Layer”: Três caixas lado a lado com borda contínua, Vendas, Logística e Financeiro, cada uma com uma etiqueta interna sobre Cliente: Lead com score, Endereço de entrega, Razão social e CNPJ. Setas finas ligam Vendas a Logística, rotulada Customer-Supplier, e Vendas a Financeiro, rotulada Published Language. À esquerda, uma caixa tracejada Sistema legado liga-se por seta a uma faixa vertical Anti-Corruption Layer, que entrega à caixa Vendas um modelo já traduzido. Legenda: linha contínua é fronteira de contexto, linha tracejada é modelo externo.]

## O que é Design Tático no DDD?

Design Tático é o conjunto de padrões de modelagem orientada a objetos usados para implementar as regras de negócio dentro de cada Bounded Context. Enquanto o Design Estratégico define os limites, o tático fornece Entidades, Objetos de Valor, Agregados, Repositórios, Serviços de Domínio e Eventos de Domínio.

### Qual a diferença entre Entidade e Objeto de Valor?

Uma Entidade tem identidade única e contínua, que persiste no tempo, como um Usuário ou um Pedido. Um Objeto de Valor é imutável e definido apenas pelos seus atributos, como CPF, e-mail ou endereço, sem identidade própria. Duas Entidades com os mesmos atributos continuam distintas; dois Objetos de Valor iguais são intercambiáveis.

| Critério | Entidade | Objeto de Valor |
|---|---|---|
| Identidade | ID único e contínuo | Nenhuma |
| Igualdade | Pelo ID | Pelos atributos |
| Mutabilidade | Muda de estado e segue a mesma | Imutável; uma alteração gera nova instância |
| Exemplos | Usuário, Pedido | CPF, Email, Endereço, Dinheiro |

### Como modelar uma Entidade?

Defina um identificador único e compare Entidades por ele, nunca pelos atributos. Mesmo que todos os atributos mudem com o tempo, a Entidade continua sendo a mesma por causa do ID. Exemplo: um `Usuario` com ID `usr_9812` segue sendo a mesma entidade depois de alterar nome, e-mail e endereço.

```python
# Exemplo conceitual de Entidade em Python
from dataclasses import dataclass
from uuid import UUID

@dataclass
class Usuario:
    id: UUID
    nome: str
    email: "Email"  # Objeto de Valor

    def alterar_email(self, novo_email: "Email") -> None:
        """Garante a regra de negócio para atualização de e-mail."""
        self.email = novo_email

    def __eq__(self, outro: object) -> bool:
        """Uma Entidade é identificada unicamente pelo seu ID, não por atributos."""
        if not isinstance(outro, Usuario):
            return False
        return self.id == outro.id

    def __hash__(self) -> int:
        return hash(self.id)
```

### Como modelar um Objeto de Valor?

Torne o Objeto de Valor imutável, valide-o na criação e use-o no lugar de tipos primitivos. Como ele não tem identidade, dois Objetos de Valor com os mesmos atributos são considerados idênticos. Exemplos: `CPF`, `Email`, `Endereço` e `Dinheiro` (composto por valor e moeda).

Propriedades fundamentais:

- Imutabilidade: nunca modifique o estado interno. Para alterá-lo, retorne uma nova instância (`frozen=True`).
- Validação na criação: um Value Object não pode existir em estado inválido. Se o valor for inválido, o construtor dispara uma exceção em `__post_init__`.
- Enriquecimento do domínio: tipos expressivos de negócio substituem primitivos como `str` e `float`.

```python
# Exemplo conceitual de Objeto de Valor em Python
from dataclasses import dataclass
from typing import Literal

@dataclass(frozen=True)
class Dinheiro:
    quantia: float
    moeda: Literal["BRL", "USD"] = "BRL"

    def __post_init__(self) -> None:
        # Invariante de negócio: validação na criação do Value Object
        if self.quantia < 0:
            raise ValueError("Quantia monetária não pode ser negativa.")

    def somar(self, outro: "Dinheiro") -> "Dinheiro":
        if self.moeda != outro.moeda:
            raise ValueError(f"Não é possível somar moedas diferentes: {self.moeda} e {outro.moeda}.")
        return Dinheiro(quantia=self.quantia + outro.quantia, moeda=self.moeda)
```

### O que é um Agregado e por que ele importa?

Um Agregado é um conjunto de Entidades e Objetos de Valor tratado como uma única unidade de consistência transacional, com uma Raiz que é o único ponto de acesso externo. Ele define o que muda junto e o que precisa permanecer válido a cada operação. É um dos conceitos centrais do Design Tático e um dos mais mal compreendidos.

Quatro regras orientam o desenho de um Agregado:

1. A Raiz do Agregado (Aggregate Root) é a única Entidade com a qual o mundo externo se comunica diretamente.
2. Objetos de fora do Agregado não mantêm referência direta às Entidades internas; guardam apenas o ID da Raiz.
3. Qualquer alteração no Agregado é salva em uma única transação atômica. Se um `Pedido` tem 5 `Itens`, alterar um item exige carregar o `Pedido`, executar o método no `Pedido` e salvar o `Pedido`.
4. A Raiz garante que nenhuma regra de negócio seja violada durante as mutações (proteção de invariantes).

```python
# Exemplo de Raiz do Agregado protegendo invariantes em Python
from dataclasses import dataclass, field
from typing import List
from uuid import UUID

@dataclass
class ItemPedido:
    produto_id: UUID
    quantidade: int
    preco_unitario: Dinheiro

@dataclass
class Pedido:
    id: UUID
    cliente_id: UUID
    itens: List[ItemPedido] = field(default_factory=list)
    status: str = "RASCUNHO"

    def adicionar_item(self, produto_id: UUID, quantidade: int, preco: Dinheiro) -> None:
        """Protege as invariantes do Agregado durante mutações."""
        if self.status != "RASCUNHO":
            raise ValueError("Não é possível alterar um pedido já finalizado.")
        if quantidade <= 0:
            raise ValueError("A quantidade do item deve ser maior que zero.")
            
        self.itens.append(ItemPedido(produto_id, quantidade, preco))

    @property
    def valor_total(self) -> Dinheiro:
        if not self.itens:
            return Dinheiro(quantia=0.0)
        moeda = self.itens[0].preco_unitario.moeda
        total = sum(item.preco_unitario.quantia * item.quantidade for item in self.itens)
        return Dinheiro(quantia=total, moeda=moeda)
```

[INSERIR DIAGRAMA 02 — “Agregado Pedido e suas invariantes”: Uma moldura grande tracejada rotulada Agregado Pedido contém a caixa Pedido (Raiz) no topo e duas caixas ItemPedido abaixo, ligadas à Raiz, com uma etiqueta Dinheiro (Objeto de Valor) em cada item. Fora da moldura, à esquerda, a caixa Serviço de aplicação tem uma seta cheia até a Raiz, rotulada adicionar_item, e uma seta cruzada com X até ItemPedido, rotulada Acesso direto proibido. À direita, a caixa Cliente (outro Agregado) aponta com seta tracejada para a Raiz, rotulada cliente_id. Abaixo, a caixa PedidoRepository aponta para a moldura com o rótulo Salva em uma transação. Duas anotações presas à Raiz: Pedido finalizado: sem itens e Quantidade maior que zero.]

### O que é um Repositório no DDD?

Um Repositório simula uma coleção em memória de Raízes de Agregado e esconde como elas são armazenadas. Existe um Repositório por Agregado, não por tabela: se `ItemPedido` pertence ao Agregado `Pedido`, não há `ItemPedidoRepository`, apenas `PedidoRepository`, e todo acesso aos itens passa pela Raiz.

```python
# Exemplo de Interface de Repositório em Python usando ABC
from abc import ABC, abstractmethod
from typing import Optional
from uuid import UUID

class PedidoRepository(ABC):
    @abstractmethod
    def buscar_por_id(self, pedido_id: UUID) -> Optional[Pedido]:
        """Recupera a Raiz do Agregado Pedido pelo seu ID único."""
        pass

    @abstractmethod
    def salvar(self, pedido: Pedido) -> None:
        """Persiste atomicamente o estado da Raiz do Agregado Pedido."""
        pass
```

### Quando usar um Serviço de Domínio?

Use um Serviço de Domínio quando uma regra de negócio não pertence naturalmente a uma Entidade ou a um Objeto de Valor, por envolver vários Agregados ou uma transformação sem estado. Ele contém regras puras, como o cálculo de um imposto interestadual complexo.

Não o confunda com o Serviço de Aplicação, que orquestra o fluxo: carrega o repositório, chama o serviço de domínio, salva e envia a notificação.

### Para que servem os Eventos de Domínio?

Eventos de Domínio registram algo relevante que já aconteceu no negócio, como `PedidoPagoEvent` ou `ContaBloqueadaEvent`, e desacoplam Agregados e contextos. Em vez de chamar Logística ou Estoque diretamente, o `Pedido` dispara um `PedidoFaturadoEvent`, e os outros contextos reagem de forma assíncrona.

## Como organizar o sistema em camadas no DDD?

O DDD separa o software em quatro camadas conceituais (Apresentação, Aplicação, Domínio e Infraestrutura) para que o Modelo de Domínio não dependa de tecnologia. O domínio fica no centro, sem dependência de infraestrutura, e as demais camadas se conectam a ele.

1. Camada de Apresentação (UI / API Layer): controladores HTTP, rotas GraphQL, interfaces gráficas. Interpreta requisições externas e formata respostas.
2. Camada de Aplicação (Application Layer): casos de uso. Não contém regras de negócio; orquestra transações, segurança e repositórios.
3. Camada de Domínio (Domain Layer): o coração do software, com Entidades, Value Objects, Serviços de Domínio e interfaces de Repositórios. Zero dependência de infraestrutura.
4. Camada de Infraestrutura (Infrastructure Layer): implementações concretas de bancos de dados (Prisma, TypeORM), clientes HTTP, envio de e-mails e filas.

[INSERIR DIAGRAMA 03 — “Camadas e inversão de dependência”: Quatro faixas horizontais empilhadas, de cima para baixo: Apresentação, Aplicação, Domínio (destacada em cobre) e Infraestrutura. Setas sólidas apontam para dentro: Apresentação para Aplicação e Aplicação para Domínio. Dentro de Domínio fica a caixa da interface PedidoRepository; dentro de Infraestrutura, a caixa PostgresPedidoRepository, ligada à interface por seta tracejada para cima, rotulada implementa. Uma nota lateral ao lado de Domínio diz Domínio sem dependência externa.]

Pelo princípio da Inversão de Dependência (DIP), a Camada de Domínio define a interface do Repositório (por exemplo, `PedidoRepository`) e a Camada de Infraestrutura fornece a implementação concreta (por exemplo, `PostgresPedidoRepository`). O Domínio nunca importa a Infraestrutura.

### Qual a relação entre DDD, Clean Architecture e Arquitetura Hexagonal?

As três compartilham a mesma ideia central: isolar as regras de negócio do mundo externo e dos detalhes de infraestrutura, como bancos de dados, frameworks e interface. O resultado esperado é mais testabilidade e manutenibilidade. O DDD acrescenta a modelagem do próprio domínio, com Linguagem Ubíqua, Agregados e Contextos Delimitados.

## Quando usar DDD e quais armadilhas evitar?

Use DDD quando as regras de negócio forem intrinsecamente complexas, porque é nesse cenário que o custo da modelagem se paga. Em CRUDs e painéis administrativos básicos, o DDD acrescenta complexidade sem retorno. Aplicado sem critério, ele pode paralisar um projeto; as três armadilhas abaixo são as mais comuns.

### Modelo de Domínio Anêmico (Anemic Domain Model)

É o antipadrão em que Entidades são meras estruturas de dados com `getters` e `setters` públicos, sem comportamento, enquanto a lógica fica espalhada em classes como `OrderService`. Martin Fowler descreveu esse antipadrão em 2003. Ele destrói o encapsulamento que o DDD propõe: Entidades devem ter métodos de negócio expressivos, como `pedido.cancelar(motivo)` em vez de `pedido.setStatus("CANCELADO")`.

### Agregados gigantescos

Um Agregado `Empresa` que contenha todos os `Funcionarios`, `Projetos` e `Clientes` tende a gerar contenção de concorrência e carga desnecessária de memória. Vaughn Vernon recomenda Agregados pequenos: cada um deve manter apenas a fronteira de consistência atômica estritamente necessária.

### Dogmatismo para CRUDs simples

Se a aplicação só lê do banco e exibe na tela, sem validações complexas nem transações de negócio, aplicar o DDD por inteiro resulta em dezenas de interfaces e adaptadores sem utilidade. Escolha a ferramenta pelo tamanho do problema.

## Sobre o autor

[Matheus Lobo Camara](/autor/matheus-lobo) é CTO e Software Engineer da Korventi Technologies, empresa de software de Cuiabá-MT. Ele escreve sobre software, arquitetura, produto, inteligência artificial e automação a partir de sistemas reais. Neste artigo, ele apresenta os conceitos do DDD de Eric Evans e indica quando aplicá-los.

## Fontes primárias e referências oficiais

- **EVANS, Eric.** *Domain-Driven Design: Tackling Complexity in the Heart of Software.* Addison-Wesley Professional, 2003.
- **VERNON, Vaughn.** *Implementing Domain-Driven Design.* Addison-Wesley Professional, 2013.
- **FOWLER, Martin.** *Anemic Domain Model.* Refactoring.com, 2003.
- **BROOKS, Frederick P.** *No Silver Bullet — Essence and Accident in Software Engineering.* IEEE Computer, 1987.
