type ArticleDiagramProps = {
  slug: string;
  index: number;
};

type DiagramFrameProps = {
  id: string;
  eyebrow: string;
  title: string;
  caption: string;
  label: string;
  variant: string;
  children: React.ReactNode;
};

function DiagramFrame({
  id,
  eyebrow,
  title,
  caption,
  label,
  variant,
  children,
}: DiagramFrameProps) {
  return (
    <figure
      className={`article-diagram article-diagram--${variant}`}
      aria-labelledby={`${id}-title`}
      data-article-figure
    >
      <figcaption>
        <span>{eyebrow}</span>
        <strong id={`${id}-title`}>{title}</strong>
        <p>{caption}</p>
      </figcaption>
      <div className="article-diagram__canvas" role="img" aria-label={label}>
        {children}
      </div>
    </figure>
  );
}

function FlowNodes({ items }: { items: string[] }) {
  return (
    <div className="diagram-flow">
      {items.map((item, index) => (
        <div className="diagram-flow__step" key={item}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{item}</strong>
        </div>
      ))}
    </div>
  );
}

function ProblemToMetric() {
  return (
    <DiagramFrame
      id="problem-metric"
      eyebrow="Mapa de decisão / 01"
      title="Do problema à métrica"
      caption="A solução é uma hipótese. O indicador fecha o ciclo e mostra se ela produziu a mudança esperada."
      label="Fluxo entre problema observado, hipótese causal, intervenção e indicador, com retorno para aprendizagem"
      variant="flow"
    >
      <FlowNodes
        items={[
          "Problema observado",
          "Hipótese causal",
          "Intervenção proposta",
          "Indicador de resultado",
        ]}
      />
      <div className="diagram-return" aria-hidden="true">
        <span>medir</span>
        <i />
        <span>aprender</span>
      </div>
    </DiagramFrame>
  );
}

function ImpactMatrix() {
  return (
    <DiagramFrame
      id="impact-effort"
      eyebrow="Priorização / 02"
      title="Impacto × esforço"
      caption="A matriz organiza a conversa. Dependências, risco e requisitos obrigatórios continuam fazendo parte da decisão."
      label="Matriz de quatro quadrantes entre impacto e esforço, destacando alto impacto e baixo esforço"
      variant="matrix"
    >
      <div className="diagram-matrix">
        <span className="diagram-axis diagram-axis--y">Impacto</span>
        <span className="diagram-axis diagram-axis--x">Esforço</span>
        <div><small>Alto impacto</small><strong>Planejar</strong><span>alto esforço</span></div>
        <div className="is-priority"><small>Alto impacto</small><strong>Começar</strong><span>baixo esforço</span></div>
        <div><small>Baixo impacto</small><strong>Evitar</strong><span>alto esforço</span></div>
        <div><small>Baixo impacto</small><strong>Oportunidade</strong><span>baixo esforço</span></div>
      </div>
    </DiagramFrame>
  );
}

function AiPipeline() {
  return (
    <DiagramFrame
      id="ai-pipeline"
      eyebrow="Sistema sociotécnico / 01"
      title="IA dentro do processo"
      caption="Identidade, segurança e governança envolvem toda a cadeia — do dado autorizado à ação observável."
      label="Pipeline de IA com dados, contexto, modelo, validação, revisão, ação e telemetria"
      variant="pipeline"
    >
      <div className="diagram-governance"><span>Identidade · Segurança · Governança</span>
        <FlowNodes
          items={[
            "Dados autorizados",
            "Contexto",
            "Modelo",
            "Validação",
            "Revisão",
            "Ação",
            "Telemetria",
          ]}
        />
      </div>
    </DiagramFrame>
  );
}

function AutonomyLadder() {
  const steps = [
    ["01", "Sugestão"],
    ["02", "Rascunho editável"],
    ["03", "Ação após aprovação"],
    ["04", "Ação limitada + auditoria"],
    ["05", "Autonomia ampliada"],
  ];
  return (
    <DiagramFrame
      id="autonomy-ladder"
      eyebrow="Controle / 02"
      title="Escada de autonomia"
      caption="Quanto maior o impacto e menor a reversibilidade, mais forte precisa ser a supervisão."
      label="Cinco níveis crescentes de autonomia de IA, da sugestão à autonomia ampliada"
      variant="ladder"
    >
      <div className="diagram-ladder">
        {steps.map(([number, label], index) => (
          <div style={{ "--step": index + 1 } as React.CSSProperties} key={number}>
            <span>{number}</span><strong>{label}</strong>
          </div>
        ))}
      </div>
      <div className="diagram-risk-scales">
        <div><span>Impacto potencial</span><i /><strong>baixo → alto</strong></div>
        <div><span>Reversibilidade</span><i /><strong>alta → baixa</strong></div>
      </div>
    </DiagramFrame>
  );
}

function ModularEvolution() {
  const modules = ["Pedidos", "Clientes", "Preço", "Entrega"];
  return (
    <DiagramFrame
      id="modular-evolution"
      eyebrow="Evolução / 01"
      title="Separação lógica antes da infraestrutura"
      caption="Um limite claro pode continuar no monólito ou se tornar ponto de extração quando surgir evidência operacional."
      label="Monólito com quatro módulos e extração seletiva de um único módulo pressionado"
      variant="modular"
    >
      <div className="diagram-modular">
        <div className="diagram-modular__unit">
          <span>Unidade de deploy</span>
          <div>{modules.map((module) => <strong key={module}>{module}</strong>)}</div>
        </div>
        <div className="diagram-modular__arrow" aria-hidden="true">→</div>
        <div className="diagram-modular__result">
          <div>{modules.slice(0, 3).map((module) => <strong key={module}>{module}</strong>)}</div>
          <strong className="is-extracted">Entrega<br /><small>serviço independente</small></strong>
        </div>
      </div>
    </DiagramFrame>
  );
}

function ObservabilityMap() {
  return (
    <DiagramFrame
      id="observability-map"
      eyebrow="Observabilidade / 02"
      title="Localize a pressão antes de escalá-la"
      caption="Aumentar workers sem conhecer a capacidade da dependência final apenas desloca o gargalo."
      label="Fluxo entre cliente, API, cache, banco, fila e workers com sinais de observabilidade"
      variant="observability"
    >
      <FlowNodes items={["Cliente", "API", "Cache", "Banco / integração"]} />
      <div className="diagram-async"><span>Fila</span><i /><span>Workers</span></div>
      <div className="diagram-signals">
        {["latência", "tráfego", "erros", "saturação", "idade da fila"].map((item) => <span key={item}>{item}</span>)}
      </div>
    </DiagramFrame>
  );
}

function TcoComposition() {
  const costs = ["Aquisição", "Implantação", "Operação", "Evolução", "Risco", "Saída"];
  return (
    <DiagramFrame
      id="tco-composition"
      eyebrow="Custo total / 01"
      title="Preço de entrada é só uma parcela"
      caption="Compare as alternativas no mesmo horizonte, usando premissas da empresa — nunca percentuais universais."
      label="Três colunas de custo total para sistema pronto, configurável e sob medida"
      variant="tco"
    >
      <div className="diagram-tco">
        {["Sistema pronto", "Configurável", "Sob medida"].map((option) => (
          <div key={option}>
            <strong>{option}</strong>
            <div>{costs.map((cost) => (
              <span key={cost}>{cost}</span>
            ))}</div>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

function ChoiceMap() {
  return (
    <DiagramFrame
      id="choice-map"
      eyebrow="Estratégia / 02"
      title="O papel da capacidade orienta a escolha"
      caption="Configuração e caminhos híbridos ocupam o espaço entre processos padronizados e diferenciação própria."
      label="Mapa com eixos de padronização e diferenciação posicionando SaaS, low-code, híbrido e sob medida"
      variant="choice"
    >
      <div className="diagram-choice">
        <span className="diagram-axis diagram-axis--y">Diferenciação estratégica</span>
        <span className="diagram-axis diagram-axis--x">Padronização do processo</span>
        <strong className="choice-point choice-point--saas">SaaS</strong>
        <strong className="choice-point choice-point--config">Configuração<br />Low-code</strong>
        <strong className="choice-point choice-point--custom">Sob medida</strong>
        <strong className="choice-band">Arquitetura híbrida</strong>
      </div>
    </DiagramFrame>
  );
}

function AsIsFlow() {
  const steps = ["Gatilho", "Triagem", "Validação", "Decisão", "Execução", "Conferência", "Resultado"];
  return (
    <DiagramFrame
      id="as-is-flow"
      eyebrow="Processo real / 01"
      title="Mapeie trabalho, espera e exceção"
      caption="O mapa AS-IS precisa mostrar o que realmente acontece, inclusive a fila invisível entre as etapas."
      label="Fluxo AS-IS com sete etapas e indicadores de trabalho, espera, sistema e exceção"
      variant="process"
    >
      <FlowNodes items={steps} />
      <div className="diagram-process-legend">
        {["tempo de toque", "espera", "sistema", "exceção"].map((item) => <span key={item}>{item}</span>)}
      </div>
    </DiagramFrame>
  );
}

function HumanReviewLoop() {
  return (
    <DiagramFrame
      id="human-review"
      eyebrow="Controle operacional / 02"
      title="Revisão humana por risco"
      caption="Baixa confiança ou alto impacto precisam chegar a uma fila com evidência, prazo e autoridade."
      label="Automação com caminho direto para baixo risco e revisão humana para baixa confiança ou alto risco"
      variant="review"
    >
      <div className="diagram-review">
        <span>Entrada</span><i />
        <span>Validações</span><i />
        <span>Decisão</span>
        <div className="diagram-review__branches">
          <strong>baixo risco<br /><small>seguir</small></strong>
          <strong>alto risco<br /><small>revisar</small></strong>
        </div>
        <div className="diagram-review__telemetry">Logs · métricas · controle de pausa</div>
      </div>
    </DiagramFrame>
  );
}

function RoiScenarios() {
  const scenarios = [
    {
      title: "Conservador",
      realization: "menor",
      benefit: "menor",
      roi: "limite inferior",
      payback: "mais longo",
      action: "testar limite",
    },
    {
      title: "Base",
      realization: "premissa atual",
      benefit: "medir no piloto",
      roi: "recalcular",
      payback: "recalcular",
      action: "medir piloto",
    },
    {
      title: "Otimista",
      realization: "maior",
      benefit: "maior",
      roi: "limite superior",
      payback: "mais curto",
      action: "não prometer",
    },
  ];
  return (
    <DiagramFrame
      id="roi-scenarios"
      eyebrow="Sensibilidade / 03"
      title="Cenários tornam a incerteza visível"
      caption="O valor não está em escolher o maior ROI, mas em descobrir quais premissas mudam a decisão."
      label="Três cenários de ROI: conservador, base e otimista, sem valores universais"
      variant="scenarios"
    >
      <div className="diagram-scenarios">
        {scenarios.map((scenario, index) => (
          <div className={index === 1 ? "is-base" : ""} key={scenario.title}>
            <span>0{index + 1}</span>
            <strong>{scenario.title}</strong>
            <dl>
              <div><dt>Realização</dt><dd>{scenario.realization}</dd></div>
              <div><dt>Benefício</dt><dd>{scenario.benefit}</dd></div>
              <div><dt>ROI</dt><dd>{scenario.roi}</dd></div>
              <div><dt>Payback</dt><dd>{scenario.payback}</dd></div>
            </dl>
            <small>{scenario.action}</small>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

function DddBoundedContextMap() {
  return (
    <DiagramFrame
      id="ddd-context-map"
      eyebrow="Design Estratégico / 01"
      title="Bounded Contexts e Anti-Corruption Layer (ACL)"
      caption="O mesmo conceito ('Pedido') possui modelos e significados distintos em cada contexto. A camada anticorrupção (ACL) evita que o modelo interno seja poluído por esquemas externos."
      label="Três Contextos Delimitados (Vendas, Logística e Faturamento) isolados por Anti-Corruption Layers"
      variant="choice"
    >
      <div className="diagram-scenarios">
        <div>
          <span>01</span>
          <strong>Contexto: Vendas</strong>
          <small>Modelagem de Oportunidade, Carrinho, Oferta e Intenção de Compra.</small>
        </div>
        <div className="is-base">
          <span>ACL</span>
          <strong>Anti-Corruption Layer</strong>
          <small>Traduz contratos e previne contaminação de linguagem entre domínios.</small>
        </div>
        <div>
          <span>02</span>
          <strong>Contexto: Logística</strong>
          <small>Modelagem de Pacote, Rota, Ponto de Coleta e Rastreio de Entrega.</small>
        </div>
      </div>
    </DiagramFrame>
  );
}

function DddAggregateStructure() {
  return (
    <DiagramFrame
      id="ddd-aggregate-structure"
      eyebrow="Design Tático / 02"
      title="Estrutura de um Agregado e Fronteiras de Consistência"
      caption="Objetos externos referenciam apenas a Raiz do Agregado. Mudanças internas acontecem como uma unidade transacional atômica."
      label="Fronteira do Agregado contendo Raiz do Agregado, Entidades internas e Objetos de Valor imutáveis"
      variant="modular"
    >
      <div className="diagram-modular">
        <div className="diagram-modular__unit">
          <span>Raiz do Agregado (Aggregate Root)</span>
          <div>
            <strong>Pedido (ID Único)</strong>
            <strong>Garante Invariantes</strong>
          </div>
        </div>
        <div className="diagram-modular__arrow" aria-hidden="true">→</div>
        <div className="diagram-modular__result">
          <div>
            <strong>ItemPedido (Entidade)</strong>
            <strong>EndereçoEntrega (Value Object)</strong>
          </div>
          <strong className="is-extracted">
            ValorTotal<br />
            <small>Value Object imutável</small>
          </strong>
        </div>
      </div>
    </DiagramFrame>
  );
}

function DddLayeredArchitecture() {
  return (
    <DiagramFrame
      id="ddd-layered-arch"
      eyebrow="Arquitetura / 03"
      title="Arquitetura em Camadas e Inversão de Dependência"
      caption="O Domínio é o núcleo do sistema e não depende de banco, frameworks ou interfaces. A Infraestrutura implementa as interfaces definidas pelo Domínio."
      label="Quatro camadas: Apresentação, Aplicação, Domínio e Infraestrutura com inversão de dependência"
      variant="pipeline"
    >
      <div className="diagram-governance">
        <span>Apresentação (UI / Controller) → Aplicação (Casos de Uso)</span>
        <FlowNodes
          items={[
            "Interface de Usuário / API",
            "Serviços de Aplicação",
            "Regras do Domínio (Entidades)",
            "Repositórios (Interfaces)",
            "Infraestrutura (DB / HTTP)",
          ]}
        />
      </div>
    </DiagramFrame>
  );
}

export function ArticleDiagram({ slug, index }: ArticleDiagramProps) {
  const key = `${slug}:${index}`;
  const diagrams: Record<string, React.ReactNode> = {
    "software-nao-comeca-no-codigo:1": <ProblemToMetric />,
    "software-nao-comeca-no-codigo:2": <ImpactMatrix />,
    "ia-util-vive-dentro-do-processo:1": <AiPipeline />,
    "ia-util-vive-dentro-do-processo:2": <AutonomyLadder />,
    "escala-e-uma-decisao-de-arquitetura:1": <ModularEvolution />,
    "escala-e-uma-decisao-de-arquitetura:2": <ObservabilityMap />,
    "software-sob-medida-ou-sistema-pronto:1": <TcoComposition />,
    "software-sob-medida-ou-sistema-pronto:2": <ChoiceMap />,
    "automacao-de-processos-como-calcular-roi:1": <AsIsFlow />,
    "automacao-de-processos-como-calcular-roi:2": <HumanReviewLoop />,
    "automacao-de-processos-como-calcular-roi:3": <RoiScenarios />,
    "ddd-domain-driven-design-arquitetura-e-software:1": <DddBoundedContextMap />,
    "ddd-domain-driven-design-arquitetura-e-software:2": <DddAggregateStructure />,
    "ddd-domain-driven-design-arquitetura-e-software:3": <DddLayeredArchitecture />,
  };

  return diagrams[key] ?? null;
}
