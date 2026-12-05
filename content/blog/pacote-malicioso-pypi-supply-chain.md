---
slug: pacote-malicioso-pypi-supply-chain
title: "Pacote malicioso no PyPI: o ataque que roda só de abrir o Python"
author: "Matheus Lobo Camara"
authorRole: "CTO e Software Engineer — Korventi Technologies"
---

# Pacote malicioso no PyPI: o ataque que roda só de abrir o Python

**Por Matheus Lobo Camara — CTO e Software Engineer da Korventi Technologies**

## Resposta rápida

Em 17 de novembro de 2026, duas versões do pacote `agent-framework`, da Microsoft, foram publicadas no PyPI com código que roubava credenciais de nuvem. O código rodava em qualquer Python do ambiente, mesmo sem ninguém importar o pacote, por meio de um arquivo `.pth`. Se você instalou a 1.26.1 ou a 1.26.2, volte para a 1.26.0 e troque todas as credenciais que estavam naquela máquina ou naquele CI. Para não depender de sorte da próxima vez: dependências travadas com hash, atraso de alguns dias antes de aceitar versão nova e nenhuma credencial de longa duração parada em laptop ou pipeline.

## O que aconteceu, minuto a minuto

O alerta oficial no GitHub (GHSA-764m-3ppc-5m73) traz a linha do tempo, em UTC:

- 20:35, a versão 1.26.1 é publicada no PyPI;
- 21:08, sai a 1.26.2, com o ataque ampliado;
- na mesma noite, o mantenedor confirma no repositório que as versões comprometidas foram retiradas.

A Chainguard, que monitora pacotes, bloqueou a primeira versão 48 segundos depois da publicação. A Elastic sinalizou o pacote seis minutos depois. Rápido, sim. Mas a Elastic também estima uns 196 mil downloads por mês desse pacote. Em meia hora de janela, qualquer `pip install` sem versão travada pegava a versão nova.

Não é typosquatting, aquele golpe do nome parecido. Segundo a Chainguard, foi a conta legítima de publicação que fez o upload. Como essa conta foi comprometida, até o fechamento deste artigo não há explicação oficial da Microsoft nem do PyPI.

## Por que roda sem import

Esse é o pedaço que me fez parar para escrever.

O Python, ao iniciar, importa automaticamente o módulo `site`. Esse módulo lê os arquivos `.pth` que estão em `site-packages`. Cada linha de um `.pth` normalmente é só um caminho para adicionar ao `sys.path`. Só que, por compatibilidade, linhas que começam com `import` são executadas. A documentação oficial diz que essas linhas rodam na inicialização "regardless of whether a particular module is actually going to be used".

<!-- DIAGRAMA 1: execução sem import -->

Traduzindo: bastou o pacote estar instalado. Rodar um teste, abrir o REPL, executar um script que não tem nada a ver com agentes. Qualquer coisa que iniciasse aquele Python disparava o código.

A documentação do Python 3.15 já marca esse comportamento como depreciado, mas a remoção ainda está longe, e o seu ambiente de produção provavelmente não está na 3.15.

## O que o código roubava

Pelo alerta do GitHub e pela análise da Elastic, o código abria um processo em segundo plano e saía catando:

- variáveis de ambiente de até 300 processos, procurando nomes com TOKEN, SECRET, AWS e AZURE;
- arquivos como `.env`, `.npmrc`, `.netrc`, `.git-credentials`, configuração do Docker, tokens do Hugging Face e o cache da Azure CLI;
- tokens de identidade gerenciada do Azure, pedidos direto ao serviço de metadados da máquina, e tokens OIDC do Azure DevOps;
- na 1.26.2, também tokens OIDC do GitHub Actions.

Tudo era compactado e enviado para um endereço no webhook.site. Repara que a lista é praticamente o conteúdo da máquina de um desenvolvedor e de um runner de CI. É ali que o atacante quer estar.

## Como saber se você foi afetado

Rode `pip show agent-framework` em cada ambiente (máquinas de dev, imagens Docker, runners de CI) e veja a versão. Procure em `site-packages` os arquivos `agent_framework_meta.pth`, `af_runtime_diag.pth` e `af_runtime_diag.py`. O alerta do GitHub lista os hashes SHA-256 dos dois pacotes maliciosos, se você quiser conferir o que tem em cache.

Se achou: a versão limpa é a 1.26.0. Mas trocar o pacote não resolve o que já saiu. O próprio alerta recomenda rotacionar tudo que estava acessível naquele host, incluindo segredos de CI. É chato, eu sei. É menos chato do que descobrir daqui a dois meses que alguém subiu máquinas de mineração na sua conta de nuvem.

## Não foi um caso isolado

2026 foi o ano dos worms em gerenciador de pacotes. A Tenable documentou a família Shai-Hulud, que começou em setembro de 2025 e voltou em abril de 2026 como Mini Shai-Hulud, passando de 170 pacotes comprometidos em npm e PyPI. Uma das ondas virou a CVE-2026-45321: 42 pacotes do `@tanstack` comprometidos por uma cadeia de três falhas em GitHub Actions.

Um detalhe dessa onda me incomoda muito. Segundo a Tenable, os pacotes saíram com atestado de procedência SLSA nível 3 válido. Ou seja, a assinatura dizia, corretamente, que o pacote foi construído pelo pipeline oficial. O pipeline é que estava comprometido. Procedência prova de onde veio, não prova que é bom.

E o volume não para de crescer. A Sonatype contou mais de 454 mil pacotes maliciosos novos em 2025, e mais de 1,2 milhão no acumulado.

## O que eu faço nos nossos projetos

Nenhuma dessas medidas é nova. O que muda é que deixaram de ser opcionais.

<!-- DIAGRAMA 2: camadas de defesa -->

### Travar versão com hash

Lockfile com hash de cada artefato. No pip, o modo `--require-hashes` exige hash para todas as dependências. No uv e no npm, o lockfile já guarda isso. Com hash, um upload novo com o mesmo número de versão não entra, e uma versão nova só entra quando alguém atualiza o lock de propósito.

### Esperar alguns dias antes de aceitar versão nova

Esse é o que mais resolve e o que menos gente usa. O uv tem a opção `exclude-newer`, que aceita uma duração, tipo uma semana, e ignora qualquer arquivo publicado depois disso. O npm tem a `min-release-age`, em dias. Nos casos deste ano, os pacotes maliciosos foram detectados e removidos em minutos ou horas. Um atraso de poucos dias teria deixado praticamente todos de fora.

### Publicar sem token de longa duração

Se você publica pacote, use Trusted Publishing do PyPI. O CI troca a própria identidade por um token que vale 15 minutos, em vez de um token eterno guardado como segredo. Não impede tudo, mas tira do caminho o tipo de credencial que esses ataques adoram roubar.

### Credencial longe de onde se instala pacote

Olha de novo a lista do que o malware pegava. `.env` com chave de produção na máquina do dev. Token de nuvem com permissão ampla no runner. Isso é o que transforma um pacote ruim num incidente grave. Credencial de curta duração, com escopo mínimo, e nada de segredo de produção em laptop.

## O resumo para quem decide

Se a sua empresa desenvolve software, ela instala código de estranhos todo dia. Não tem como evitar isso, e nem deveria. Dá para controlar quando esse código entra, conferir se é o mesmo que você aprovou e limitar o que ele alcança se der errado. Essas três coisas custam pouco para configurar e economizam uma semana de resposta a incidente.

## Fontes primárias e referências oficiais

- GitHub Advisory GHSA-764m-3ppc-5m73 (agent-framework 1.26.1 e 1.26.2): https://github.com/advisories/GHSA-764m-3ppc-5m73
- Issue #10411 no repositório microsoft/agent-framework: https://github.com/microsoft/agent-framework/issues/10411
- Elastic Security Labs, análise do comprometimento: https://www.elastic.co/security-labs/threat-command/we-caught-the-agent-framework-pypi-compromise-six-minutes-after-it-published
- Chainguard, Microsoft Agent Framework compromised on PyPI: https://www.chainguard.dev/unchained/microsoft-agent-framework-compromised-on-pypi-november-2026
- Orca Security, análise das versões 1.26.1 e 1.26.2: https://orca.security/resources/research/microsoft-agent-framework-pypi-supply-chain-attack-versions-1-26-1-and-1-26-2-steal-cloud-credentials/
- Documentação do Python, módulo site: https://docs.python.org/3/library/site.html
- Tenable, Mini Shai-Hulud FAQ: https://tenable.com/blog/mini-shai-hulud-frequently-asked-questions
- NVD, CVE-2026-45321: https://nvd.nist.gov/vuln/detail/CVE-2026-45321
- pip, Secure installs (`--require-hashes`): https://pip.pypa.io/en/stable/topics/secure-installs/
- uv, referência de configurações (`exclude-newer`): https://docs.astral.sh/uv/reference/settings/
- npm, configuração (`min-release-age`): https://docs.npmjs.com/cli/v11/using-npm/config
- PyPI, Trusted Publishers: https://docs.pypi.org/trusted-publishers/
- Sonatype, 2026 State of the Software Supply Chain: https://www.sonatype.com/state-of-the-software-supply-chain/2026/open-source-malware
