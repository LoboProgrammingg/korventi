---
slug: custo-de-ia-por-processo
title: "Por que a conta de IA sobe mesmo com o token mais barato"
author: "Matheus Lobo Camara"
authorRole: "CTO e Software Engineer — Korventi Technologies"
---

# Por que a conta de IA sobe mesmo com o token mais barato

**Por Matheus Lobo Camara — CTO e Software Engineer da Korventi Technologies**

## Resposta rápida

O preço por token cai rápido, mas cada tarefa passou a gastar muito mais tokens. Agentes fazem várias chamadas por tarefa, carregam contexto longo e usam modelos de raciocínio que cobram pelo que "pensam". O Gartner estima que agentes consomem de 5 a 30 vezes mais tokens por tarefa do que um chatbot comum. Por isso a métrica que importa não é preço por token, é custo por processo concluído: quanto custou, de ponta a ponta, cada pedido processado, cada contrato revisado, cada atendimento resolvido. E esse número dá para reduzir com cache, processamento em lote e o modelo certo para cada etapa.

## O paradoxo, com números

Os dois lados da história são verdadeiros ao mesmo tempo.

Do lado do preço, a Epoch AI calculou em setembro de 2026 que o preço para um mesmo nível de desempenho cai cerca de 13 vezes por ano. Em 2024, a a16z já falava em queda de 10 vezes por ano para um LLM de desempenho equivalente. O Gartner prevê que rodar um modelo de 1 trilhão de parâmetros vai custar mais de 90% menos em 2030 do que em 2025.

Do lado da conta, o mesmo Gartner publicou em agosto de 2026 a previsão de que o custo de inferência por fluxo agêntico vai subir mais de cinco vezes até 2028. Repara bem: o preço por unidade cai, o custo por fluxo sobe. As duas previsões são da mesma casa e não se contradizem.

E o gasto total acompanha. A Menlo Ventures estimou que empresas gastaram 37 bilhões de dólares com IA generativa em 2025. A pesquisa State of FinOps 2026 mostrou que 98% das equipes de FinOps já gerenciam gasto com IA, contra 31% dois anos antes.

## Para onde vão os tokens

Quando a gente olha a fatura de perto, o aumento quase sempre vem de quatro lugares.

### O agente faz muitas chamadas

Um chatbot recebe uma pergunta e devolve uma resposta. Um agente planeja, chama uma ferramenta, lê o resultado, decide o próximo passo, chama outra ferramenta, revisa. Cada volta é uma chamada nova ao modelo, e cada chamada reenvia boa parte do histórico. É daí que vem o multiplicador de 5 a 30 vezes que o Gartner cita. Atenção: é multiplicador de tokens, não de custo direto, porque o preço por token varia entre modelos.

<!-- DIAGRAMA 1: tokens -->

### O raciocínio é cobrado

Modelos de raciocínio geram tokens internos antes da resposta. A documentação da OpenAI é explícita: esses tokens são cobrados como saída e ocupam espaço na janela de contexto, mesmo que você nunca os veja. A recomendação deles é reservar pelo menos 25 mil tokens para raciocínio e resposta. Saída costuma ser a parte mais cara da tabela.

### O contexto cresce

Documento inteiro no prompt, histórico de conversa inteiro, todas as ferramentas descritas em toda chamada. Em alguns modelos, passar de um certo tamanho de contexto muda a faixa de preço.

### O mesmo texto pode virar mais tokens

Esse pouca gente percebe. A Anthropic avisa na própria página de preços que os modelos dela a partir da versão 4.7 usam um tokenizador que gera cerca de 30% mais tokens para o mesmo texto. Ou seja, comparar só o preço por milhão de tokens entre modelos pode enganar. O que vale é quanto custa processar o seu documento real.

## A métrica certa: custo por processo concluído

Preço por token é número do fornecedor. Para a empresa, o que interessa é quanto custa cada unidade de trabalho que o processo entrega.

A conta é simples de montar:

> custo por processo = (tokens de entrada × preço + tokens de saída × preço + infraestrutura + revisão humana) ÷ processos concluídos com sucesso

<!-- DIAGRAMA 2: custo por processo -->

Os dois detalhes que mudam tudo estão nas pontas. Em cima, a revisão humana entra na conta, porque um agente que erra muito empurra trabalho para alguém. Embaixo, só conta o que foi concluído com sucesso. Tentativa que falhou e precisou ser refeita é custo sem entrega.

Um exemplo hipotético, para mostrar a lógica: uma triagem de documentos gasta, somando todas as chamadas, o equivalente a R$ 0,40 em modelo por documento. Parece barato. Mas se 20% precisam ser refeitos e outros 15% passam por revisão humana de três minutos, o custo real por documento concluído fica bem acima disso. É esse número que você compara com o custo do processo manual. E é esse número que você acompanha mês a mês.

Para chegar nele, o sistema precisa registrar tokens e custo por execução, ligados ao identificador do processo de negócio. Sem isso, você só tem a fatura do mês, que não diz qual fluxo está caro.

## Como baixar a conta sem piorar o resultado

As alavancas abaixo estão documentadas nas páginas oficiais dos fornecedores. Preço muda, então confira na hora de decidir.

### Processamento em lote

Anthropic, OpenAI e Google dão 50% de desconto para requisições em lote, que não precisam de resposta imediata. A Anthropic informa que a maioria dos lotes termina em menos de uma hora. Classificação de documentos da noite, resumo de atendimentos do dia, enriquecimento de cadastro: tudo isso cabe em lote.

### Cache de prompt

Se toda chamada começa com as mesmas instruções e o mesmo documento de referência, o cache evita pagar preço cheio por isso toda vez. Na Anthropic, ler do cache custa 10% do preço normal de entrada. Escrever no cache custa um pouco mais na primeira vez, então funciona para conteúdo que se repete. E o desconto de lote soma com o de cache.

### Modelo certo para cada etapa

Nem toda etapa precisa do modelo mais caro. A própria Anthropic recomenda o menor modelo para tarefas simples, o intermediário para a maioria do trabalho em produção e o maior só para raciocínio complexo. Num fluxo com cinco etapas, normalmente só uma ou duas precisam do modelo grande.

### Menos voltas, menos contexto

Limite o número de passos do agente, resuma o histórico em vez de reenviar tudo, entregue só as ferramentas que a etapa usa. E se uma regra pode ser escrita em código, escreva em código. Validação de formato não precisa de modelo nenhum.

## O que eu levaria para a próxima reunião de orçamento

Pergunte ao time duas coisas. Quanto custa, hoje, cada processo que a IA executa, já contando refações e revisão humana. E quanto custava fazer o mesmo sem IA. Se ninguém souber responder, o primeiro investimento não é em modelo melhor, é em medir.

A SailPoint previu, em novembro de 2026, que CIOs e CFOs vão parar de financiar agentes sem retorno mensurável. Concordo, e acho bom que seja assim. IA que se paga mostra o número.

## Fontes primárias e referências oficiais

- Epoch AI, The plunging price of thought (22/09/2026): https://epoch.ai/publications/the-plunging-price-of-thought
- Epoch AI, AI inference price trends (12/03/2025): https://epoch.ai/data-insights/ai-inference-price-trends
- a16z, LLMflation (12/11/2024): https://a16z.com/llmflation-llm-inference-cost/
- Gartner, custo de inferência por fluxo agêntico (17/08/2026): https://www.gartner.com/en/newsroom/press-releases/2026-08-17-gartner-predicts-ai-inference-costs-per-agentic-workflow-will-increase-more-than-fivefold-through-2028
- Gartner, inferência em LLM de 1 trilhão de parâmetros (25/03/2026): https://www.gartner.com/en/newsroom/press-releases/2026-03-25-gartner-predicts-that-by-2030-performing-inference-on-an-llm-with-1-trillion-parameters-will-cost-genai-providers-over-90-percent-less-than-in-2025
- Gartner, Agentic AI's next hurdle is cost: https://www.gartner.com/en/articles/agentic-ai-next-hurdle-is-cost
- Menlo Ventures, 2025: The State of Generative AI in the Enterprise: https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/
- Linux Foundation, State of FinOps 2026 (19/02/2026): https://www.linuxfoundation.org/press/state-of-finops-survey-ai-value-and-skills-top-priorities-as-finops-matures-across-technology-value-98-manage-ai-90-saas-64-licensing-48-data-center-1
- OpenAI, guia de modelos de raciocínio: https://developers.openai.com/api/docs/guides/reasoning
- OpenAI, preços da API: https://developers.openai.com/api/docs/pricing
- Anthropic, preços: https://platform.claude.com/docs/en/about-claude/pricing
- Anthropic, processamento em lote: https://platform.claude.com/docs/en/build-with-claude/batch-processing
- Anthropic, prompt caching: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- Google AI Studio, preços: https://aistudio.google.com/docs/pricing
