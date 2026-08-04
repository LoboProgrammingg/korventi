import Image from "next/image";

type BrandLogoProps = {
  compact?: boolean;
  priority?: boolean;
};

export function BrandLogo({ compact = false, priority = false }: BrandLogoProps) {
  return (
    <span className="brand-logo">
      <span className="brand-logo__mark">
        <Image
          src="/brand/korventi-monogram-copper.webp"
          alt=""
          width={64}
          height={64}
          priority={priority}
          sizes="64px"
        />
      </span>
      {!compact && (
        <span className="brand-logo__type">
          <strong>Korventi</strong>
          <small>Technologies</small>
        </span>
      )}
    </span>
  );
}
