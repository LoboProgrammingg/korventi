type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="brand-logo">
      <span className="brand-logo__mark brand-mark" aria-hidden="true" />
      {!compact && (
        <span className="brand-logo__type">
          <strong>Korventi</strong>
          <small>Technologies</small>
        </span>
      )}
    </span>
  );
}
