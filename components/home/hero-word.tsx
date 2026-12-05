/* "Kor" is core, "venti" is movement: the split is the brand story, and the mobile line break. */
const LINES = ["Kor", "venti"] as const;

/**
 * The wordmark as type. With WebGL the hero scene paints it (and hides this copy, keeping
 * its layout); without WebGL or with reduced motion, this is what shows.
 */
export function HeroWord() {
  return (
    <div className="hero-word" aria-hidden="true">
      {LINES.map((line, lineIndex) => (
        <span className="hero-word__line" key={line}>
          {Array.from(line).map((glyph, index) => (
            <span className="hero-word__cell" key={glyph}>
              <span
                className="hero-word__glyph"
                style={{ "--i": LINES.slice(0, lineIndex).join("").length + index } as React.CSSProperties}
              >
                {glyph}
              </span>
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}
