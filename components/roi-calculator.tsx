"use client";

import { useMemo, useState } from "react";

type FieldKey =
  | "people"
  | "hours"
  | "hourCost"
  | "automatable"
  | "realization"
  | "initialInvestment"
  | "monthlyCost";

type FieldDefinition = {
  key: FieldKey;
  label: string;
  unit: string;
  min: number;
  max: number;
  integer?: boolean;
};

const DEFAULT_VALUES: Record<FieldKey, string> = {
  people: "1",
  hours: "10",
  hourCost: "50",
  automatable: "40",
  realization: "70",
  initialInvestment: "0",
  monthlyCost: "0",
};

const fields: FieldDefinition[] = [
  { key: "people", label: "Pessoas envolvidas", unit: "pessoas", min: 1, max: 10_000, integer: true },
  { key: "hours", label: "Horas mensais por pessoa", unit: "h/mês", min: 0.01, max: 744 },
  { key: "hourCost", label: "Custo-hora carregado", unit: "R$", min: 0.01, max: 100_000 },
  { key: "automatable", label: "Esforço automatizável", unit: "%", min: 0, max: 100 },
  { key: "realization", label: "Realização do benefício", unit: "%", min: 0, max: 100 },
  { key: "initialInvestment", label: "Investimento inicial", unit: "R$", min: 0, max: 1_000_000_000 },
  { key: "monthlyCost", label: "Custo mensal recorrente", unit: "R$/mês", min: 0, max: 100_000_000 },
];

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 2,
});

const decimal = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 1,
});

function parseLocaleNumber(input: string) {
  const compact = input.trim().replace(/\s/g, "");
  const normalized = compact.includes(",")
    ? compact.replace(/\./g, "").replace(",", ".")
    : /^-?\d{1,3}(\.\d{3})+$/.test(compact)
      ? compact.replace(/\./g, "")
      : compact;
  return Number(normalized);
}

export function RoiCalculator() {
  const [values, setValues] = useState(DEFAULT_VALUES);

  const calculation = useMemo(() => {
    const parsed = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, parseLocaleNumber(value)]),
    ) as Record<FieldKey, number>;

    const errors = Object.fromEntries(
      fields.map((field) => {
        const value = parsed[field.key];
        let error = "";
        if (!Number.isFinite(value)) error = "Informe um número válido.";
        else if (value < field.min || value > field.max) {
          error = `Use um valor entre ${field.min.toLocaleString("pt-BR")} e ${field.max.toLocaleString("pt-BR")}.`;
        } else if (field.integer && !Number.isInteger(value)) {
          error = "Use um número inteiro.";
        }
        return [field.key, error];
      }),
    ) as Record<FieldKey, string>;

    if (Object.values(errors).some(Boolean)) return { errors, result: null };

    const baseMonthly = parsed.people * parsed.hours * parsed.hourCost;
    const automationRate = parsed.automatable / 100;
    const realizationRate = parsed.realization / 100;
    const releasedHours = parsed.people * parsed.hours * automationRate * realizationRate;
    const grossMonthlyCapacity = baseMonthly * automationRate * realizationRate;
    const netMonthlyBenefit = grossMonthlyCapacity - parsed.monthlyCost;
    const cost12m = parsed.initialInvestment + parsed.monthlyCost * 12;
    const grossBenefit12m = grossMonthlyCapacity * 12;
    const netBenefit12m = grossBenefit12m - cost12m;
    const roi12m = cost12m > 0 ? (netBenefit12m / cost12m) * 100 : null;
    const payback =
      netMonthlyBenefit > 0 ? parsed.initialInvestment / netMonthlyBenefit : null;

    return {
      errors,
      result: {
        releasedHours,
        grossMonthlyCapacity,
        netMonthlyBenefit,
        cost12m,
        netBenefit12m,
        roi12m,
        payback,
      },
    };
  }, [values]);

  const updateValue = (key: FieldKey, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  return (
    <section className="roi-calculator" aria-labelledby="roi-calculator-title" data-article-figure>
      <div className="roi-calculator__heading">
        <span>Ferramenta prática / dados locais</span>
        <h2 id="roi-calculator-title">Simule o ROI da automação</h2>
        <p>
          Estimativa baseada exclusivamente nas premissas informadas. Não é proposta
          comercial, garantia de economia ou previsão de resultado.
        </p>
      </div>

      <div className="roi-calculator__layout">
        <form className="roi-calculator__form" onSubmit={(event) => event.preventDefault()}>
          {fields.map((field) => {
            const error = calculation.errors[field.key];
            const inputId = `roi-${field.key}`;
            const errorId = `${inputId}-error`;
            return (
              <label htmlFor={inputId} key={field.key}>
                <span>{field.label}</span>
                <div>
                  <input
                    id={inputId}
                    value={values[field.key]}
                    inputMode={field.integer ? "numeric" : "decimal"}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                    onChange={(event) => updateValue(field.key, event.target.value)}
                  />
                  <small>{field.unit}</small>
                </div>
                {error && <em id={errorId}>{error}</em>}
              </label>
            );
          })}
          <button type="button" onClick={() => setValues(DEFAULT_VALUES)}>
            Limpar simulação
          </button>
          <p className="roi-calculator__privacy">
            Nenhum valor é enviado, armazenado em cookies ou salvo no navegador.
          </p>
        </form>

        <div className="roi-calculator__results" aria-live="polite">
          {calculation.result ? (
            <>
              <div>
                <span>Horas liberadas / mês</span>
                <strong>{decimal.format(calculation.result.releasedHours)} h</strong>
              </div>
              <div>
                <span>Capacidade bruta / mês</span>
                <strong>{currency.format(calculation.result.grossMonthlyCapacity)}</strong>
              </div>
              <div>
                <span>Benefício líquido / mês</span>
                <strong>{currency.format(calculation.result.netMonthlyBenefit)}</strong>
              </div>
              <div>
                <span>Custo total / 12 meses</span>
                <strong>{currency.format(calculation.result.cost12m)}</strong>
              </div>
              <div>
                <span>Benefício líquido / 12 meses</span>
                <strong>{currency.format(calculation.result.netBenefit12m)}</strong>
              </div>
              <div className="is-primary">
                <span>ROI estimado / 12 meses</span>
                <strong>
                  {calculation.result.roi12m === null
                    ? "Não aplicável"
                    : `${decimal.format(calculation.result.roi12m)}%`}
                </strong>
                {calculation.result.roi12m === null && <small>O custo informado é zero.</small>}
              </div>
              <div className="is-primary">
                <span>Payback simples</span>
                <strong>
                  {calculation.result.payback === null
                    ? "Não atingido"
                    : calculation.result.payback > 120
                      ? "> 120 meses"
                      : `${decimal.format(calculation.result.payback)} meses`}
                </strong>
              </div>
              <p>
                “Capacidade” só vira economia de caixa quando um gasto real é reduzido
                ou evitado. Use cenários conservador, base e otimista.
              </p>
            </>
          ) : (
            <p>Corrija os campos sinalizados para calcular a estimativa.</p>
          )}
        </div>
      </div>
    </section>
  );
}
