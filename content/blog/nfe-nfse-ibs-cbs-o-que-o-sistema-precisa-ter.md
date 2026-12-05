---
slug: nfe-nfse-ibs-cbs-o-que-o-sistema-precisa-ter
title: "NF-e e NFS-e com IBS e CBS: o que o seu sistema precisa ter agora"
author: "Matheus Lobo Camara"
authorRole: "CTO e Software Engineer — Korventi Technologies"
---

# NF-e e NFS-e com IBS e CBS: o que o seu sistema precisa ter agora

**Por Matheus Lobo Camara — CTO e Software Engineer da Korventi Technologies**

## Resposta rápida

Desde 3 de agosto de 2026 a NF-e e a NFC-e já têm obrigação de informar IBS e CBS. A nota sem esses campos ainda não está sendo rejeitada, porque a regra de rejeição foi adiada sem data, mas a obrigação de preencher continua de pé. Para NFS-e o calendário foi dividido por tipo de serviço e vai até 1º de março de 2027. O que o seu sistema precisa hoje: CST e cClassTrib em cada produto e serviço, o grupo IBS/CBS montado no XML e testes em homologação na UF e no município onde você emite.

## O que mudou em 2026, em uma frase

2026 é o ano-teste da reforma tributária. A Lei Complementar 214/2025 fixou uma CBS de 0,9% (art. 346) e um IBS de 0,1% (art. 343) para os fatos geradores deste ano. Parece pouco, e é de propósito: o valor serve para o Fisco calibrar o sistema.

O detalhe que muita gente leu pela metade está no art. 348. Quem cumpre as obrigações acessórias fica dispensado de recolher o IBS e a CBS de 2026. E o que eventualmente for recolhido pode ser compensado com PIS/Cofins do mesmo período. Ou seja, o dinheiro quase não muda de mão este ano. O que muda é o documento fiscal. E documento fiscal é sistema.

Os optantes do Simples Nacional ficaram fora dessas alíquotas de teste (art. 348, III, c), mas não ficaram fora do cronograma de documentos, como você vai ver abaixo.

## O calendário que vale hoje

Aqui mora a confusão. O cronograma saiu no Ato Conjunto RFB/CGIBS nº 4, de 30 de julho de 2026. Em 11 de novembro veio o Ato Conjunto nº 7 e mexeu em várias datas. O comunicado oficial que circulou em agosto, e que muita gente salvou no grupo do contador, ainda mostra as datas antigas para NFS-e.

Juntando os dois atos, o quadro fica assim:

| Documento | Obrigatório a partir de |
|---|---|
| NF-e (modelo 55) e NFC-e (modelo 65) | 03/08/2026 |
| CT-e, CT-e OS, MDF-e, NF3e e similares | 03/08/2026 |
| NFCom | 01/10/2026 |
| NF-e de contribuinte de IBS/CBS que não é contribuinte de ICMS | 01/12/2026 |
| NF-e de importação e NF-e de combustível monofásico | 01/01/2027 |
| NFS-e de bens imateriais, locações e demais serviços listados no Ato 7 | 01/01/2027 |
| NFS-e de plataformas digitais (itens 1.03, 1.05, 1.09 e 16.01 da LC 116) | 01/03/2027 |
| Simples Nacional | 01/01/2027 ou 01/03/2027, conforme a hipótese |

<!-- DIAGRAMA 1: calendário -->

Uma parte das NFS-e de ISS já entrou em 1º de outubro de 2026, pelo Ato 4. Como o Ato 7 redistribuiu as alíneas, minha recomendação é não confiar em resumo, nem neste. Abra o Ato 7, ache a alínea do seu serviço e anote a data. São duas páginas.

Eu mesmo errei isso. Na primeira pesquisa para este artigo eu tinha anotado "NFS-e de plataformas digitais: 1º de dezembro de 2026, já passou". O Ato 7 empurrou para março de 2027. Se até quem está olhando para o assunto todo dia tropeça, imagina quem descobriu a reforma pelo boleto do contador.

## A nota sem IBS e CBS é rejeitada?

Hoje, não. Em 3 de agosto de 2026 a Receita Federal e o Comitê Gestor do IBS publicaram que os documentos "não serão rejeitados na ausência de campos da CBS e do IBS". Na NF-e isso virou regra técnica: a Nota Técnica 2025.002, na versão 1.51, adiou para data indefinida a rejeição 1115, que é justamente a de "Grupo IBSCBS não informado".

Agora, a parte que eu queria que todo dono de empresa lesse duas vezes: adiar a rejeição não é dispensar o preenchimento. A obrigação de informar continua valendo. A Sefaz só não está barrando a nota. O dia em que a rejeição voltar, e ela vai voltar, quem não preencheu para de faturar no mesmo minuto. E a discussão sobre multa por nota emitida sem os campos ainda está em aberto.

Eu trataria a flexibilização como janela de teste, não como férias.

## O que muda dentro do sistema

### Cadastro de produtos e serviços

Cada item da nota passa a carregar um CST de IBS/CBS e um código de classificação tributária, o cClassTrib. A tabela oficial do cClassTrib fica no Portal Nacional da NF-e, na área de documentos, e já mudou algumas vezes. Isso significa duas coisas para o seu sistema. A primeira: o cadastro de produto precisa de campo para isso, com validação. A segunda: a tabela não pode estar escrita no código. Ela tem que vir de uma fonte que você atualiza sem fazer deploy.

Na prática, esse é o trabalho mais chato e mais demorado. Não é técnico, é de classificação. Alguém precisa olhar item por item com o contador. O sistema só ajuda se mostrar o que está sem classificação e impedir que item novo entre sem ela.

### O XML da NF-e

A NT 2025.002, que hoje está na versão 1.53 (outubro de 2026), criou os grupos que carregam o imposto novo dentro do item: gIBSCBS, com os subgrupos gIBS e gCBS, o grupo próprio para tributação monofásica e os totais de IBS, CBS e Imposto Seletivo no fim da nota. Tem também regras novas de validação, como a que barra o grupo IBS/CBS quando o CST informado não permite.

Duas exceções da regra 1115 que valem conhecer: nota de devolução e nota complementar que referencia NF-e emitida antes de 2027. E uma mudança da 1.53 em devolução: a chave da nota original vai no cabeçalho ou no item, nunca nos dois.

Se você usa um emissor de terceiro, a pergunta para o fornecedor é objetiva: "qual versão da NT 2025.002 vocês suportam e em qual data atualizam para a próxima?". Resposta vaga aqui é sinal amarelo.

### A NFS-e Nacional

Do lado dos serviços, a novidade é que o padrão nacional pegou. A página oficial de monitoramento informa a adesão dos 5.571 entes federados. O leiaute com IBS e CBS foi publicado na Nota Técnica SE/CGNFS-e nº 007, de 7 de fevereiro de 2026, com um campo de indicador de operação (cIndOp) baseado no art. 11 da LC 214.

Aderir ao convênio, porém, não quer dizer que a prefeitura do seu cliente já opera igual às outras. Quem emite em vários municípios ainda precisa testar município por município.

## Um roteiro de quatro semanas

Não é receita de bolo, é a ordem em que eu atacaria se o sistema fosse meu:

1. Semana 1: inventário. Liste todos os pontos que emitem documento fiscal (ERP, e-commerce, PDV, emissor de NFS-e, integrações) e a versão de leiaute de cada um.
2. Semana 2: cadastro. Crie os campos de CST e cClassTrib, carregue a tabela oficial e gere a lista de itens sem classificação para o contador.
3. Semana 3: emissão. Monte os grupos de IBS/CBS no XML e emita em homologação. A própria NT avisa que a implantação em homologação pode variar por UF, então teste em cada estado onde você opera.
4. Semana 4: monitoramento. Coloque alerta para rejeição por motivo, separe as notas emitidas sem o grupo e acompanhe o Portal Nacional para novas versões de NT.

Se a sua empresa é do Simples ou só presta serviço, a pressa é menor, mas a ordem é a mesma. Você só ganhou alguns meses.

<!-- DIAGRAMA 2: do cadastro à nota -->

## E 2027?

A partir de 1º de janeiro de 2027 o IBS passa a 0,05% estadual mais 0,05% municipal (art. 344), a CBS sai do modo teste (art. 347) e começam as revogações de dispositivos das leis do PIS e da Cofins (art. 542). É também quando entram NF-e de importação, monofásico e boa parte das NFS-e.

O que eu digo para quem me pergunta é simples: o sistema que estiver pronto em março de 2027 vai passar pela transição sem drama. O que deixar para a última semana vai virar planilha paralela, e planilha paralela em fiscal costuma terminar em autuação.

## Fontes primárias e referências oficiais

- Lei Complementar nº 214/2025, texto atualizado (Câmara dos Deputados): https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.pdf
- Ato Conjunto RFB/CGIBS nº 4, de 30/07/2026: https://www.cgibs.gov.br/upload/arquivos/202607/31091735-20260730-16h30-ato-conjunto-rfb-cgibs-na-c2-ba-4-260731-090909.pdf
- Ato Conjunto RFB/CGIBS nº 7, de 11/11/2026: https://www.cgibs.gov.br/upload/arquivos/202611/13061456-ato-conjunto-7-rfb-cgibs-alteracao-ato-4.pdf
- Ministério da Fazenda, Receita Federal e CGIBS flexibilizarão obrigatoriedade de informações em documentos fiscais (03/08/2026): https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/agosto/receita-federal-e-cgibs-flexibilizarao-obrigatoriedade-de-informacoes-em-documentos-fiscais
- Ato Técnico Conjunto RFB/CGIBS nº 1/2026: https://www.cgibs.gov.br/upload/arquivos/202608/01153321-am-ato-tecnico-conjunto-rfb-e-cgibs-ratificacao-nts-dfes-revisao-assinado.pdf
- Nota Técnica 2025.002-RTC v1.53 (NF-e/NFC-e, IBS, CBS e IS): https://www.reformatributaria.com/wp-content/uploads/2026/10/NT_2025.002_v1.53_RTC_NF-e_IBS_CBS_IS.pdf
- NFS-e Nacional, monitoramento de adesões: https://www.gov.br/nfse/pt-br/municipios/monitoramento-adesoes
- Nota Técnica SE/CGNFS-e nº 007 v1.0 (07/02/2026): https://www.gov.br/nfse/pt-br/biblioteca/documentacao-tecnica/rtc/nt-007-se-cgnfse-v1-0.pdf
