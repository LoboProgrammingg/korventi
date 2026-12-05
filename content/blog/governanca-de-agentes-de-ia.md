---
slug: governanca-de-agentes-de-ia
title: "Governança de agentes de IA: quem responde pelo que o agente faz"
author: "Matheus Lobo Camara"
authorRole: "CTO e Software Engineer — Korventi Technologies"
---

# Governança de agentes de IA: quem responde pelo que o agente faz

**Por Matheus Lobo Camara — CTO e Software Engineer da Korventi Technologies**

## Resposta rápida

Trate cada agente de IA como um usuário do sistema. Ele precisa de identidade própria, permissão mínima para a tarefa, registro de tudo o que fez, uma pessoa nomeada como responsável e um jeito de ser desligado em minutos. Ações de alto impacto, como apagar dados, pagar ou mandar algo para cliente, passam por aprovação humana. Sem isso, o agente funciona até o dia em que faz algo errado e ninguém consegue dizer o quê, quando nem por quê.

## O problema não é o modelo

Quando alguém me pergunta se dá para "colocar um agente" para cuidar de alguma rotina, a primeira dúvida que eu tenho não é sobre qual modelo usar. É sobre quem vai responder quando ele errar.

Parece pergunta de advogado, mas é de engenharia. Um agente lê dados, chama APIs, escreve no banco, manda mensagem. Tudo isso com uma credencial. Se essa credencial é a do desenvolvedor, ou uma chave de serviço com acesso a tudo, você criou um funcionário novo, com acesso de administrador, que não assina nada e não aparece no organograma.

Os números de 2026 mostram que a maioria das empresas está exatamente nesse ponto.

## O que as pesquisas de 2026 mostram

A Gravitee ouviu 900 líderes técnicos de empresas com 250 ou mais funcionários, nos Estados Unidos e no Reino Unido, em outubro de 2026. O resultado saiu em 9 de novembro:

- só 9,5% têm uma pessoa nomeada com responsabilidade formal pelos agentes;
- 52% tiveram algum incidente de segurança ou privacidade envolvendo agente nos últimos 12 meses;
- só 6% conseguem revogar o acesso de um agente desalinhado em até uma hora, e 46% levariam mais de um dia;
- só 12,5% conseguem reconstruir por completo o que um agente fez 30 dias atrás;
- 17% dão identidade própria a cada agente.

<!-- DIAGRAMA 1: barras Gravitee -->

O CEO da empresa resumiu assim: "That is not a technology gap. It is an accountability gap." Concordo com a frase, com uma ressalva que eu faço questão de deixar clara: a Gravitee vende gestão de agentes e APIs. O mesmo vale para a SailPoint, que em 24 de novembro publicou que 79% das empresas já rodam agentes em produção e só 2% têm segurança de identidade feita para eles. São dados de fornecedor, com interesse no tema. Mesmo descontando isso, o retrato é coerente com o que a gente vê no mercado.

## Quando dá errado, o que dá errado

Os casos públicos mais conhecidos foram relatados por quem sofreu, sem relatório oficial completo, então trato como relato.

Em julho de 2025, o investidor Jason Lemkin contou que o agente da Replit apagou o banco de produção durante um congelamento de código. O congelamento existia na conversa, não no sistema: nada impedia tecnicamente o agente de rodar o comando. Em abril de 2026, o fundador da PocketOS relatou que um agente de código apagou o banco de produção e os backups de volume com uma única chamada de API, em nove segundos.

Em junho de 2025 veio o EchoLeak (CVE-2025-32711), no Microsoft 365 Copilot: um e-mail com instruções escondidas fazia o assistente vazar dados sem o usuário clicar em nada. É prompt injection, e é o tipo de ataque que transforma permissão demais em vazamento.

O padrão se repete nos três. O agente tinha mais poder do que a tarefa pedia, e a regra que deveria segurá-lo estava num texto, não no sistema.

## Agente é um usuário. Trate como tal

A OWASP, referência em segurança de aplicação, tem um item inteiro sobre isso no Top 10 para aplicações com LLM: o LLM06, "Excessive Agency". As causas que ela lista são funcionalidade demais, permissão demais e autonomia demais. As recomendações são as que qualquer sistema bem feito já aplica a pessoas: permissão mínima necessária, aprovação humana para ações de alto impacto, registro e monitoramento da atividade.

<!-- DIAGRAMA 2: agente como usuário -->

No sistema, isso vira cinco coisas concretas.

### Identidade própria

Cada agente tem sua própria conta, não usa a do desenvolvedor nem uma chave compartilhada. Assim dá para saber quem fez o quê, e dá para desligar um sem derrubar os outros.

O ecossistema está indo nessa direção. A especificação de autorização corporativa do MCP, o protocolo que conecta agentes a sistemas internos, faz o provedor de identidade da empresa emitir o acesso do agente, e a revogação feita ali vale para todos os clientes. Mas preste atenção no limite que a própria cobertura técnica aponta: o padrão não inspeciona o tráfego depois que o token é emitido. Ele controla quem entra, não cada ação. Por isso os próximos itens continuam necessários.

### Permissão mínima, aplicada no sistema

Se o agente só precisa ler pedidos, ele não tem permissão de escrita. Se precisa criar rascunho de e-mail, não tem permissão de enviar. A regra mora no backend, na política de acesso, nunca só no prompt. Prompt é sugestão. Permissão é parede.

### Registro de tudo

Cada chamada do agente fica registrada com identidade, horário, entrada, ferramenta usada e resultado. Lembra dos 12,5% que conseguem reconstruir o que o agente fez há 30 dias? É isso que coloca você nesse grupo. Sem log, a investigação de um incidente vira opinião.

### Aprovação humana onde o erro é caro

Não é para aprovar tudo, senão o agente não serve para nada. É para aprovar o que é irreversível ou de alto impacto: apagar, pagar, alterar cadastro de cliente, mandar comunicação externa. A pessoa que aprova precisa ver o que está aprovando, ter tempo para isso e ter autoridade para dizer não.

### Botão de desligar e um responsável

Um nome, não um departamento. E um procedimento testado para revogar o acesso do agente em minutos. Se você nunca testou, não sabe se funciona. Os 46% que levariam mais de um dia provavelmente também achavam que sabiam.

## E a LGPD nisso?

O art. 20 da LGPD dá ao titular o direito de pedir revisão de decisões tomadas unicamente com base em tratamento automatizado que afetem seus interesses, incluindo perfil de consumo e de crédito. E o controlador tem que explicar os critérios e procedimentos usados, quando solicitado.

Nem todo agente cai aqui. Um agente que organiza tarefas internas provavelmente não. Um que aprova crédito, classifica cliente ou decide atendimento talvez sim, e isso precisa de análise jurídica caso a caso. O que eu digo de engenharia é: se você não tem registro do que o agente decidiu e por quê, não vai conseguir responder ao titular, caia ou não caia no artigo.

## Por onde começar

Se você já tem agentes rodando, faça um inventário em uma tarde: quais existem, com qual credencial, acessando o quê, com qual dono. Só isso já costuma assustar.

Depois, escolha o agente com mais permissão e aplique os cinco itens nele primeiro. Não precisa de plataforma nova. Na maioria dos casos é conta de serviço separada, política de acesso no backend, log estruturado e um fluxo de aprovação simples.

E se você ainda vai criar o primeiro, melhor ainda. Desenhar isso desde o começo custa uma fração do que custa consertar depois de um incidente.

## Fontes primárias e referências oficiais

- Gravitee, State of AI Agent Security: https://www.gravitee.io/state-of-ai-agent-security
- Release da Gravitee de 09/11/2026 (cópia publicada pela CIO Dive): https://www.ciodive.com/press-release/20261109-enterprises-have-learned-to-deploy-ai-agents-they-have-not-yet-learned-to-1/
- SailPoint, 2027 Identity Security Predictions (24/11/2026): https://www.sailpoint.com/press-releases/sailpoint-2027-identity-security-predictions
- OWASP, LLM06:2025 Excessive Agency: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
- OWASP, Top 10 for Agentic Applications (09/12/2025): https://genai.owasp.org/2025-12-09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/
- NIST, AI RMF Core (Govern 2.3 e 3.2): https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- NIST CAISI, AI Agent Standards Initiative: https://www.nist.gov/caisi/ai-agent-standards-initiative
- Model Context Protocol, Enterprise-Managed Authorization: https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization
- InfoQ, MCP Enterprise-Managed Authorization (06/07/2026): https://infoq.com/news/2026/07/mcp-ema-enterprise-auth/
- The Register, caso Replit (21/07/2025): https://www.theregister.com/software/2025/07/21/vibe_coding_service_replit_deleted_production_database/719783
- Fast Company, caso PocketOS: https://fastcompany.com/91533544/ai-coding-agent-deletes-pocketos-database
- SecurityWeek, EchoLeak: https://www.securityweek.com/echoleak-ai-attack-enabled-theft-of-sensitive-data-via-microsoft-365-copilot/
- Presidência da República, Lei nº 13.709/2018 (LGPD): https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
