export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? <path d="M5 19 19 5M8 5h11v11" /> : <path d="M4 12h16M14 6l6 6-6 6" />}
    </svg>
  );
}

export function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="label">
      <span>{index}</span>
      <i aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
