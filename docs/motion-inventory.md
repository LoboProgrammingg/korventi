# Auditoria de movimento e tradução para a Korventi

Referência principal auditada em desktop e mobile: [stevenbartlett.com](https://stevenbartlett.com/).

A implementação não reutiliza textos, imagens ou componentes proprietários. Ela traduz o mesmo vocabulário de direção de arte — tipografia monumental, cortes, contraste, ritmo editorial, camadas e scroll narrativo — para a identidade e o conteúdo da Korventi.

## Leitura seção por seção

| Momento da referência | Estrutura e comportamento observados | Reinterpretação Korventi |
| --- | --- | --- |
| Carregamento | Nome em faixas recortadas, movimento divergente e entrada longa, com ciclos CSS próximos de 6/12 s | Loader de 2,2 s na primeira sessão: três cortes de `KORVENTI`, anéis concêntricos, monograma no ponto de encontro e contador de progresso |
| Primeiro viewport | Tipografia estreita em escala extrema, imagem/nome parcialmente fora do quadro e composição em movimento contínuo | Hero cinética de 125vh: três fatias tipográficas, núcleo orbital e mensagem comercial que entra por linhas; o scroll separa as faixas, gira os anéis e transforma o fundo em cobre |
| Cabeçalho e menu | Cabeçalho fixo; painel lateral cobre parte da tela; transição em aproximadamente 0,8 s e itens escalonados | Header fixo com contraste adaptativo; painel Cobre Korventi em 0,7 s, links com 70 ms de stagger, foco preso, Escape e bloqueio de scroll |
| Introdução pessoal | Retrato editorial ao lado de uma declaração grande; palavras recebem contraste durante o scroll; imagem com recorte/parallax | Matheus aparece como autoridade técnica da empresa, não como currículo isolado; texto palavra a palavra, foto monocromática recortada e deslocamento vertical sutil |
| Bloco editorial | Grade assimétrica de cards, entradas longas via AOS, zoom/desaturação no hover e títulos grandes | Seis campanhas visuais autorais; reveal por `clip-path` em 1,15 s, parallax interno e hover de 0,65 s com cobre apenas como sinal |
| Narrativa/timeline | Linha vertical, imagens alternadas, blur/escala e parallax à medida que cada etapa ocupa o viewport | Cinco princípios em uma timeline de 5,5 telas: trilho central preenchido pelo scroll, nós numerados e itens que saem do blur para o foco |
| Seção clara | Troca brusca para fundo branco; conteúdo percorre horizontalmente; no mobile vira carrossel por toque | Portfólio em marfim: track horizontal fixado no desktop e `scroll-snap` nativo no mobile, com oito projetos e um fechamento de ciclo |
| Mosaico em movimento | Duas esteiras visuais em sentidos opostos, sobreposição escura e mensagem central fixa | Duas faixas de imagens tecnológicas em 38/42 s, sentidos opostos, profundidade baixa e mensagem sobre arquitetura unificada |
| Encerramento | Imagem grande em camadas, alto contraste e chamada monumental | Câmara de sistemas autoral, reveal de imagem, título em duas linhas e CTA horizontal de alta presença |

## Ritmo e easing

- Loader: 0,9 s na primeira visita da sessão e 0,4 s nas seguintes; removido com `prefers-reduced-motion`.
- Entrada do Hero: faixas entre 0,45 e 0,78 s, em paralelo com o wipe do loader; cópia e CTAs usam stagger curto e `power4.out`.
- Hero no scroll: pin de aproximadamente 125% do viewport, `scrub: 1`, escala e rotação contínuas.
- Menu: 0,7 s com `cubic-bezier(.76,0,.24,1)`; links entram a cada 70 ms.
- Reveals editoriais: 0,85–1,15 s, normalmente `power3.out`/`power4.out`.
- Hovers: 0,35–0,65 s; nenhuma animação bloqueia leitura ou navegação.
- Timeline: progresso e foco sincronizados ao scroll com scrub de 0,8–1,1 s.
- Esteiras: movimento linear de 38 e 42 s para não competir com o conteúdo.

## Adaptação mobile

- Hero reorganizada verticalmente, mantendo tipografia cinética e núcleo sem esmagar a mensagem.
- Sem cursor personalizado e sem pinning horizontal forçado.
- Retrato e conteúdo empilhados; tamanhos e espaçamentos recalculados para 390 px.
- Cards e projetos viram faixas horizontais com `scroll-snap`, inércia nativa e área de toque ampla.
- Timeline passa para uma única coluna com trilho lateral, preservando sequência e leitura.
- Parallax, rotações e deslocamentos têm amplitude menor.
- Com `prefers-reduced-motion: reduce`, Lenis, pins, reveals fragmentados, parallax, loader e esteiras são removidos; todo conteúdo permanece visível e navegável.

## Sistema visual adotado

O azul foi substituído por **Cobre Korventi `#FF5A24`**, apoiado por preto núcleo `#050505`, grafite `#101010`, marfim técnico `#F0EEE8` e cinzas metálicos. O cobre foi escolhido como ativo de memória: comunica energia, condução, transformação e movimento sem cair no código visual azul já saturado no setor de tecnologia.
