---
slug: software-nao-comeca-no-codigo
title: "Software não começa no código: como planejar um sistema sob medida"
excerpt: "Um guia prático para transformar um problema operacional em um sistema sob medida com objetivo, escopo, métricas e riscos claros antes da primeira decisão de arquitetura."
seoTitle: "Como planejar um sistema sob medida antes do código"
metaDescription: "Aprenda a diagnosticar processos, medir o custo do problema, definir o MVP e planejar um sistema sob medida sem começar pela tecnologia."
keywords:
  - sistema sob medida
  - desenvolvimento de software sob medida
  - planejamento de software
  - descoberta de produto
  - mapeamento de processos
  - escopo de MVP
author: "Matheus Lobo"
authorRole: "CTO e Software Engineer — Korventi Technologies"
---

# Software não começa no código: como planejar um sistema sob medida

**Por Matheus Lobo — CTO e Software Engineer à frente da direção técnica da Korventi Technologies**


Software sob medida não começa com uma lista de funcionalidades. Começa com uma investigação: quem executa o processo, qual resultado essas pessoas precisam alcançar, onde o fluxo perde tempo ou informação e como a empresa saberá que a mudança valeu o investimento. A tecnologia passa a ser uma decisão responsável somente depois que esse contexto está visível.


## Resumo executivo

Um planejamento consistente de software sob medida deve responder, nesta ordem:

1. **Qual problema merece ser resolvido?** Descreva o efeito observado, as pessoas afetadas e o impacto para o negócio sem antecipar a solução.
2. **Como o trabalho acontece hoje?** Mapeie o processo atual, inclusive planilhas, conversas, retrabalho, exceções e decisões informais.
3. **Quem precisa participar?** Diferencie quem usa, quem decide, quem opera, quem mantém e quem responde pelos riscos.
4. **Quanto o problema custa?** Estabeleça uma linha de base verificável, sem transformar estimativas em fatos.
5. **Qual mudança será medida?** Escolha indicadores ligados ao resultado, não apenas à entrega de telas.
6. **Qual é o menor recorte operacional completo?** Defina o MVP como uma hipótese testável, com critérios de entrada e saída.
7. **Quais riscos precisam ser testados primeiro?** Trate premissas de negócio, adoção, dados, integração, segurança e operação.
8. **Que arquitetura esse contexto exige agora?** Decida a estrutura técnica depois de conhecer requisitos e restrições relevantes.

O resultado da descoberta não é a certeza total. É uma decisão informada: avançar, testar outra abordagem, comprar uma solução pronta, alterar o processo sem criar software ou interromper uma iniciativa cujo custo não se justifica.

## 1. Troque a solução encomendada por um problema investigável

Pedidos como “precisamos de um aplicativo”, “queremos um painel” ou “vamos substituir as planilhas” são direções de solução. Ainda não explicam o que precisa mudar. A primeira tarefa é reescrever o pedido como um problema observável.

Uma boa formulação contém quatro elementos:

- **pessoa ou grupo afetado:** quem tenta concluir o trabalho;
- **situação atual:** em que parte da jornada ocorre a dificuldade;
- **efeito verificável:** atraso, erro, espera, duplicidade, perda de rastreabilidade ou outro sintoma;
- **consequência:** como esse efeito prejudica o usuário ou o negócio.

**Exemplo hipotético:** “A equipe comercial consolida pedidos recebidos por três canais e redigita os dados no sistema financeiro. A conferência manual prolonga a liberação, cria divergências e reduz a visibilidade do status para atendimento e gestão.” Essa formulação não presume que a resposta seja um aplicativo. Integração, mudança de processo, configuração de uma ferramenta existente ou uma combinação dessas alternativas ainda estão abertas.

O [Service Manual do GOV.UK](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) recomenda justamente questionar uma solução predefinida e reformulá-la como problema. A descoberta deve compreender usuários, contexto, restrições, oportunidades, custo atual e métricas antes do compromisso com a construção.


[INSERIR DIAGRAMA 01 — “Do problema à métrica”: quatro blocos conectados — problema observado → hipótese causal → intervenção proposta → indicador de resultado. Incluir uma seta de retorno da métrica para a hipótese, mostrando o ciclo de aprendizagem.]

## 2. Mapeie o processo AS-IS sem higienizar a realidade

AS-IS é o processo como ele realmente funciona hoje. Não é a política escrita, o fluxo que a liderança imagina nem a versão ideal contada em uma reunião. Para descobri-lo, combine entrevistas com observação e evidências existentes: registros de suporte, dados operacionais, documentos, planilhas, mensagens padronizadas, relatórios e sistemas envolvidos.

Comece definindo o evento que inicia e o resultado que encerra o processo. Depois, percorra cada etapa e registre:

- quem executa e quem autoriza;
- informação recebida, criada ou alterada;
- ferramentas e canais utilizados;
- regras que determinam o próximo passo;
- esperas, retornos, retrabalho e transferências entre áreas;
- exceções e como elas são resolvidas;
- controles legais, financeiros, contratuais ou de segurança;
- pontos em que o status deixa de ser visível.

É comum desenhar apenas o “caminho feliz”. O valor do mapa, porém, aparece nas variações. Se um dado incompleto faz a solicitação voltar, se uma aprovação depende de uma pessoa ausente ou se um arquivo chega por canal não previsto, isso pertence ao sistema real. Ignorar a exceção durante a descoberta apenas a transforma em incidente depois do lançamento.

Você não precisa adotar BPMN para todo projeto. Caixas, setas e raias por responsável podem ser suficientes, desde que todos interpretem o desenho da mesma forma. Em processos complexos, a especificação [BPMN 2.0.2 da Object Management Group](https://www.omg.org/spec/BPMN/2.0.2/) oferece uma notação padronizada para eventos, atividades, decisões e participantes.


## 3. Identifique stakeholders pelo papel, não apenas pelo cargo

Convidar somente quem aprova o orçamento produz uma visão incompleta. Um sistema sob medida modifica trabalho, dados, responsabilidade e, às vezes, a relação com clientes ou fornecedores. Os participantes precisam representar essas dimensões.

Uma matriz simples pode separar:

- **usuários primários**, que executam a tarefa principal;
- **usuários secundários**, que consultam, aprovam ou recebem o resultado;
- **dono do resultado**, que decide prioridade e responde pelo valor gerado;
- **operação e suporte**, que lidarão com falhas, dúvidas e exceções;
- **tecnologia e segurança**, responsáveis por integração, acesso, continuidade e manutenção;
- **jurídico, privacidade ou conformidade**, quando dados e decisões exigirem análise especializada;
- **patrocinador**, que garante contexto, recursos e remoção de bloqueios.


O Scrum Guide descreve produto como um veículo de valor com fronteira clara, stakeholders conhecidos e usuários ou clientes bem definidos. Mesmo que o projeto não use Scrum, essa formulação ajuda: se não está claro para quem o produto cria valor e quem responde por ele, o backlog tende a virar uma coleção de pedidos concorrentes.

## 4. Calcule o custo do problema antes do custo da solução

O orçamento do desenvolvimento é apenas um lado da decisão. O outro é a perda mantida pelo processo atual. Sem essa linha de base, qualquer investimento parece caro ou barato por intuição.

Separe custos que possam ser verificados:

- tempo dedicado a atividades manuais e retrabalho;
- volume de ocorrências em um período definido;
- atraso entre solicitação e conclusão;
- erros, cancelamentos ou correções registrados;
- licenças e ferramentas redundantes;
- esforço de suporte e conciliação;
- oportunidades não atendidas — sempre marcadas como estimativa, porque exigem premissas.

Uma fórmula inicial para custo operacional direto pode ser:

`custo mensal observado = ocorrências × tempo médio por ocorrência × custo-hora carregado`

O “custo-hora carregado” deve seguir o método financeiro adotado pela própria empresa. Não o invente no projeto. E não some categorias que medem a mesma perda por ângulos diferentes, pois isso duplica impacto.


Associe a cada número a fonte, o período, o responsável e o nível de confiança. “Estimativa da liderança” e “medição extraída de registros” podem coexistir, mas não devem parecer equivalentes. A própria descoberta pode concluir que faltam dados; nesse caso, instrumentar o processo por algumas semanas é uma etapa válida.

## 5. Defina métricas que conectem uso e resultado

Entregar funcionalidades é progresso de execução, não comprovação de resultado. Antes de desenhar o MVP, escolha uma linha de base e o sinal que indicará se a intervenção ajudou.

Uma estrutura equilibrada contempla:

- **resultado:** tempo ponta a ponta, taxa de conclusão correta, retrabalho, custo por operação ou outra medida ligada ao problema;
- **adoção:** parcela do público elegível que usa o novo fluxo de forma recorrente;
- **qualidade:** erros, inconsistências, devoluções ou falhas de integração;
- **experiência:** sucesso na tarefa, abandono e motivos de contato com suporte;
- **operação:** disponibilidade, tempo de recuperação e capacidade de tratar exceções;
- **contramétrica:** algo que não pode piorar enquanto o indicador principal melhora, como reduzir tempo sem aumentar erros.

Especifique cada métrica: definição, fórmula, fonte, frequência, segmento e responsável. “Ganhar produtividade” não é mensurável. “Reduzir o tempo mediano entre pedido completo e liberação, sem elevar a taxa de correção” é verificável — mas a meta numérica deve vir dos dados e da decisão do negócio, não de um padrão genérico.


## 6. Transforme o MVP em um recorte completo, não em uma tela incompleta

MVP é frequentemente usado como sinônimo de produto apressado. Um recorte mínimo responsável é diferente: ele entrega uma jornada utilizável para um público delimitado e testa a hipótese mais importante com risco controlado.

Para definir esse recorte, responda:

- qual usuário e situação serão atendidos primeiro;
- qual resultado completo ele conseguirá alcançar;
- quais etapas podem continuar manuais temporariamente;
- quais integrações são indispensáveis e quais podem esperar;
- quais exceções serão suportadas ou encaminhadas;
- quais requisitos de segurança, privacidade e acessibilidade são inegociáveis;
- qual evidência autoriza expandir, corrigir ou interromper.

O escopo pode ser reduzido por público, unidade, tipo de operação, canal ou frequência. Não reduza removendo a confiabilidade básica. Autorização, logs necessários, backup, tratamento de erro e caminhos de suporte não são “acabamento” quando sustentam a operação.

O backlog deve ligar cada item a um objetivo ou risco. Uma classificação prática é: **agora**, necessário para completar a hipótese; **depois**, útil quando houver evidência; **fora**, conscientemente excluído. Todo item “agora” precisa de critério de aceitação e toda exclusão relevante precisa ser comunicada.

[INSERIR DIAGRAMA 02 — “Matriz impacto × esforço”: quatro quadrantes para priorização. Destacar “alto impacto/baixo esforço” como candidato inicial e adicionar um aviso: a matriz organiza conversa, não substitui dependências, risco ou requisitos obrigatórios.]

O [Scrum Guide](https://scrumguides.org/scrum-guide.html) reforça uma ideia útil para ambientes complexos: o Product Backlog é emergente, e escopo pode ser esclarecido conforme se aprende. Isso não elimina planejamento; muda o planejamento de promessa rígida para hipótese, inspeção e adaptação.

## 7. Construa um mapa de riscos e teste o desconhecido mais caro

Uma lista de tarefas mostra o que a equipe pretende fazer. Um mapa de riscos mostra o que pode tornar o plano errado. Registre cada risco com evidência atual, probabilidade qualitativa, impacto, responsável, estratégia de redução e sinal de alerta.

Considere pelo menos seis grupos:

1. **valor:** o problema pode não justificar a solução;
2. **usabilidade e adoção:** as pessoas podem não conseguir ou não querer mudar o fluxo;
3. **viabilidade técnica:** integração, legado, conectividade ou volume podem contrariar premissas;
4. **dados:** qualidade, acesso, origem ou retenção podem ser inadequados;
5. **segurança e conformidade:** permissões, exposição, fraude ou obrigações podem exigir outro desenho;
6. **operação:** suporte, observabilidade, contingência e manutenção podem não estar definidos.

Priorize experimentos que reduzam riscos de alto impacto: protótipo testado com usuários, prova de integração, amostra de dados, simulação de carga, revisão de ameaça ou piloto restrito. Uma demonstração feliz não valida operação. O teste precisa reproduzir a condição que ameaça a iniciativa.


## 8. Decida a arquitetura no momento certo

Arquitetura não deve ser ignorada até o fim, mas também não deveria comandar uma descoberta ainda sem requisitos. Primeiro conheça fluxos, dados, integrações, volume esperado, criticidade, perfis de acesso, restrições de implantação, capacidades da equipe e necessidades de evolução. Depois escolha a estrutura mais simples que satisfaça esse conjunto com margem responsável.

Algumas decisões precisam aparecer cedo porque são caras de reverter: limites de dados pessoais, identidade e autorização, dependência de fornecedores, integração com legado, requisitos de continuidade e separação entre domínios críticos. Outras podem permanecer abertas até que o uso forneça evidência.

Evite arquitetura por prestígio. Microsserviços, eventos, inteligência artificial ou infraestrutura complexa não são sinais automáticos de maturidade. Cada componente adiciona operação, observabilidade, falhas possíveis e conhecimento necessário. Um monólito modular pode ser a escolha mais evolutiva; em outro contexto, limites regulatórios ou escalas distintas podem justificar separação. O diagnóstico decide.

Segurança também não deve ser uma etapa final. Os princípios de secure by design defendidos pela [CISA](https://www.cisa.gov/securebydesign) colocam segurança como requisito central do produto, com padrões seguros e responsabilidade do fabricante, em vez de transferir todo o ônus ao usuário. No planejamento, isso significa levantar ameaças, dados sensíveis, privilégios, dependências e resposta a incidentes enquanto mudanças ainda são baratas.

## 9. O que deve existir ao final da descoberta

Uma descoberta proporcional pode terminar com um pacote enxuto e decisivo:

- declaração do problema, público e resultado desejado;
- mapa AS-IS validado, incluindo exceções e sistemas;
- evidências, premissas e dúvidas ainda abertas;
- linha de base do custo e das métricas;
- stakeholders, papéis e autoridade de decisão;
- recorte do MVP e itens explicitamente fora;
- mapa de riscos e experimentos prioritários;
- proposta inicial de arquitetura com trade-offs;
- plano de medição, operação e aprendizagem;
- recomendação: construir, comprar, configurar, alterar o processo, experimentar ou parar.

O nível de detalhe depende da criticidade e da reversibilidade. Um fluxo interno de baixo impacto pede menos formalidade do que um sistema que movimenta dinheiro, trata dados sensíveis ou sustenta uma operação essencial. O critério não é produzir documentos; é dar às pessoas certas informação suficiente para assumir conscientemente a próxima etapa.

## Checklist: estamos prontos para começar a construir?

- [ ] O problema está descrito sem antecipar uma tecnologia.
- [ ] Usuários e operadores reais participaram da investigação.
- [ ] O fluxo AS-IS inclui canais informais, esperas e exceções.
- [ ] Restrições legais, contratuais, técnicas e operacionais estão registradas.
- [ ] O custo atual tem fonte, período e nível de confiança.
- [ ] Há linha de base e métricas de resultado, qualidade, adoção e operação.
- [ ] O MVP completa uma jornada delimitada e testa uma hipótese explícita.
- [ ] Itens fora do escopo e critérios de expansão estão visíveis.
- [ ] Riscos de maior impacto têm experimento ou mitigação planejada.
- [ ] A arquitetura proposta explica trade-offs e capacidade de operação.
- [ ] Segurança, privacidade, acessibilidade e suporte entram na definição de pronto.
- [ ] Uma pessoa tem autoridade clara sobre prioridade e valor.

Se várias respostas forem “não”, isso não significa paralisar. Significa que as próximas tarefas devem gerar conhecimento, não acumular funcionalidades.

## Perguntas frequentes

### Quanto tempo deve durar a descoberta de um sistema sob medida?

Não existe duração universal. O tempo deve ser proporcional à incerteza, criticidade, quantidade de participantes e custo de uma decisão errada. Defina perguntas e critérios de saída. Quando o time compreende problema, usuários, restrições, linha de base, riscos e primeiro experimento, pode avançar; quando ainda existe uma premissa capaz de invalidar tudo, investigue-a antes.

### Descoberta substitui especificação de requisitos?

Não. Ela melhora a origem e a prioridade dos requisitos. Regras de negócio, critérios de aceitação, requisitos não funcionais e detalhes técnicos continuam necessários no momento adequado. A diferença é que eles passam a servir a um problema e objetivo compartilhados, e podem evoluir conforme surgem evidências.

### MVP é sempre a versão mais barata?

Não. É o menor recorte capaz de entregar valor ou aprendizagem confiável com segurança proporcional ao contexto. Uma alternativa barata que não conclui a jornada, não é usada ou não mede a hipótese apenas posterga a descoberta.

### Quando comprar um software pronto em vez de desenvolver?

Quando a necessidade é comum, a ferramenta atende os requisitos essenciais e o custo de adaptação, integração, dependência e operação é aceitável, comprar pode ser melhor. Desenvolvimento sob medida ganha sentido quando o processo diferencia o negócio, exige integração ou regras específicas e o valor de controlar sua evolução compensa o custo total. A descoberta deve comparar as opções, não defender uma previamente.

### É possível estimar prazo e orçamento antes do desenho completo?

É possível criar faixas condicionadas às premissas e refinar a previsão conforme riscos são reduzidos. Tratar uma estimativa inicial como garantia ignora a natureza emergente do trabalho complexo. Declare o que está incluído, o nível de confiança, as dependências e como mudanças serão avaliadas.

### Quem deve ser o dono do produto?

Uma pessoa com autoridade e disponibilidade para ordenar prioridades, esclarecer valor e representar decisões do negócio, ouvindo usuários e especialistas. Um comitê pode contribuir, mas a ausência de responsabilidade final costuma gerar backlog contraditório e demora para escolher trade-offs.

## Sobre o autor

**Matheus Lobo** é apresentado no portfólio público da Korventi Technologies como **CTO e Software Engineer**, à frente de sua direção técnica. Sua atuação exposta reúne engenharia, produto e inteligência artificial na construção de software, sistemas e automações orientados ao contexto do negócio. No portfólio publicado estão iniciativas em logística, presença digital para fornecimento de peças, governo, educação mobile, fintech, atendimento com IA e gestão pública.

Este artigo traduz essa perspectiva em um método aplicável: compreender o sistema real antes de escolher a tecnologia que irá transformá-lo.

## Fontes primárias e referências oficiais

- GOV.UK Service Manual — How the discovery phase works: https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works
- GOV.UK Service Manual — User research in discovery: https://www.gov.uk/service-manual/user-research/user-research-in-discovery
- GOV.UK Service Manual — How the alpha phase works: https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works
- Object Management Group — BPMN 2.0.2: https://www.omg.org/spec/BPMN/2.0.2/
- Scrum Guides — The 2020 Scrum Guide: https://scrumguides.org/scrum-guide.html
- CISA — Secure by Design: https://www.cisa.gov/securebydesign

