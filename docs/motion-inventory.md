# Inventário de movimento — Korventi (dezembro de 2026)

Papéis fixos, um dono por elemento:

| Biblioteca | Faz | Não faz |
| --- | --- | --- |
| GSAP 3 + ScrollTrigger + Lenis | scroll, pin, scrub, entrada do hero, desenho dos diagramas (DrawSVG), loop único (`gsap.ticker`) | micro-interação de UI React |
| Three.js (`three`, WebGLRenderer) | cena do hero: núcleo, órbitas e a palavra KORVENTI em partículas | ler scroll por conta própria (lê `coreState`, escrito pela timeline do GSAP) |
| Motion (`motion/react`) | seta dos botões do hero, menu (`AnimatePresence`) | qualquer nó que o GSAP transforma |
| CSS | hover/foco simples, entrada tipográfica, fade do canvas | — |

Todo quadro animado passa por `runWhileVisible` (`components/home/frame.ts`), que roda no `gsap.ticker` só com o elemento na tela e a aba visível.

## Home

| Momento | O que acontece | Mobile | Movimento reduzido |
| --- | --- | --- | --- |
| Loader | contador e barra, 1 s | igual | removido |
| Abertura do hero | partículas saem do núcleo e formam KORVENTI (2,4 s), depois a palavra endurece (0,7 s). Se o Three chega depois de 4 s, a palavra HTML aparece e a cena assume já formada | igual | palavra HTML estática, núcleo em um quadro parado |
| Cursor no hero | letras viram partículas numa zona ao redor do cursor; com o mouse parado a zona fecha | zona passeia sozinha (sem cursor) | — |
| Scroll do hero (pin) | a palavra volta ao núcleo (`gather`), o núcleo se abre em poeira (`progress`) e o campo vira preto (íris) | igual, sem pin em telas baixas | sem pin |
| Manifesto | frase acende palavra a palavra (scrub) | igual | texto pleno |
| Capacidades | linha ativa no hover; título redigitado (ScrambleText) | linha ativa ao cruzar o meio da tela | sem redigitação |
| Processo | cada cartão empilha (sticky) e o diagrama se desenha: linhas (DrawSVG), depois preenchimentos e rótulos | cartões no fluxo normal, diagrama vertical | diagrama completo, sem desenho |
| Projetos | trilha horizontal com pin e scrub | scroll-snap nativo | rolagem nativa |
| Encerramento | foto abre por `clip-path`, nome entra por linha | igual | estático |

## Blog, artigo e autor

Sem animação nem transição (`app/blog/blog.css`). O sumário só marca a seção atual (`aria-current`), sem movimento.
