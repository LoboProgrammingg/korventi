<div align="center">

  # Korventi Technologies
  ### Software, Systems & AI — Institutional Engine & Portfolio

  [![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
  [![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/gsap/)
  [![License](https://img.shields.io/badge/License-Proprietary-FF5A24?style=for-the-badge)](#licença)

  <br />

  **Plataforma institucional e mostruário tecnológico de alta performance da Korventi Technologies.**  
  Projetada com arquitetura de animação cinética, renderização ultra-fluida e padrões corporativos de acessibilidade.

  [Ver Produção (Vercel)](https://korventi.vercel.app) | [Inventário de Movimento](docs/motion-inventory.md) | [Liderança Técnica](#liderança-técnica-e-autoria)

</div>

---

## Sobre a Korventi Technologies

A **Korventi Technologies** é uma empresa especializada no desenvolvimento de softwares escaláveis, arquiteturas de sistemas críticos e soluções avançadas de Inteligência Artificial. Este repositório contém a engine web institucional da marca.

---

## Liderança Técnica e Autoria

<div align="center">
  <img src="public/brand/matheus-editorial.webp" alt="Matheus Lobo" width="160" style="border-radius: 50%; border: 3px solid #FF5A24;" />

  ### **Matheus Lobo**
  **Founder & Lead Software Architect — Korventi Technologies**
  **CTO & Cofundador — [WebFrete](https://www.webfrete.com)**

  [![GitHub](https://img.shields.io/badge/GitHub-LoboProgrammingg-181717?style=flat-square&logo=github)](https://github.com/LoboProgrammingg)
  [![LinkedIn](https://img.shields.io/badge/LinkedIn-Matheus%20Lobo-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/matheuslobocamara)
  [![Enterprise](https://img.shields.io/badge/Company-Korventi%20Technologies-FF5A24?style=flat-square)](https://korventi.vercel.app)
  [![WebFrete](https://img.shields.io/badge/CTO-WebFrete-0052CC?style=flat-square)](https://www.webfrete.com)

</div>

---

## Direção de Arte e Identidade Visual

* **Cor Proprietária:** Cobre Korventi (`#FF5A24`) — símbolo de energia e condução tecnológica.
* **Paleta de Base:** Preto Núcleo (`#050505`), Grafite Deep (`#101010`) e Marfim Técnico (`#F0EEE8`).
* **Tipografia Editorial:** `Barlow Condensed` (escala e impacto visual) + `Manrope` (leitura fluida).
* **Engenharia de Movimento:**
  * Loader tipográfico com transição suave;
  * Hero cinética com ancoragem (`ScrollTrigger`);
  * Revelações sintáticas palavra-por-palavra;
  * Galeria horizontal de portfólio com rolagem física `Lenis`;
  * Parallax e esteiras de alta fidelidade.
* **Acessibilidade de Grau Enterprise:**
  * Suporte nativo a `prefers-reduced-motion`;
  * Focus traps interativos e *skip links*;
  * Suporte completo à navegação por teclado e leitores de tela.

---

## Estrutura do Projeto

```
korventi/
├── app/                  # Rotas e Páginas (Next.js App Router)
├── components/           # Componentes UI (Design System Korventi)
├── data/                 # Modelos de Dados e Conteúdos Estáticos
├── docs/                 # Documentação de Animações e Inventário Cinético
├── public/               # Ativos Estáticos (Branding, Imagens v2)
│   └── brand/            # Identidade Visual e Retrato do Fundador
├── scripts/              # Utilitários de Build e Verificação
└── styles/               # Tokens de CSS e Variáveis de Animação
```

---

## Instalação e Desenvolvimento Local

### Pré-requisitos
* **Node.js** `>= 20.0.0`
* **npm** `>= 10.0.0`

### 1. Clonar o Repositório
```bash
git clone https://github.com/LoboProgrammingg/korventi.git
cd korventi
```

### 2. Instalar Dependências
```bash
npm ci
```

### 3. Iniciar Servidor de Desenvolvimento
```bash
npm run dev
```
Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## Suíte de Testes e Qualidade de Código

Para garantir integridade de tipos, padrões de linting e build de produção:

```bash
# Verificação de Tipos TypeScript
npm run typecheck

# Análise Estática de Código (ESLint)
npm run lint

# Build de Produção
npm run build
```

---

## Publicação e Deploy (Vercel)

1. Defina a variável de ambiente `NEXT_PUBLIC_SITE_URL` com o domínio final.
2. Execute o deploy de staging/produção:
```bash
vercel --prod
```
3. Endereço oficial de demonstração: [korventi.vercel.app](https://korventi.vercel.app)

---

## Licença

Direitos Reservados (c) **Korventi Technologies** & **Matheus Lobo**.  
Todo o conteúdo, arte e código deste repositório representam a propriedade intelectual institucional da Korventi.


