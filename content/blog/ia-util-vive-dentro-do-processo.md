---
slug: ia-util-vive-dentro-do-processo
title: "IA útil vive dentro do processo: como implementar inteligência artificial na empresa"
excerpt: "Guia para escolher um caso de uso real, desenhar dados e controles, avaliar a qualidade e levar a inteligência artificial do piloto à operação com responsabilidade."
seoTitle: "Como implementar inteligência artificial na empresa"
metaDescription: "Como implementar inteligência artificial na empresa: caso de uso, dados, arquitetura, supervisão humana, LGPD, segurança, avaliação e passagem à produção."
keywords:
  - inteligência artificial nas empresas
  - como implementar inteligência artificial
  - automação com IA
  - projeto de IA
  - IA generativa nas empresas
  - governança de IA
author: "Matheus Lobo Camara"
authorRole: "CTO e Software Engineer — Korventi Technologies"
---

# IA útil vive dentro do processo: como implementar inteligência artificial na empresa

**Por Matheus Lobo Camara — CTO e Software Engineer da Korventi Technologies**

## Resposta rápida

Implementar IA na empresa começa por uma fricção real do processo, não pela ferramenta. Defina um caso de uso estreito, conheça os dados, valide as saídas com regras, coloque uma pessoa com autoridade onde o impacto for alto e avalie em dados representativos. Só então rode um piloto controlado, com critério explícito para avançar, corrigir ou parar.

## Resumo executivo

Uma demonstração de inteligência artificial impressiona em minutos. A produção tem dados incompletos, permissões, linguagem ambígua, exceções, custo, tempo de resposta e consequências quando uma saída está errada. Por isso a pergunta decisiva não é "onde podemos colocar IA?". É "qual fricção real exige interpretação ou previsão, e como vamos controlar o resultado?".

IA útil não vive isolada em uma caixa de conversa. Ela ocupa um lugar definido em um processo: recebe informações autorizadas, executa uma tarefa limitada, mostra incerteza quando necessário, entrega o resultado à pessoa ou ao sistema correto e gera sinais para avaliação. O valor aparece quando essa composição reduz esforço, melhora uma decisão ou torna o conhecimento acessível sem criar um risco maior que o problema original.

Uma implementação responsável segue dez decisões:

1. Começar pela fricção, observando espera, repetição, volume de informação e decisões inconsistentes.
2. Separar IA de automação determinística, usando regras quando a resposta correta pode ser escrita.
3. Delimitar o caso de uso: usuário, entrada, saída, ação permitida e falha tolerável.
4. Conhecer os dados: origem, qualidade, finalidade, permissão, retenção e representatividade.
5. Desenhar o sistema completo, e não só o modelo: integrações, recuperação de contexto, validação, observabilidade e contingência.
6. Posicionar a supervisão humana de acordo com impacto, incerteza e reversibilidade.
7. Aplicar segurança e privacidade desde o desenho, com acesso mínimo e limites técnicos às ações.
8. Avaliar em dados representativos, combinando qualidade, segurança, operação, experiência e custo.
9. Executar um piloto controlado, com critério explícito para avançar, corrigir ou parar.
10. Monitorar continuamente, porque dados, comportamento, fornecedores e o próprio processo mudam.

## Onde a IA realmente ajuda em um processo?

A IA ajuda onde existe fricção real que exige interpretação, e a forma de achá-la é observar o processo atual, não procurar uma vitrine para a tecnologia. Observe as pessoas trabalhando e procure situações com:

- leitura ou classificação de grande volume de conteúdo não estruturado;
- procura repetida por informações espalhadas;
- elaboração inicial de textos que passam por revisão;
- previsão ou priorização com base em muitos sinais;
- variação de linguagem para uma intenção parecida;
- espera causada por triagem manual;
- decisões assistidas que ganham com evidência organizada.

Nem toda fricção merece IA. Às vezes o formulário coleta dados ruins, duas áreas duplicam a mesma aprovação ou uma integração resolveria o problema com mais previsibilidade. Automatizar um processo mal definido só executa o desperdício mais rápido.

Exemplo hipotético: uma equipe recebe documentos em formatos variados e precisa localizar campos específicos antes de cadastrar uma solicitação. A hipótese não deve ser "um modelo fará tudo". Pode ser "uma extração assistida prepara os campos e destaca os de baixa confiança para revisão, reduzindo a digitação sem autorizar cadastro incorreto". Essa formulação mostra o lugar da IA, a pessoa responsável e o limite da automação.

## Quando usar regras, aprendizado de máquina ou IA generativa?

Use regras quando a resposta correta pode ser descrita de forma estável, aprendizado de máquina quando há padrão histórico verificável e IA generativa quando a tarefa envolve interpretar ou produzir linguagem. Validação de formato, cálculo tributário já modelado, controle de permissão e transição obrigatória de status não devem depender da criatividade de um modelo de linguagem.

| Abordagem | Quando faz sentido | Exemplos de tarefa |
|---|---|---|
| Automação determinística | Entradas, regras e resultados corretos são estáveis e testáveis | Validação de formato, permissões, transições de status |
| Aprendizado de máquina tradicional | Há dados históricos adequados e uma variável de resultado verificável | Classificação, previsão, detecção de padrões |
| IA generativa | A tarefa exige interpretar ou gerar linguagem com várias respostas aceitáveis | Resumir, extrair, transformar formatos, busca semântica |

Nenhuma dessas categorias elimina a necessidade de regras ao redor. Para decidir, use estas perguntas:

- A regra pode ser escrita e testada sem ambiguidade? Prefira código determinístico.
- A saída é uma previsão sobre padrão histórico? Avalie um modelo preditivo e a validade dos dados.
- A tarefa exige interpretar ou gerar linguagem? Um modelo generativo pode ser candidato.
- O erro pode causar dano relevante ou ação irreversível? Reduza a autonomia e exija controle independente.
- Não existe forma confiável de avaliar a saída? Então o caso ainda não está pronto para produção.

## O que escrever no contrato do caso de uso?

O contrato do caso de uso é uma página que define o que a IA faz, com quais dados e até onde pode agir. Escreva-a antes de escolher fornecedor ou modelo. Ela deve conter:

- usuário e objetivo;
- evento que inicia a tarefa;
- entradas permitidas e sua origem;
- saída esperada e formato;
- ação que poderá ser executada;
- sistemas e dados acessíveis;
- erros previsíveis e seu impacto;
- quando recusar, pedir esclarecimento ou escalar;
- métrica de qualidade e contramétrica;
- responsável pelo processo e pelo risco.

O contrato impede que um assistente restrito vire, sem ninguém notar, um agente com acesso amplo. Ele também orienta a avaliação: se a finalidade é extrair campos, a fluência do texto importa menos que a exatidão por campo, a cobertura, a capacidade de abstenção e o tempo poupado na revisão.

[INSERIR DIAGRAMA 01 — “IA dentro do processo”: fluxo da esquerda para a direita, em duas fileiras, com sete caixas ligadas por setas: “Dados autorizados”, “Preparação e contexto”, “Modelo”, “Validação por regras”, “Revisão humana” (losango, com a nota “quando aplicável”), “Ação no sistema” e “Telemetria”. Uma seta de retorno sai de “Telemetria” e volta a “Preparação e contexto”, com o rótulo “Aprendizagem”. Uma faixa tracejada envolve todo o fluxo, com o rótulo “Segurança, identidade, governança”.]

### Começar com um chatbot é a opção mais simples?

Não necessariamente. A interface parece simples, mas perguntas abertas ampliam o escopo, as fontes e os tipos de falha. Um caso estreito, como classificar uma solicitação, extrair campos ou preparar um rascunho específico, costuma ser mais fácil de avaliar e controlar.

A escolha deve vir do processo, e não da interface.

## Que dados a IA pode usar e quais cuidados eles exigem?

A IA só deve usar dados com origem, finalidade e permissão conhecidas, porque um modelo não corrige informação inconsistente. Antes do protótipo, faça um inventário dos dados usados em entrada, contexto, avaliação e logs:

- origem e responsável;
- finalidade original e finalidade pretendida;
- categorias de dados, inclusive pessoais ou sensíveis;
- base legal e regras contratuais, quando aplicáveis;
- qualidade, atualização, duplicidade e lacunas;
- grupos ou situações sub-representados;
- pessoas e serviços autorizados;
- localização, retenção e descarte;
- possibilidade de envio a fornecedores e condições de uso pelo provedor.

Em soluções de recuperação de conhecimento, conhecidas como RAG, o modelo recebe trechos encontrados em uma base autorizada.

### O RAG elimina alucinações?

Não. Recuperar documentos fornece contexto e permite citações, mas busca, fonte e geração ainda podem falhar. Por isso é preciso avaliar a recuperação e a resposta separadamente, mostrar as fontes quando relevante e definir quando o sistema deve se abster ou pedir revisão.

Uma recuperação ruim entrega contexto errado, um documento desatualizado gera resposta desatualizada e a falta de filtro pode atravessar permissões. A autorização deve ser aplicada antes da recuperação, e não pedida ao modelo por uma instrução em texto.

## Como desenhar a arquitetura de uma solução de IA?

Desenhe a arquitetura como um sistema completo, no qual o modelo é só um componente. A aplicação inclui identidade, interface, orquestração, fontes, ferramentas, regras, pessoas e operação. Uma arquitetura mínima tem nove peças:

1. Canal de entrada, que informa capacidades, limites e tratamento de dados.
2. Identidade e autorização, que definem o que cada usuário pode consultar ou executar.
3. Preparação, que valida o formato, remove conteúdo indevido e monta o contexto.
4. Modelo, escolhido por qualidade, latência, custo, contrato e requisitos de dados.
5. Recuperação e ferramentas, limitadas por escopo e credenciais específicas.
6. Validação de saída, com schema, regras de negócio, filtros e checagens externas.
7. Roteamento, que envia casos de baixa confiança ou alto impacto para uma pessoa.
8. Telemetria, que registra versão, latência, custo, decisão e feedback sem expor dados desnecessários.
9. Contingência, que permite degradação segura ou retorno ao processo manual.

Modelos e prompts não são controles de acesso. Uma resposta dizendo "não posso" não substitui a autorização no banco, na API ou na ferramenta. A saída estruturada também deve ser validada como qualquer entrada não confiável antes de chegar a outro sistema.

## Qual o papel da supervisão humana (human-in-the-loop)?

A supervisão humana só funciona quando a pessoa tem evidência, tempo e autoridade para discordar. Colocar alguém no fluxo não garante supervisão. Se a pessoa recebe dezenas de sugestões sem contexto, tem poucos segundos para decidir e é incentivada a só confirmar, o controle é decorativo.

Defina a participação humana em três momentos:

- antes da saída, estabelecendo política, fontes, limites e exemplos de avaliação;
- durante a operação, revisando exceções, decisões de maior impacto ou baixa confiança;
- depois, analisando incidentes, contestações, deriva e necessidade de alterar o sistema.

A interface deve mostrar informação suficiente para uma revisão independente: dados de origem relevantes, a incerteza de forma compreensível, a regra acionada, a ação proposta e a consequência. O revisor precisa poder editar, rejeitar, encaminhar e registrar o motivo. Também deve existir a capacidade real de interromper a automação.

Volume excessivo de sugestões e uma interface que induz à confirmação podem transformar a revisão em aprovação automática. Teste o desenho com os próprios revisores antes de confiar nele.

Escolha a autonomia pelo impacto. Conteúdo interno reversível pode receber revisão por amostragem. Uma recomendação que afeta direitos, dinheiro, segurança ou acesso pede análise mais rigorosa e orientação especializada. Os Princípios de IA da [OCDE](https://www.oecd.org/en/topics/ai-principles.html), atualizados em 2024, incluem agência e supervisão humanas, transparência, robustez, segurança e responsabilização entre as salvaguardas apropriadas ao contexto.

[INSERIR DIAGRAMA 02 — “Escada de autonomia”: cinco degraus ascendentes, da esquerda para a direita: “Sugestão”, “Rascunho editável”, “Ação após aprovação”, “Ação limitada auditada” e “Autonomia ampliada”. Dois eixos laterais indicam “Impacto da falha” e “Reversibilidade”. Uma seta diagonal ao lado da escada vai de “Mais supervisão” (impacto alto, pouco reversível) até “Menos supervisão” (impacto baixo, reversível). Um ícone de botão de parada, com o rótulo “Interromper a qualquer momento”, aparece em todos os degraus.]

## Como tratar segurança, LGPD e governança em projetos de IA?

Trate segurança, privacidade e governança como parte do desenho desde o início, e não como anexos no fim do projeto. O [NIST AI Risk Management Framework](https://airc.nist.gov/airmf-resources/airmf/) organiza a gestão de riscos em quatro funções contínuas: Govern, Map, Measure e Manage. Na prática, isso significa estabelecer responsabilidades, compreender o contexto e as pessoas afetadas, medir comportamento e riscos, e priorizar respostas durante todo o ciclo de vida. A governança atravessa as outras funções, em vez de ser uma aprovação no final.

Aplicações generativas têm ameaças próprias. O [OWASP Top 10 para aplicações com LLMs de 2025](https://genai.owasp.org/llm-top-10/) destaca riscos como prompt injection, divulgação de informação sensível, tratamento impróprio de saídas e agência excessiva. Entre os controles importantes estão:

- privilégio mínimo para modelos, ferramentas e usuários;
- isolamento entre instruções, dados externos e comandos executáveis;
- validação determinística antes de qualquer ação;
- allowlists de operações e limites de volume, custo e frequência;
- nenhum segredo em prompt ou em contexto recuperável;
- filtragem por permissão na origem dos dados;
- testes adversariais e monitoramento de padrões anômalos;
- aprovação humana para ações sensíveis e mecanismo de desligamento.

No Brasil, o uso de dados pessoais deve seguir a [Lei Geral de Proteção de Dados, Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm). Para o desenho, pesam os princípios de finalidade, adequação, necessidade, qualidade, transparência, segurança, prevenção, não discriminação e responsabilização. A empresa deve identificar o seu papel e o dos fornecedores, manter registros quando aplicável, definir instruções ao operador e adotar medidas técnicas e administrativas de proteção.

O artigo 20 da LGPD prevê o direito de solicitar a revisão de decisões tomadas unicamente com base em tratamento automatizado que afetem os interesses do titular, além de informações claras sobre critérios e procedimentos, respeitados os segredos comercial e industrial. O tema pede análise jurídica contextual, e um botão genérico de "revisão" não basta. É preciso saber quais decisões o sistema apoia, como explicar o fluxo e quem consegue reavaliá-las.

### Posso enviar dados pessoais ou internos a um modelo externo?

Depende de finalidade, base legal, necessidade, contrato, configuração, transferência, retenção, segurança e regras do setor. Não presuma que um plano corporativo resolve todas as obrigações. Faça o inventário dos dados e envolva privacidade, jurídico, segurança e a área dona do processo antes de qualquer envio.

Consulte também os guias da [Autoridade Nacional de Proteção de Dados](https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes), inclusive os de agentes de tratamento e segurança da informação. Os contratos com provedores devem cobrir, conforme o caso, finalidade, localização, retenção, suboperadores, uso das entradas para treinamento, exclusão, incidentes e evidências de controle.

## Como avaliar uma solução de IA?

Avalie a tarefa que a IA executa, e não a eloquência do modelo, porque uma resposta convincente pode estar errada. A avaliação parte dos critérios definidos no contrato do caso de uso e de exemplos representativos. O [programa TEVV do NIST](https://www.nist.gov/ai-test-evaluation-validation-and-verification-tevv) enfatiza que as medições dependem do contexto e podem abranger exatidão, robustez, viés, interpretabilidade, transparência, privacidade, confiabilidade, segurança e safety.

Organize a avaliação em camadas:

| Camada | O que verificar |
|---|---|
| Qualidade da tarefa | Exatidão, cobertura, aderência à fonte, formato e abstenção correta |
| Segurança | Vazamento, prompt injection, ações fora do escopo, separação de permissões |
| Equidade | Diferenças de desempenho entre grupos ou tipos de caso relevantes |
| Experiência | Compreensão, utilidade, esforço de revisão, capacidade de contestar |
| Operação | Latência, disponibilidade, erros de dependência, recuperação |
| Economia | Custo por tarefa concluída e esforço humano total, e não só o preço por token |

## Como levar um piloto de IA à produção?

Leve o piloto à produção em etapas, com critério de saída em cada uma. Um piloto deve responder perguntas e não servir só de demonstração, e por isso precisa de público, período, dados, ações permitidas, responsável de plantão, contingência e critérios definidos. Uma progressão segura tem cinco passos:

1. Avaliação offline em um conjunto versionado.
2. Execução em sombra, sem influenciar o processo real.
3. Uso assistido por um grupo restrito, sempre com revisão.
4. Expansão gradual por tarefa, público ou unidade.
5. Autonomia adicional somente após evidência e nova análise de risco.

[INSERIR DIAGRAMA 03 — “Do piloto à produção”: cinco caixas em sequência horizontal: “Avaliação offline”, “Execução em sombra”, “Uso assistido”, “Expansão gradual” e “Autonomia adicional”. Entre cada par de caixas há um losango “Critério atingido?”, com saída “Sim, avançar” para a próxima caixa e saída “Não, corrigir ou parar” voltando à caixa anterior. Sob as caixas, uma barra de “Supervisão humana” que começa cheia e diminui da esquerda para a direita.]

### Como saber se o piloto está pronto para produção?

O piloto está pronto quando cumpre critérios definidos de antemão em dados representativos, mostra benefício sobre a linha de base e mantém os riscos dentro da tolerância aprovada. Também precisa de operação, contingência e responsáveis, além da análise jurídica, de privacidade e de segurança aplicável.

Uma boa apresentação ou um feedback informal não substituem essas evidências.

Produção também exige dono de produto, dono do risco, suporte, runbook, orçamento, controle de versões e plano para a indisponibilidade do fornecedor. Teste o caminho manual antes de precisar dele. Se o sistema altera uma ação de negócio, registre a cadeia de decisão de forma proporcional e compatível com a privacidade.

## O que monitorar depois que a IA entra em operação?

Monitore continuamente, porque a qualidade pode mudar sem aviso visível. No mínimo, acompanhe:

- qualidade amostrada e taxa de abstenção;
- correções e rejeições humanas, por motivo;
- incidentes, violações de política e tentativas adversariais;
- latência, erros, disponibilidade e consumo;
- distribuição das entradas e mudanças nas fontes;
- custo por tarefa concluída;
- efeitos na métrica do processo e nas contramétricas.

Defina gatilhos para reavaliar, reduzir a autonomia, voltar de versão ou desligar. Nas revisões periódicas, pergunte se a finalidade ainda existe, se dados e permissões continuam adequados e se uma solução mais simples já resolve o problema.

## Checklist para implementar IA na empresa

- [ ] O problema e a linha de base foram observados no processo real.
- [ ] Foi demonstrado por que regras ou integração simples não bastam.
- [ ] Usuário, entrada, saída, ação e limites estão em um contrato de caso de uso.
- [ ] Dados têm origem, finalidade, permissão, qualidade, retenção e responsável conhecidos.
- [ ] O conjunto de avaliação representa casos comuns, limites, recusas e ataques.
- [ ] Permissões são aplicadas por sistemas, não pelo prompt.
- [ ] Saídas são validadas antes de gerar ações.
- [ ] Supervisão humana tem tempo, evidência, autoridade e registro.
- [ ] LGPD, contratos, setor e direitos das pessoas foram avaliados por responsáveis competentes.
- [ ] Métricas cobrem qualidade, segurança, experiência, operação e custo.
- [ ] O piloto tem público, contingência e critérios para avançar, corrigir ou parar.
- [ ] Existem monitoramento, resposta a incidentes, rollback e dono do risco em produção.

## Sobre o autor

[Matheus Lobo Camara](/autor/matheus-lobo) é CTO e Software Engineer da Korventi Technologies e responde pela direção técnica da empresa. Sua atuação publicada conecta engenharia, produto e inteligência artificial. O portfólio da Korventi inclui iniciativas de IA para atendimento e para gestão pública, além de sistemas em logística, educação, fintech e presença digital.

## Fontes primárias e referências oficiais

- NIST — AI Risk Management Framework 1.0 e recursos: https://airc.nist.gov/airmf-resources/airmf/
- NIST — AI RMF Core (Govern, Map, Measure, Manage): https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- NIST — Generative AI Profile, NIST AI 600-1: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- NIST — AI Test, Evaluation, Validation and Verification: https://www.nist.gov/ai-test-evaluation-validation-and-verification-tevv
- Presidência da República — Lei nº 13.709/2018, LGPD, texto compilado: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- ANPD — Perguntas frequentes e materiais orientativos: https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes
- ANPD — Guia de Segurança da Informação para Agentes de Tratamento de Pequeno Porte: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-vf.pdf
- ANPD — Guia para Definições dos Agentes de Tratamento e do Encarregado: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-para-definicoes-dos-agentes-de-tratamento-de-dados-pessoais-e-do-encarregado
- OECD — AI Principles, atualizados em 2024: https://www.oecd.org/en/topics/ai-principles.html
- OWASP GenAI Security Project — Top 10 for LLM Applications 2025: https://genai.owasp.org/llm-top-10/
