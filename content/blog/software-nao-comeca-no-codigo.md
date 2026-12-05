---
slug: software-nao-comeca-no-codigo
title: "Software não começa no código: como planejar um sistema sob medida"
excerpt: "Guia prático para planejar um sistema sob medida: problema, processo atual, custo, métricas, MVP e riscos definidos antes da primeira decisão de arquitetura."
seoTitle: "Como planejar um sistema sob medida: guia passo a passo"
metaDescription: "Como planejar um sistema sob medida: mapeie o processo atual, calcule o custo do problema, defina métricas e o MVP e só então escolha a arquitetura."
keywords:
  - sistema sob medida
  - desenvolvimento de software sob medida
  - planejamento de software
  - descoberta de produto
  - mapeamento de processos
  - escopo de MVP
author: "Matheus Lobo Camara"
authorRole: "CTO e Software Engineer — Korventi Technologies"
---

# Software não começa no código: como planejar um sistema sob medida

**Por Matheus Lobo Camara — CTO e Software Engineer da Korventi Technologies**

## Resposta rápida

Para planejar um sistema sob medida, comece pelo problema, não pela tecnologia. Descreva o problema, mapeie o processo atual, calcule o custo da perda, defina métricas e escolha o menor recorte (MVP) que completa uma jornada. Só então decida a arquitetura. A descoberta termina em uma decisão: construir, comprar, configurar, mudar o processo ou parar.

## Resumo executivo

Software sob medida não começa com uma lista de funcionalidades. Começa com uma investigação: quem executa o processo, qual resultado essas pessoas precisam alcançar, onde o fluxo perde tempo ou informação e como a empresa vai saber se a mudança valeu o investimento. Só com esse contexto à vista a escolha de tecnologia deixa de ser palpite.

Um planejamento consistente responde a oito perguntas, nesta ordem:

1. Qual problema merece ser resolvido? Descreva o efeito observado, as pessoas afetadas e o impacto para o negócio, sem antecipar a solução.
2. Como o trabalho acontece hoje? Mapeie o processo atual, com planilhas, conversas, retrabalho, exceções e decisões informais.
3. Quem precisa participar? Diferencie quem usa, quem decide, quem opera, quem mantém e quem responde pelos riscos.
4. Quanto o problema custa? Estabeleça uma linha de base verificável, sem tratar estimativa como fato.
5. Qual mudança será medida? Escolha indicadores ligados ao resultado, e não só à entrega de telas.
6. Qual é o menor recorte operacional completo? Defina o MVP como hipótese testável, com critérios de entrada e saída.
7. Quais riscos testar primeiro? Considere negócio, adoção, dados, integração, segurança e operação.
8. Que arquitetura esse contexto exige agora? Decida a estrutura técnica depois de conhecer requisitos e restrições.

O resultado da descoberta não é certeza total. É uma decisão informada: avançar, testar outra abordagem, comprar uma solução pronta, alterar o processo sem criar software ou interromper uma iniciativa cujo custo não se justifica.

## Como transformar um pedido de solução em um problema investigável?

Reescreva o pedido como um problema observável, com pessoa afetada, situação, efeito e consequência. Pedidos como "precisamos de um aplicativo", "queremos um painel" ou "vamos substituir as planilhas" apontam para uma solução e ainda não dizem o que precisa mudar.

Uma boa formulação tem quatro elementos:

- a pessoa ou o grupo afetado, ou seja, quem tenta concluir o trabalho;
- a situação atual, isto é, em que parte da jornada surge a dificuldade;
- o efeito verificável, que pode ser atraso, erro, espera, duplicidade ou perda de rastreabilidade;
- a consequência para o usuário ou para o negócio.

Exemplo hipotético: "A equipe comercial consolida pedidos recebidos por três canais e redigita os dados no sistema financeiro. A conferência manual prolonga a liberação, cria divergências e reduz a visibilidade do status para atendimento e gestão." O texto não presume que a resposta seja um aplicativo. Integração, mudança de processo e configuração de uma ferramenta existente continuam possíveis.

O [Service Manual do GOV.UK](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) recomenda questionar a solução predefinida e reformulá-la como problema. Na fase de descoberta, o time estuda usuários, contexto, restrições, oportunidades, custo atual e métricas antes de se comprometer com a construção.

[INSERIR DIAGRAMA 01 — “Do problema à métrica”: quatro caixas em linha, da esquerda para a direita, ligadas por setas: “Problema observado”, “Hipótese causal”, “Intervenção proposta” e “Indicador de resultado”. Abaixo de cada caixa, um exemplo hipotético em letra pequena: “Liberação lenta”, “Digitação duplicada”, “Integração dos canais”, “Tempo de liberação”. Uma seta curva sai de “Indicador de resultado”, passa por baixo das caixas e volta a “Hipótese causal”, com o rótulo “Aprende e ajusta”.]

## Como mapear o processo AS-IS sem maquiar a realidade?

AS-IS é o processo como ele funciona hoje, e não a política escrita, o fluxo que a liderança imagina ou a versão ideal contada em reunião. Para descobri-lo, combine entrevistas com observação e evidências já existentes: registros de suporte, dados operacionais, documentos, planilhas, mensagens padronizadas, relatórios e os sistemas envolvidos.

Defina o evento que inicia e o resultado que encerra o processo. Depois percorra cada etapa e registre:

- quem executa e quem autoriza;
- a informação recebida, criada ou alterada;
- as ferramentas e os canais usados;
- as regras que definem o próximo passo;
- esperas, retornos, retrabalho e transferências entre áreas;
- exceções e como são resolvidas;
- controles legais, financeiros, contratuais ou de segurança;
- os pontos em que o status deixa de ser visível.

É comum desenhar só o caminho feliz, mas o valor do mapa está nas variações. Se um dado incompleto faz a solicitação voltar, se uma aprovação depende de uma pessoa ausente ou se um arquivo chega por um canal imprevisto, tudo isso faz parte do sistema real. A exceção ignorada na descoberta aparece depois como incidente.

Você não precisa de BPMN em todo projeto. Caixas, setas e raias por responsável bastam, desde que todos leiam o desenho do mesmo jeito. Em processos complexos, a especificação [BPMN 2.0.2 da Object Management Group](https://www.omg.org/spec/BPMN/2.0.2/) oferece uma notação padronizada para eventos, atividades, decisões e participantes.

## Quem deve participar do planejamento de um sistema sob medida?

Participam todos os papéis que o sistema vai afetar, e não só quem aprova o orçamento. Um sistema sob medida muda trabalho, dados, responsabilidades e, às vezes, a relação com clientes ou fornecedores. Uma matriz simples de papéis ajuda a não esquecer ninguém:

| Papel | O que traz para o planejamento |
|---|---|
| Usuários primários | Executam a tarefa principal |
| Usuários secundários | Consultam, aprovam ou recebem o resultado |
| Dono do resultado | Decide a prioridade e responde pelo valor gerado |
| Operação e suporte | Lidam com falhas, dúvidas e exceções |
| Tecnologia e segurança | Cuidam de integração, acesso, continuidade e manutenção |
| Jurídico, privacidade ou conformidade | Entram quando dados e decisões exigem análise especializada |
| Patrocinador | Garante contexto, recursos e remoção de bloqueios |

O [Scrum Guide](https://scrumguides.org/scrum-guide.html) descreve o produto como um veículo de valor, com fronteira clara, stakeholders conhecidos e usuários ou clientes bem definidos. Mesmo sem usar Scrum, a ideia serve: se não está claro para quem o produto cria valor e quem responde por ele, o backlog vira uma coleção de pedidos concorrentes.

### Quem deve ser o dono do produto?

Uma pessoa com autoridade clara sobre prioridade e valor, e com tempo real na agenda para decidir. Ela ordena prioridades, esclarece o valor e representa as decisões do negócio, ouvindo usuários e especialistas. Um comitê pode contribuir, mas sem um responsável final as escolhas entre trade-offs demoram.

## Quanto custa o problema que o sistema vai resolver?

O custo do problema é a perda que o processo atual mantém todo mês, e ele precisa ser calculado antes do custo da solução. O orçamento de desenvolvimento é só um lado da decisão. Sem a linha de base do outro lado, qualquer investimento parece caro ou barato por intuição.

Separe os custos que podem ser verificados:

- tempo dedicado a atividades manuais e retrabalho;
- volume de ocorrências em um período definido;
- atraso entre solicitação e conclusão;
- erros, cancelamentos ou correções registrados;
- licenças e ferramentas redundantes;
- esforço de suporte e conciliação;
- oportunidades não atendidas, sempre marcadas como estimativa, porque dependem de premissas.

Uma fórmula inicial para o custo operacional direto:

`custo mensal observado = ocorrências × tempo médio por ocorrência × custo-hora carregado`

O custo-hora carregado deve seguir o método financeiro da própria empresa, sem improviso no projeto. Também não some categorias que medem a mesma perda por ângulos diferentes, porque isso duplica o impacto.

Associe cada número a uma fonte, um período, um responsável e um nível de confiança. "Estimativa da liderança" e "medição extraída de registros" podem coexistir, mas não devem parecer equivalentes. Se a descoberta concluir que faltam dados, instrumentar o processo por algumas semanas é uma etapa válida.

## Quais métricas mostram se o sistema funcionou?

Escolha métricas de resultado, adoção, qualidade, experiência e operação, mais uma contramétrica, antes de desenhar o MVP. Entregar funcionalidades mostra progresso de execução, mas não prova resultado. Por isso, defina a linha de base e o sinal que dirá se a intervenção ajudou.

| Tipo de métrica | O que mede |
|---|---|
| Resultado | Tempo ponta a ponta, taxa de conclusão correta, retrabalho, custo por operação |
| Adoção | Parcela do público elegível que usa o novo fluxo de forma recorrente |
| Qualidade | Erros, inconsistências, devoluções, falhas de integração |
| Experiência | Sucesso na tarefa, abandono, motivos de contato com o suporte |
| Operação | Disponibilidade, tempo de recuperação, capacidade de tratar exceções |
| Contramétrica | Algo que não pode piorar enquanto o indicador principal melhora, como reduzir tempo sem aumentar erros |

Especifique cada métrica com definição, fórmula, fonte, frequência, segmento e responsável. "Ganhar produtividade" não é mensurável. "Reduzir o tempo mediano entre pedido completo e liberação, sem elevar a taxa de correção" é verificável. A meta numérica, porém, deve sair dos dados e da decisão do negócio, e não de um padrão genérico.

## O que é um MVP bem recortado?

MVP é o menor recorte que entrega uma jornada utilizável a um público delimitado e testa a hipótese mais importante com risco controlado. Muita gente usa o termo para falar de produto apressado, mas um recorte responsável completa a jornada que se propôs a testar.

Para definir o recorte, responda:

- qual usuário e qual situação serão atendidos primeiro;
- qual resultado completo esse usuário conseguirá alcançar;
- quais etapas podem continuar manuais por um tempo;
- quais integrações são indispensáveis e quais podem esperar;
- quais exceções serão suportadas e quais serão encaminhadas;
- quais requisitos de segurança, privacidade e acessibilidade são inegociáveis;
- qual evidência autoriza expandir, corrigir ou interromper.

O escopo pode diminuir por público, unidade, tipo de operação, canal ou frequência. Não diminua tirando a confiabilidade básica: autorização, logs necessários, backup, tratamento de erro e caminhos de suporte não são acabamento quando sustentam a operação.

Ligue cada item do backlog a um objetivo ou a um risco e classifique-o em uma de três faixas. "Agora" é o que a hipótese precisa para se completar. "Depois" é o que vale quando houver evidência. "Fora" é o que foi excluído de propósito. Todo item "agora" precisa de critério de aceitação, e toda exclusão relevante precisa ser comunicada.

[INSERIR DIAGRAMA 02 — “Matriz impacto × esforço”: plano com eixo horizontal “Esforço” (de baixo para alto) e eixo vertical “Impacto” (de baixo para alto), dividido em quatro quadrantes: “Candidato inicial” (alto impacto, baixo esforço, destacado em cor), “Planejar com cuidado” (alto impacto, alto esforço), “Fazer se sobrar” (baixo impacto, baixo esforço) e “Evitar por ora” (baixo impacto, alto esforço). Uma faixa de aviso abaixo da matriz diz “Só organiza a conversa”.]

O [Scrum Guide](https://scrumguides.org/scrum-guide.html) lembra que, em ambientes complexos, o Product Backlog é emergente e o escopo pode ser esclarecido conforme o time aprende. Isso não elimina o planejamento. Troca a promessa rígida por hipótese, inspeção e adaptação.

### MVP é sempre a versão mais barata?

Não. O MVP deve custar o mínimo necessário para completar uma jornada e gerar aprendizagem confiável, e isso nem sempre coincide com a opção mais barata. Uma alternativa barata que não conclui a jornada, não é usada ou não mede a hipótese só adia a descoberta do que importa.

## Quais riscos testar antes de construir?

Teste primeiro os riscos de maior impacto, e não os mais fáceis. Uma lista de tarefas mostra o que o time pretende fazer. Um mapa de riscos mostra o que pode tornar o plano errado. Registre cada risco com a evidência atual, a probabilidade qualitativa, o impacto, o responsável, a estratégia de redução e o sinal de alerta.

Considere ao menos seis grupos:

| Grupo | O que pode dar errado |
|---|---|
| Valor | O problema pode não justificar a solução |
| Usabilidade e adoção | As pessoas podem não conseguir ou não querer mudar o fluxo |
| Viabilidade técnica | Integração, legado, conectividade ou volume podem contrariar as premissas |
| Dados | Qualidade, acesso, origem ou retenção podem ser inadequados |
| Segurança e conformidade | Permissões, exposição, fraude ou obrigações podem exigir outro desenho |
| Operação | Suporte, observabilidade, contingência e manutenção podem não estar definidos |

Para reduzir os riscos de alto impacto, use experimentos: protótipo testado com usuários, prova de integração, amostra de dados, simulação de carga, revisão de ameaças ou piloto restrito. Uma demonstração em condições ideais não valida a operação. O teste precisa reproduzir a condição que ameaça a iniciativa.

### É possível estimar prazo e orçamento antes do desenho completo?

É possível trabalhar com faixas condicionadas às premissas e refiná-las conforme os riscos diminuem. Tratar a estimativa inicial como garantia ignora a natureza emergente do trabalho complexo. Declare o que está incluído, o nível de confiança, as dependências e como as mudanças serão avaliadas.

## Quando decidir a arquitetura de um sistema sob medida?

Decida a arquitetura depois de conhecer fluxos, dados, integrações, volume esperado, criticidade, perfis de acesso, restrições de implantação, capacidade da equipe e necessidade de evolução. Ela não deve ser ignorada até o fim, mas também não deve comandar uma descoberta que ainda não tem requisitos. Com esse conjunto em mãos, escolha a estrutura mais simples que o satisfaça com margem responsável.

Algumas decisões precisam aparecer cedo porque custam caro para reverter: limites de dados pessoais, identidade e autorização, dependência de fornecedores, integração com legado, requisitos de continuidade e separação entre domínios críticos. As outras podem ficar abertas até que o uso traga evidência.

Evite arquitetura por prestígio. Microsserviços, eventos, inteligência artificial ou infraestrutura complexa só se justificam se o diagnóstico pedir, porque cada componente acrescenta operação, observabilidade, pontos de falha e conhecimento necessário. Um monólito modular pode ser uma boa escolha em um contexto. Em outro, limites regulatórios ou escalas distintas podem justificar a separação.

Segurança também entra cedo. Os princípios de secure by design defendidos pela [CISA](https://www.cisa.gov/securebydesign) tratam segurança como requisito central do produto, com padrões seguros e responsabilidade do fabricante, em vez de jogar todo o ônus no usuário. No planejamento, isso significa levantar ameaças, dados sensíveis, privilégios, dependências e resposta a incidentes enquanto mudar ainda é barato.

## O que deve existir ao final da descoberta?

Ao final da descoberta deve existir um pacote enxuto que permita decidir a próxima etapa: construir, comprar, configurar, alterar o processo, experimentar ou parar. Ele reúne:

- declaração do problema, do público e do resultado desejado;
- mapa AS-IS validado, com exceções e sistemas;
- evidências, premissas e dúvidas ainda abertas;
- linha de base do custo e das métricas;
- stakeholders, papéis e autoridade de decisão;
- recorte do MVP e itens explicitamente fora;
- mapa de riscos e experimentos prioritários;
- proposta inicial de arquitetura, com trade-offs;
- plano de medição, operação e aprendizagem;
- recomendação final.

[INSERIR DIAGRAMA 03 — “Decisão ao fim da descoberta”: uma caixa central à esquerda, “Descoberta concluída”, com seis setas saindo para caixas empilhadas à direita: “Construir sob medida”, “Comprar solução pronta”, “Configurar ferramenta existente”, “Mudar o processo”, “Experimentar mais”, “Parar a iniciativa”. Cada caixa traz, em letra pequena, o gatilho: “Processo diferencia o negócio”, “Necessidade comum”, “Ferramenta já atende”, “Problema não é software”, “Premissa ainda aberta”, “Custo não se justifica”.]

O nível de detalhe depende da criticidade e da reversibilidade. Um fluxo interno de baixo impacto pede menos formalidade do que um sistema que movimenta dinheiro, trata dados sensíveis ou sustenta uma operação essencial. O objetivo não é produzir documentos, e sim dar às pessoas certas informação suficiente para assumir a próxima etapa de forma consciente.

### Quanto tempo deve durar a descoberta?

Não existe duração universal: o tempo deve ser proporcional à incerteza, à criticidade, ao número de participantes e ao custo de uma decisão errada. Defina perguntas e critérios de saída antes de começar. A descoberta pode terminar quando o time entende problema, usuários, restrições, linha de base, riscos e o primeiro experimento.

Se ainda existe uma premissa capaz de invalidar tudo, investigue-a antes de avançar.

### A descoberta substitui a especificação de requisitos?

Não. A descoberta melhora a origem e a prioridade dos requisitos, mas regras de negócio, critérios de aceitação, requisitos não funcionais e detalhes técnicos continuam necessários no momento adequado. A diferença é que passam a servir a um problema e a um objetivo compartilhados, e podem evoluir conforme surgem evidências.

### Quando vale comprar um software pronto em vez de desenvolver?

Comprar tende a ser melhor quando a necessidade é comum, a ferramenta atende aos requisitos essenciais e o custo de adaptação, integração, dependência e operação é aceitável. O sob medida faz sentido quando o processo diferencia o negócio, exige integração ou regras específicas e controlar a evolução compensa o custo total.

A descoberta deve comparar as opções, e não defender uma delas de antemão.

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

Se várias respostas forem "não", o projeto não precisa parar. As próximas tarefas é que devem gerar conhecimento, em vez de acumular funcionalidades.

## Sobre o autor

[Matheus Lobo Camara](/autor/matheus-lobo) é CTO e Software Engineer da Korventi Technologies e responde pela direção técnica da empresa. Sua atuação reúne engenharia, produto e inteligência artificial na construção de software, sistemas e automações orientados ao contexto do negócio. O portfólio publicado da Korventi inclui iniciativas em logística, presença digital para fornecimento de peças, governo, educação mobile, fintech, atendimento com IA e gestão pública.

## Fontes primárias e referências oficiais

- GOV.UK Service Manual — How the discovery phase works: https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works
- GOV.UK Service Manual — User research in discovery: https://www.gov.uk/service-manual/user-research/user-research-in-discovery
- GOV.UK Service Manual — How the alpha phase works: https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works
- Object Management Group — BPMN 2.0.2: https://www.omg.org/spec/BPMN/2.0.2/
- Scrum Guides — The 2020 Scrum Guide: https://scrumguides.org/scrum-guide.html
- CISA — Secure by Design: https://www.cisa.gov/securebydesign
