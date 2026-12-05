/* Diagrams are content: each one is a small spec (kind + labels) that components/diagram.tsx draws.
   Visual grammar from docs/design/referencia-diagramas.png: ink outlines, condensed caps labels,
   numbered orange markers, one orange element for emphasis, an optional ink panel. */

type DiagramBase = {
  title: string;
  caption: string;
  /* Spoken description of the whole figure, for assistive technology. */
  label: string;
  dark?: boolean;
};

/* loop draws a return arrow from step loopFrom (default: last) back to loopTo (default: first). */
export type FlowDiagram = DiagramBase & {
  kind: "flow";
  steps: string[];
  loop?: string;
  loopFrom?: number;
  loopTo?: number;
  highlight?: number;
};
export type StackDiagram = DiagramBase & { kind: "stack"; layers: string[]; highlight?: number };
export type MatrixDiagram = DiagramBase & {
  kind: "matrix";
  x: string;
  y: string;
  /* top-left, top-right, bottom-left, bottom-right */
  cells: [string, string, string, string];
  highlight?: number;
};
export type FunnelDiagram = DiagramBase & { kind: "funnel"; levels: string[]; highlight?: number };
export type TimelineDiagram = DiagramBase & { kind: "timeline"; points: string[]; current?: number };
export type HubDiagram = DiagramBase & { kind: "hub"; core: string; nodes: string[]; highlight?: number };
/* Ascending steps, left to right; the optional axis runs underneath (from → to). */
export type LadderDiagram = DiagramBase & { kind: "ladder"; steps: string[]; axis?: [string, string]; highlight?: number };
/* Bars around a zero line; value sets the length, display is the printed figure. */
export type BarsDiagram = DiagramBase & {
  kind: "bars";
  axis: string;
  bars: { label: string; value: number; display: string; note?: string }[];
  stamp?: string;
};
/* A chain that reaches a decision and splits into lanes. */
export type ForkDiagram = DiagramBase & {
  kind: "fork";
  start: string[];
  decision: string;
  lanes: { label: string; steps: string[] }[];
};
export type CycleDiagram = DiagramBase & { kind: "cycle"; steps: string[]; highlight?: number };

export type DiagramSpec =
  | FlowDiagram
  | StackDiagram
  | MatrixDiagram
  | FunnelDiagram
  | TimelineDiagram
  | HubDiagram
  | CycleDiagram
  | LadderDiagram
  | BarsDiagram
  | ForkDiagram;

/* Blog — figures referenced in the articles by `[INSERIR DIAGRAMA 0N …]`, in order of appearance. */
export const articleDiagrams: Record<string, DiagramSpec[]> = {
  "software-nao-comeca-no-codigo": [
    {
      kind: "flow",
      title: "Do problema à métrica",
      caption: "A solução é uma hipótese. O indicador fecha o ciclo e mostra se ela produziu a mudança esperada.",
      label: "Fluxo de problema observado para hipótese causal, intervenção proposta e indicador de resultado, com retorno do indicador para a hipótese",
      steps: ["Problema observado", "Hipótese causal", "Intervenção proposta", "Indicador de resultado"],
      loop: "Aprende e ajusta",
      loopTo: 1,
    },
    {
      kind: "matrix",
      title: "Matriz impacto × esforço",
      caption: "Organiza a conversa sobre o recorte do MVP. Não substitui a análise de risco.",
      label: "Matriz com impacto no eixo vertical e esforço no horizontal; alto impacto e baixo esforço em destaque como candidato inicial",
      x: "Esforço",
      y: "Impacto",
      cells: ["Candidato inicial", "Planejar com cuidado", "Fazer se sobrar", "Evitar por ora"],
      highlight: 0,
    },
    {
      kind: "hub",
      title: "Decisão ao fim da descoberta",
      caption: "Construir é uma das saídas possíveis. Parar também é um resultado legítimo da descoberta.",
      label: "Descoberta concluída ao centro, ligada a construir sob medida, comprar pronto, configurar ferramenta, mudar o processo, experimentar mais e parar",
      core: "Descoberta",
      nodes: ["Construir sob medida", "Comprar pronta", "Configurar existente", "Parar a iniciativa", "Experimentar mais", "Mudar o processo"],
    },
  ],
  "ia-util-vive-dentro-do-processo": [
    {
      kind: "flow",
      title: "IA dentro do processo",
      caption: "O modelo é uma etapa entre dados autorizados, regras, revisão humana e telemetria, sob segurança e governança.",
      label: "Fluxo de dados autorizados, preparação e contexto, modelo, validação por regras, revisão humana, ação no sistema e telemetria, com retorno da telemetria para o contexto",
      steps: ["Dados autorizados", "Contexto", "Modelo", "Validação por regras", "Revisão humana", "Ação no sistema", "Telemetria"],
      loop: "Aprendizagem",
      loopTo: 1,
    },
    {
      kind: "ladder",
      title: "Escada de autonomia",
      caption: "Quanto maior o impacto da falha e menor a reversibilidade, mais baixo o degrau. Interromper deve ser possível em todos.",
      label: "Cinco degraus ascendentes: sugestão, rascunho editável, ação após aprovação, ação limitada auditada e autonomia ampliada",
      steps: ["Sugestão", "Rascunho editável", "Ação após aprovação", "Ação limitada auditada", "Autonomia ampliada"],
      axis: ["Mais supervisão", "Menos supervisão"],
    },
    {
      kind: "timeline",
      title: "Do piloto à produção",
      caption: "Cada etapa só avança com o critério atingido. A supervisão humana diminui conforme a evidência cresce.",
      label: "Linha do tempo: avaliação offline, execução em sombra, uso assistido, expansão gradual e autonomia adicional",
      points: ["Avaliação offline", "Execução em sombra", "Uso assistido", "Expansão gradual", "Autonomia adicional"],
    },
  ],
  "escala-e-uma-decisao-de-arquitetura": [
    {
      kind: "hub",
      title: "Monólito modular e extração por evidência",
      caption: "Separação lógica antes da física: um módulo só sai do monólito quando há evidência de pressão. Módulos ilustrativos.",
      label: "Aplicação única ao centro com catálogo, preço, pagamento em destaque como módulo extraído e entrega",
      core: "Aplicação única",
      nodes: ["Catálogo", "Preço", "Entrega", "Pagamento"],
      highlight: 3,
    },
    {
      kind: "fork",
      title: "Mapa de gargalo",
      caption: "Tráfego, latência e erros na API; saturação no banco; profundidade e idade na fila. Localize a pressão e acompanhe o deslocamento.",
      label: "Cliente para API; se a tarefa aceita resposta posterior, segue para fila e workers; se não, para cache e banco ou integração",
      start: ["Cliente", "API"],
      decision: "Aceita resposta posterior?",
      lanes: [
        { label: "Não", steps: ["Cache", "Banco ou integração"] },
        { label: "Sim", steps: ["Fila", "Workers"] },
      ],
    },
    {
      kind: "ladder",
      title: "Roteiro de evolução arquitetural",
      caption: "Etapas revisáveis: otimização e separação só com medição, e a revisão reabre o ciclo.",
      label: "Sete etapas ascendentes: clareza do domínio, linha de base, capacidade simples, resiliência e entrega, otimização dirigida, separação seletiva e revisão contínua",
      steps: ["Clareza do domínio", "Linha de base", "Capacidade simples", "Resiliência e entrega", "Otimização dirigida", "Separação seletiva", "Revisão contínua"],
    },
  ],
  "software-sob-medida-ou-sistema-pronto": [
    {
      kind: "ladder",
      title: "Mapa de escolha",
      caption: "Quanto mais a capacidade diferencia o negócio, mais ela pede código próprio. Combinar comprar e construir vale em qualquer ponto.",
      label: "Espectro de SaaS pronto, passando por configurável ou low-code, até sob medida, de mais padronização para mais diferenciação",
      steps: ["SaaS pronto", "Configurável ou low-code", "Sob medida"],
      axis: ["Processo padronizado", "Capacidade que diferencia"],
    },
    {
      kind: "stack",
      title: "Composição do custo total",
      caption: "O preço de entrada é só uma parcela da decisão. Compare as seis parcelas no mesmo horizonte.",
      label: "Seis parcelas empilhadas do custo total: aquisição em destaque, implantação, operação, evolução, risco esperado e saída",
      layers: ["Aquisição", "Implantação", "Operação", "Evolução", "Risco esperado", "Saída"],
      highlight: 0,
    },
    {
      kind: "timeline",
      title: "Migração em ondas",
      caption: "Critérios objetivos decidem avançar, pausar ou voltar. O legado só sai depois de resolver retenção, auditoria e contingência.",
      label: "Oito etapas: inventariar, fonte de verdade, migrar amostra, piloto, operação paralela, critérios de avanço, ondas de migração e desativar legado",
      points: ["Inventariar", "Fonte de verdade", "Migrar amostra", "Piloto", "Operação paralela", "Critérios de avanço", "Ondas de migração", "Desativar legado"],
    },
  ],
  "automacao-de-processos-como-calcular-roi": [
    {
      kind: "flow",
      title: "Fluxo AS-IS",
      caption: "Um processo pode durar dois dias e somar só quarenta minutos de trabalho. Registre tempo de trabalho e de espera em cada etapa.",
      label: "Fluxo atual: gatilho, triagem, validação, decisão, execução, conferência e resultado, com retrabalho voltando da validação para a triagem",
      steps: ["Gatilho", "Triagem", "Validação", "Decisão", "Execução", "Conferência", "Resultado"],
      loop: "Retrabalho",
      loopFrom: 2,
      loopTo: 1,
    },
    {
      kind: "fork",
      title: "Revisão humana por risco e confiança",
      caption: "Logs e métricas em todos os caminhos, com controle de pausa sobre o fluxo inteiro.",
      label: "Entrada e validações chegam a uma decisão de risco e confiança: baixo risco segue para execução automática; alto risco ou baixa confiança vai para revisão humana",
      start: ["Entrada", "Validações"],
      decision: "Risco e confiança?",
      lanes: [
        { label: "Baixo risco", steps: ["Execução automática", "Resultado"] },
        { label: "Alto risco", steps: ["Revisão humana", "Aprova ou corrige"] },
      ],
    },
    {
      kind: "bars",
      title: "ROI do exemplo em dois cenários",
      caption: "Mesmo custo de 12 meses (R$ 37.200). A taxa de realização decide se o projeto se paga.",
      label: "Barras de ROI em 12 meses: realização de 70 por cento com 49 por cento positivo e realização de 40 por cento com 14,8 por cento negativo",
      axis: "ROI em 12 meses (%)",
      stamp: "Exemplo hipotético",
      bars: [
        { label: "Realização 70%", value: 49, display: "+49,0%", note: "Payback 6,8 meses" },
        { label: "Realização 40%", value: -14.8, display: "−14,8%", note: "Payback 15,6 meses" },
      ],
    },
  ],
  "ddd-domain-driven-design-arquitetura-e-software": [
    {
      kind: "flow",
      title: "Anti-Corruption Layer",
      caption: "A camada traduz o modelo externo antes que ele entre no contexto. Vendas publica para Financeiro em linguagem publicada.",
      label: "Fluxo do sistema legado para a anti-corruption layer em destaque, depois para o contexto de vendas e logística",
      steps: ["Sistema legado", "Anti-Corruption Layer", "Vendas", "Logística"],
      highlight: 1,
    },
    {
      kind: "hub",
      title: "Agregado Pedido",
      caption: "Tudo passa pela raiz: itens não são acessados por fora, e o repositório salva o agregado em uma transação.",
      label: "Raiz Pedido ao centro, ligada a item do pedido, dinheiro como objeto de valor, repositório e serviço de aplicação",
      core: "Pedido",
      nodes: ["ItemPedido", "Dinheiro", "Serviço de aplicação", "PedidoRepository"],
    },
    {
      kind: "stack",
      title: "Camadas e inversão de dependência",
      caption: "As dependências apontam para dentro: o domínio define a interface do repositório e a infraestrutura a implementa.",
      label: "Quatro camadas: apresentação, aplicação, domínio em destaque e infraestrutura",
      layers: ["Apresentação", "Aplicação", "Domínio", "Infraestrutura"],
      highlight: 2,
    },
  ],
  "nfe-nfse-ibs-cbs-o-que-o-sistema-precisa-ter": [
    {
      kind: "timeline",
      title: "IBS e CBS nos documentos fiscais",
      caption: "Datas do Ato Conjunto RFB/CGIBS nº 4 com as mudanças do Ato nº 7. NFS-e varia pela alínea do serviço.",
      label: "Linha do tempo: NF-e e NFC-e em 3 de agosto de 2026, NFCom em 1º de outubro, NF-e de não contribuinte de ICMS em 1º de dezembro, importação e boa parte das NFS-e em 1º de janeiro de 2027, NFS-e de plataformas digitais em 1º de março de 2027",
      points: ["NF-e e NFC-e · 03/08/26", "NFCom · 01/10/26", "NF-e sem ICMS · 01/12/26", "Importação e NFS-e · 01/01/27", "NFS-e plataformas · 01/03/27"],
    },
    {
      kind: "flow",
      title: "Do cadastro à nota aceita",
      caption: "A classificação vem antes do XML. Cada nova versão de nota técnica reabre o ciclo a partir do XML.",
      label: "Fluxo de cadastro com CST e cClassTrib, grupo IBS e CBS no XML, homologação por UF, emissão e monitoramento de rejeições, com retorno ao XML a cada nova nota técnica",
      steps: ["Cadastro com CST e cClassTrib", "Grupo IBS/CBS no XML", "Homologação por UF", "Emissão", "Monitorar rejeições"],
      loop: "Nova versão de NT",
      loopTo: 1,
      highlight: 0,
    },
  ],
  "governanca-de-agentes-de-ia": [
    {
      kind: "bars",
      title: "O que as empresas conseguem fazer hoje",
      caption: "Pesquisa Gravitee com 900 líderes técnicos nos EUA e no Reino Unido, outubro de 2026. Dados de fornecedor.",
      label: "Barras: 17 por cento dão identidade própria ao agente, 12,5 por cento reconstroem o que ele fez há 30 dias, 9,5 por cento têm responsável nomeado e 6 por cento revogam o acesso em até uma hora",
      axis: "% das empresas",
      stamp: "Dados de fornecedor",
      bars: [
        { label: "Identidade própria", value: 17, display: "17%" },
        { label: "Reconstrói 30 dias", value: 12.5, display: "12,5%" },
        { label: "Responsável nomeado", value: 9.5, display: "9,5%" },
        { label: "Revoga em 1 hora", value: 6, display: "6%" },
      ],
    },
    {
      kind: "hub",
      title: "Agente tratado como usuário",
      caption: "Os controles que já valem para pessoas valem para o agente, aplicados no sistema e não no prompt.",
      label: "Agente ao centro ligado a identidade própria, permissão mínima, registro de ações, aprovação humana, revogação rápida e responsável nomeado",
      core: "Agente",
      nodes: ["Identidade própria", "Permissão mínima", "Registro de ações", "Aprovação humana", "Revogação rápida", "Responsável nomeado"],
      highlight: 4,
    },
  ],
  "pacote-malicioso-pypi-supply-chain": [
    {
      kind: "flow",
      title: "Como o pacote executou sem import",
      caption: "O módulo site lê os arquivos .pth na inicialização. Basta o pacote estar instalado.",
      label: "Fluxo: pip install, arquivo .pth em site-packages, Python inicia, código roda sem import, credenciais enviadas",
      steps: ["pip install", "Arquivo .pth em site-packages", "Python inicia", "Código roda sem import", "Credenciais enviadas"],
      highlight: 3,
    },
    {
      kind: "stack",
      title: "Camadas de defesa",
      caption: "Cada camada cobre uma falha diferente. O atraso de versão nova teria deixado de fora os ataques de 2026.",
      label: "Pilha com lock com hash, atraso de versão nova em destaque, publicação sem token longo e credencial curta com escopo mínimo",
      layers: ["Lock com hash", "Atraso de versão nova", "Publicação sem token longo", "Credencial curta e mínima"],
      highlight: 1,
    },
  ],
  "custo-de-ia-por-processo": [
    {
      kind: "flow",
      title: "Para onde vão os tokens",
      caption: "Cada volta do agente é uma chamada nova ao modelo, e cada chamada reenvia boa parte do contexto.",
      label: "Fluxo de pedido, planejamento, chamada de ferramenta, leitura do resultado, revisão e resposta, com retorno da revisão ao planejamento",
      steps: ["Pedido", "Planejamento", "Chamada de ferramenta", "Leitura do resultado", "Revisão", "Resposta"],
      loop: "Nova volta reenvia o contexto",
      loopFrom: 4,
      loopTo: 1,
    },
    {
      kind: "stack",
      title: "Custo por processo concluído",
      caption: "Some todas as camadas e divida pelos processos concluídos com sucesso, não pelas tentativas.",
      label: "Pilha com tokens de entrada e saída, raciocínio e contexto, infraestrutura, e revisão humana e refações em destaque",
      layers: ["Tokens de entrada e saída", "Raciocínio e contexto", "Infraestrutura", "Revisão humana e refações"],
      highlight: 3,
    },
  ],
  "passkeys-login-sem-senha-b2b": [
    {
      kind: "flow",
      title: "Login com passkey",
      caption: "A assinatura carrega o domínio. Em site falso ela não vale, e não há senha ou código para repassar.",
      label: "Fluxo: servidor envia desafio, aparelho assina com a chave privada, navegador inclui o domínio, servidor confere com a chave pública",
      steps: ["Servidor envia desafio", "Aparelho assina", "Navegador inclui o domínio", "Servidor confere a chave pública"],
      highlight: 2,
    },
    {
      kind: "ladder",
      title: "Recuperação de conta",
      caption: "A recuperação nunca pode ser mais fraca que o login. E-mail e SMS reabrem a porta que a passkey fechou.",
      label: "Degraus da mais fraca à mais forte: link por e-mail, código por SMS, códigos de recuperação, validação pelo administrador do cliente e segunda passkey",
      steps: ["Link por e-mail", "Código por SMS", "Códigos de recuperação", "Admin do cliente valida", "Segunda passkey"],
      axis: ["Mais fraca", "Mais forte"],
      highlight: 4,
    },
  ],
};
