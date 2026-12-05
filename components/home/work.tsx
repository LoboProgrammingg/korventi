import { projects, WHATSAPP_URL } from "@/data/site";
import { Arrow, SectionLabel } from "./poster-marks";

export function Work() {
  return (
    <section id="projetos" className="work" data-field="signal" aria-labelledby="work-title">
      <div className="work__head page-shell">
        <SectionLabel index="04">Experiência + projetos</SectionLabel>
        <h2 id="work-title" className="work__title">Sistemas reais.</h2>
        <p>
          Tecnologia aplicada a logística, indústria, governo, educação,
          finanças, atendimento e crescimento digital.
        </p>
      </div>

      <div className="work__viewport">
        <ol className="work__track">
          {projects.map((project) => (
            <li className="work__card" key={project.number}>
              <div className="work__body">
                <span className="work__number">{project.number}</span>
                <p className="work__meta">{project.category}{project.role ? ` · ${project.role}` : ""}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.href ? (
                  <a className="link" href={project.href} target="_blank" rel="noopener noreferrer">
                    Visitar projeto <Arrow diagonal />
                  </a>
                ) : (
                  <span className="work__private">Projeto interno</span>
                )}
              </div>
            </li>
          ))}
          <li className="work__end">
            <p>O próximo sistema começa com a pergunta certa.</p>
            <a className="pill pill--ink" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-magnetic>
              Iniciar um projeto <Arrow diagonal />
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}
