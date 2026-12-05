import { Arrow, SectionLabel } from "./poster-marks";

const manifestText =
  "A Korventi parte do núcleo do negócio para construir software, sistemas, inteligência artificial e automações que resolvem problemas reais e continuam evoluindo.";
const question = "Nosso trabalho não começa pelo código. Começa pelas perguntas certas.";

const SIGNAL_WORDS = new Set(["núcleo", "negócio"]);
const WHITE_WORDS = new Set(["reais", "evoluindo."]);

export function Manifest() {
  return (
    <section id="korventi" className="manifest" data-field="ink">
      <div className="manifest__grid page-shell">
        <SectionLabel index="01">Princípio Korventi</SectionLabel>
        <h2 className="manifest__text">
          {manifestText.split(" ").map((word, index) => (
            <span
              className={`manifest__word${
                SIGNAL_WORDS.has(word) ? " is-signal" : WHITE_WORDS.has(word) ? " is-white" : ""
              }`}
              key={word + index}
            >
              {word}{" "}
            </span>
          ))}
        </h2>
        <aside className="manifest__aside">
          <dl className="kv">
            <div><dt>Kor</dt><dd>Núcleo</dd></div>
            <div><dt>Venti</dt><dd>Movimento</dd></div>
          </dl>
          <p>
            A tecnologia certa nasce do contexto: operação, objetivo,
            restrições e oportunidade.
          </p>
          <a className="link" href="#nucleo">Entender a abordagem <Arrow /></a>
        </aside>
      </div>

      <div className="manifest__origin page-shell">
        <div>
          <p className="manifest__kicker">Como tudo começou</p>
          <p>
            A Korventi nasceu para transformar problemas, processos e ideias
            em sistemas reais, próximos da operação e preparados para evoluir.
          </p>
        </div>
        <p className="manifest__question">
          {question.split(" ").map((word, index) => (
            <span className="manifest__qword" key={word + index}>{word}{" "}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
