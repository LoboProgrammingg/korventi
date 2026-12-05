import Image from "next/image";
import Link from "next/link";
import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { WHATSAPP_URL } from "@/data/site";
import { Arrow, SectionLabel } from "./poster-marks";

/* First name on one line, the rest of the name on the next: the name is the headline. */
const [firstName, ...lastNames] = authorProfile.name.split(" ");

export function Closing() {
  return (
    <section id="contato" className="closing" data-field="signal" aria-labelledby="closing-title">
      <div className="closing__grid page-shell">
        <div className="closing__photo">
          <Image
            src="/brand/matheus-editorial.webp"
            alt={`${authorProfile.name}, ${authorProfile.role} da ${authorProfile.company}`}
            fill
            sizes="(max-width: 899px) 100vw, 40vw"
          />
        </div>

        <div id="matheus" className="closing__copy">
          <SectionLabel index="06">Quem conduz a Korventi</SectionLabel>
          <h2 id="closing-title" className="closing__title">
            <span><span>{firstName}</span></span>
            <span><span>{lastNames.join(" ")}</span></span>
          </h2>
          <p className="closing__role">
            {authorProfile.role} · {authorProfile.company}
          </p>
          <p className="closing__bio">{authorProfile.bio}</p>
          <div className="closing__action">
            <a className="pill pill--ink" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-magnetic>
              Iniciar um projeto <Arrow diagonal />
            </a>
            <Link className="link" href={AUTHOR_PATH}>
              Conhecer {firstName} <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
