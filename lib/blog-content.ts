import { readFileSync } from "node:fs";
import path from "node:path";
import type { BlogPost } from "@/data/blog";

export type TocItem = {
  id: string;
  label: string;
  level: 2 | 3;
};

export type PreparedArticle = {
  main: string;
  references: string;
  toc: TocItem[];
  faqs: Array<{ question: string; answer: string }>;
  wordCount: number;
};

const CONTENT_ROOT = path.join(process.cwd(), "content", "blog");

export function slugifyHeading(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function removeDraftScaffolding(markdown: string, post: BlogPost) {
  const articleHeading = `# ${post.title}`;
  const headingIndex = markdown.indexOf(articleHeading);
  let clean =
    headingIndex >= 0
      ? markdown.slice(headingIndex + articleHeading.length)
      : markdown.replace(/^---[\s\S]*?---\s*/, "");

  clean = clean.replace(/^\s*\*\*Por Matheus Lobo Câmara[^\n]*\*\*\s*/, "");
  clean = clean.replace(
    /\n(?:##|###) Sobre o autor[\s\S]*?(?=\n## Fontes primárias)/,
    "\n",
  );
  clean = clean.replace(
    /\n---\n\n## Especificação da calculadora client-side[\s\S]*?(?=\n---\n\n## Fontes primárias)/,
    "\n",
  );
  clean = clean.replace(/\n## Observações de implementação editorial[\s\S]*$/, "");
  clean = clean.replace(/\n> \*\*CTA sugerido:\*\*[^\n]*/, "");
  clean = clean.replace(/\n---\s*$/, "");

  return clean.trim();
}

function injectInteractiveTokens(markdown: string, post: BlogPost) {
  let transformed = markdown
    .replace(
      /^\[INSERIR DIAGRAMA 0?(\d+)[^\n]*$/gm,
      (_, index: string) => `{{diagram:${Number(index)}}}`,
    )
    .replace(
      /^> \*\*\[DIAGRAMA (\d+)[^\n]*$/gm,
      (_, index: string) => `{{diagram:${Number(index)}}}`,
    )
    .replace(
      /^<!-- DIAGRAMA (\d+):[^\n]*-->$/gm,
      (_, index: string) => `{{diagram:${Number(index)}}}`,
    );

  if (post.slug === "automacao-de-processos-como-calcular-roi") {
    transformed = transformed.replace(
      "## Exemplo hipotético e análise de sensibilidade",
      "{{calculator}}\n\n## Exemplo hipotético e análise de sensibilidade",
    );
  }

  return transformed;
}

function extractToc(markdown: string): TocItem[] {
  return markdown
    .split("\n")
    .map((line) => {
      const match = line.match(/^(##|###)\s+(.+)$/);
      if (!match) return null;
      const label = match[2].replace(/[*_`]/g, "").trim();
      return {
        id: slugifyHeading(label),
        label,
        level: match[1] === "##" ? (2 as const) : (3 as const),
      };
    })
    .filter((item): item is TocItem => Boolean(item))
    .filter((item) => item.level === 2);
}

function countWords(markdown: string) {
  return markdown
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/{{[^}]+}}/g, " ")
    .replace(/[#>*_`\[\]()-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

function plainText(markdown: string) {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractFaqs(markdown: string) {
  const faqSection = markdown.match(
    /\n## Perguntas frequentes\s*\n([\s\S]*?)(?=\n##\s|$)/i,
  )?.[1];
  if (!faqSection) return [];

  return faqSection
    .split(/^###\s+/m)
    .slice(1)
    .map((entry) => {
      const [question = "", ...answerLines] = entry.split("\n");
      return {
        question: plainText(question),
        answer: plainText(answerLines.join("\n")),
      };
    })
    .filter((item) => item.question && item.answer);
}

export function loadPreparedArticle(post: BlogPost): PreparedArticle {
  const raw = readFileSync(path.join(CONTENT_ROOT, `${post.slug}.md`), "utf8");
  const clean = injectInteractiveTokens(removeDraftScaffolding(raw, post), post);
  const referencesIndex = clean.search(/\n## Fontes primárias/);
  const main = referencesIndex >= 0 ? clean.slice(0, referencesIndex).trim() : clean;
  const references =
    referencesIndex >= 0 ? clean.slice(referencesIndex + 1).trim() : "";

  return {
    main,
    references,
    toc: extractToc(main),
    faqs: extractFaqs(main),
    wordCount: countWords(`${main}\n${references}`),
  };
}
