import { Diagram } from "../diagram";
import { pillars } from "@/data/site";
import { SectionLabel } from "./poster-marks";

export function Process() {
  return (
    <section id="nucleo" className="process" data-field="ink" aria-labelledby="process-title">
      <div className="process__head page-shell">
        <SectionLabel index="03">A forma de trabalhar</SectionLabel>
        <h2 id="process-title" className="display" data-split>
          Do núcleo <em>ao movimento.</em>
        </h2>
        <p>
          <strong>Kor</strong> representa core: o núcleo e a essência do
          negócio. <strong>Venti</strong> é movimento, avanço e evolução.
          Entendemos primeiro. Construímos depois.
        </p>
      </div>

      <ol className="process__stack page-shell">
        {pillars.map((pillar, index) => (
          <li className="process__card" key={pillar.number} style={{ "--i": index } as React.CSSProperties}>
            <span className="process__number" aria-hidden="true">{pillar.number}</span>
            <div className="process__copy">
              <p className="process__step">{pillar.number} / {String(pillars.length).padStart(2, "0")}</p>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </div>
            <figure className="process__visual">
              <Diagram spec={pillar.diagram} />
              <figcaption>{pillar.diagram.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </section>
  );
}
