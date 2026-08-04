export type ProposalModule = {
  tag: string;
  title: string;
  subtitle: string;
  features: string[];
};

export type ProposalPhase = {
  month: string;
  title: string;
  description: string;
  deliverables: string[];
};

export type ProposalData = {
  slug: string;
  code: string;
  clientNames: string;
  projectTitle: string;
  subtitle: string;
  totalValue: number;
  timeframeMonths: number;
  createdAtLabel: string;
  validUntilLabel: string;
  whatsappMessage: string;
  summaryText: string;
  businessHighlights: Array<{ title: string; desc: string }>;
  modules: ProposalModule[];
  roadmap: ProposalPhase[];
  guarantees: string[];
  enterpriseFeatures: Array<{ category: string; title: string; desc: string }>;
};

export const PROPOSALS: Record<string, ProposalData> = {
  "michael-kleber-78f92": {
    slug: "michael-kleber-78f92",
    code: "PROP-MK-2026-78F92",
    clientNames: "Michael & Kleber",
    projectTitle: "Plataforma Digital e Sistema Operacional de Locação de Máquinas Pesadas",
    subtitle:
      "Ecossistema completo para intermediação de frotas pesadas, contrato digital, vistoria fotográfica, telemetria por GPS, caução de garantia e motor de cobrança com split de comissão automático.",
    totalValue: 50000,
    timeframeMonths: 4,
    createdAtLabel: "03 de Agosto de 2026",
    validUntilLabel: "20 de Agosto de 2026",
    whatsappMessage:
      "Olá Matheus, analisamos a proposta completa da Plataforma de Máquinas Pesadas para Michael e Kleber e gostaríamos de alinhar o início do projeto.",
    summaryText:
      "Um sistema de gestão de ativos e marketplace de alta precisão. Desenvolvido para transformar o mercado de locação de caminhões e máquinas em uma operação automatizada, segura e escalável.",
    businessHighlights: [
      {
        title: "Intermediação de Frota com Proteção Jurídica",
        desc: "Conexão direta entre proprietários de máquinas e empresas contratantes com contrato digital automático assinado no celular antes da liberação do equipamento.",
      },
      {
        title: "Split Financeiro e Retenção de Caução",
        desc: "Processamento imediato de pagamentos via PIX ou Cartão de Crédito, com retenção automática da porcentagem de comissão da plataforma e bloqueio prévio de valor de caução para eventuais avarias.",
      },
      {
        title: "Vistoria Digital e Check-in Fotográfico",
        desc: "Checklist obrigatório de entrada e saída com fotos com marca d'água, registro de combustível, horímetro e estado do equipamento para evitar disputas ou prejuízos.",
      },
      {
        title: "Rastreamento Teleférico e GPS Integrado",
        desc: "Monitoramento de localização em tempo real da máquina em operação, controle de cerca virtual (geofencing) e alerta de estouro de horas trabalhadas.",
      },
    ],
    modules: [
      {
        tag: "Modulo 01",
        title: "Painel do Proprietario e Gestao de Ativos",
        subtitle: "Para locadoras e donos de caminhões e equipamentos pesados",
        features: [
          "Cadastro detalhado com fotos HD, tipo de máquina, capacidade de tonelada e valor por dia ou horímetro",
          "Gestão de disponibilidade de frota com calendário inteligente e bloqueio de datas para manutenção",
          "Módulo de cadastro de motoristas e operadores certificados (com verificação de CNH e licenças)",
          "Extrato de recebíveis em tempo real com histórico de comissões e previsão de repasses",
        ],
      },
      {
        tag: "Modulo 02",
        title: "Painel do Contratante e Busca Geografica",
        subtitle: "Para construtoras, empresas de logística e engenharia",
        features: [
          "Busca com mapa interativo por geolocalização e raio de proximidade do canteiro de obras",
          "Filtros técnicos avançados por modelo, horímetro atual, ano do equipamento e inclusão de operador",
          "Simulador instantâneo do valor total considerando período de aluguel, frete de prancha e caução",
          "Checkout transacional seguro via PIX, Boleto com Aprovação Rápida ou Cartão de Crédito parcelado",
        ],
      },
      {
        tag: "Modulo 03",
        title: "Vistoria Digital e Checklist de Entrada/Saida",
        subtitle: "Eliminação total de prejuízos com avarias ou disputas",
        features: [
          "Checklist guiado no aplicativo móvel para o motorista/operador no momento da entrega da máquina",
          "Captura obrigatória de fotos com data, hora e coordenadas geográficas (marca d'água inalterável)",
          "Registro do horímetro inicial/final, nível de fluido, estado de pneus, esteiras e funilaria",
          "Assinatura de conformidade digital das duas partes no local de entrega da máquina",
        ],
      },
      {
        tag: "Modulo 04",
        title: "Contrato Juridico Automativo e Assinatura Digital",
        subtitle: "Validade jurídica imediata a cada locação efetuada",
        features: [
          "Geração automática de contrato individual de locação de bens móveis adaptado ao modelo da máquina",
          "Cláusulas dinâmicas com valor do frete, período de uso, limite de horímetro diário e multa por atraso",
          "Assinatura eletrônica com confirmação via SMS/WhatsApp com valor legal para execução imediata",
          "Armazenamento seguro do documento assinado em PDF disponível para download pelas duas partes",
        ],
      },
      {
        tag: "Modulo 05",
        title: "Telemetria GPS, Horimetro e Cerca Virtual",
        subtitle: "Controle de uso real e localização do equipamento",
        features: [
          "Integração com rastreadores GPS para visualização do mapa em tempo real",
          "Alertas automáticos caso o equipamento saia do perímetro autorizado (Geofencing)",
          "Registro contínuo do horímetro trabalhado para cobrança automática de horas excedentes",
          "Notificação automática para o proprietário sobre a necessidade de manutenção preventiva por hora de uso",
        ],
      },
      {
        tag: "Modulo 06",
        title: "Motor Financeiro, Split e Gestao de Caucao",
        subtitle: "Garantia de faturamento para os sócios Michael & Kleber",
        features: [
          "Divisão automática de pagamentos (Split Pay) direto no gateway financeiro",
          "Retenção imediata da margem de comissão configurada pelos sócios em cada transação",
          "Sistema de retenção de valor de garantia (caução) liberado apenas após a aprovação da vistoria final",
          "Emissão automática de comprovantes e extrato para controle contábil e fiscal",
        ],
      },
      {
        tag: "Modulo 07",
        title: "Painel de Controle Executivo dos Sócios",
        subtitle: "Gestão completa da operação da empresa em tempo real",
        features: [
          "Dashboard com faturamento bruto, total transacionado e líquido de comissões acumuladas",
          "Módulo de aprovação de novos cadastros de locadores, equipamentos e análise de risco",
          "Controle central de sinistros, mediação de disputas e retenção de caução em casos de avaria",
          "Configuração de taxa de comissão por categoria de equipamento ou parceiro comercial",
        ],
      },
    ],
    enterpriseFeatures: [
      {
        category: "Segurança Jurídica",
        title: "Geração e Assinatura de Contrato",
        desc: "Documento jurídico gerado em PDF com assinatura eletrônica aceita legalmente antes de autorizar a saída do veículo.",
      },
      {
        category: "Proteção de Ativos",
        title: "Vistoria Fotográfica Guiada",
        desc: "Registro visual de pneus, funilaria e peças com marca d'água no smartphone no check-in e check-out.",
      },
      {
        category: "Telemetria Avançada",
        title: "Controle por GPS e Horímetro",
        desc: "Acompanhamento no mapa, cerca virtual de segurança e contagem automatizada de horas de trabalho.",
      },
      {
        category: "Garantia de Caixa",
        title: "Caução de Garantia no Cartão",
        desc: "Pré-autorização de limite para cobrir eventuais avarias no equipamento até a entrega final aprovada.",
      },
    ],
    roadmap: [
      {
        month: "Mês 01",
        title: "Arquitetura do Sistema, Contratos e Telas Mobile",
        description:
          "Mapeamento completo dos fluxos de aluguel, contrato jurídico, vistoria e design de alta fidelidade para smartphones.",
        deliverables: [
          "Protótipo navegável interativo de todas as telas em modo Mobile e Desktop",
          "Modelo do banco de dados preparado para escala e suporte a telemetria GPS",
          "Definição do modelo jurídico de contrato automático e fluxo de vistoria",
        ],
      },
      {
        month: "Mês 02",
        title: "Módulo de Frota, Busca por GPS e Vistoria Digital",
        description:
          "Construção do catálogo de máquinas, motor de busca com raio de distância e formulário de vistoria com upload de fotos.",
        deliverables: [
          "Sistema de cadastro de máquinas pesadas, operários e pranchas de transporte",
          "Módulo de busca com geolocalização por mapa e proximidade da obra",
          "Desenvolvimento do aplicativo móvel de vistoria fotográfica com marca d'água",
        ],
      },
      {
        month: "Mês 03",
        title: "Motor Financeiro, Split de Comissão e Assinatura",
        description:
          "Integração do split de pagamentos via PIX/Cartão, retenção da porcentagem da plataforma, caução e contrato digital.",
        deliverables: [
          "Conexão do gateway de pagamento com divisão automática de comissão",
          "Sistema de caução financeira e bloqueio preventivo de garantia",
          "Módulo de geração de PDF do contrato com assinatura digital via SMS/WhatsApp",
        ],
      },
      {
        month: "Mês 04",
        title: "Integração GPS, Testes de Campo e Lançamento",
        description:
          "Testes práticos de locação com motoristas reais, ajuste de telemetria, treinamento dos sócios e publicação oficial.",
        deliverables: [
          "Conexão de rastreadores GPS de teste e alertas de cerca virtual",
          "Treinamento executivo para Michael & Kleber gerenciarem a empresa",
          "Publicação oficial da plataforma nos servidores de alta performance com segurança SSL",
        ],
      },
    ],
    guarantees: [
      "Suporte Técnico Prioritário por 60 dias após a publicação oficial sem custos adicionais",
      "Garantia de Código e Correção de qualquer ajuste operacional detectado na plataforma",
      "Treinamento prático individual e em vídeo para Michael & Kleber operarem o painel executivo",
      "Propriedade Intelectual, Código-Fonte e Marca 100% pertencentes aos sócios contratantes",
      "Hospedagem de alta velocidade em arquitetura cloud com proteção contra ataques e certificado SSL",
      "Manual de procedimentos operacionais para suporte aos locadores e contratantes",
    ],
  },
};

export function getProposal(slug: string): ProposalData | undefined {
  return PROPOSALS[slug];
}
