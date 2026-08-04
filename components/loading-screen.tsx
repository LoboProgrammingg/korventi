import Image from "next/image";

export function LoadingScreen() {
  return (
    <div
      className="loader"
      aria-hidden="true"
    >
      <div className="loader__top">
        <span>Korventi Technologies</span>
        <span>Loading system / 001</span>
      </div>
      <div className="loader__word">
        <span className="loader__slice loader__slice--top">Korventi</span>
        <span className="loader__slice loader__slice--mid">Korventi</span>
        <span className="loader__slice loader__slice--bottom">Korventi</span>
      </div>
      <div className="loader__core">
        <Image
          src="/brand/korventi-monogram-copper.webp"
          alt=""
          width={110}
          height={110}
          priority
        />
      </div>
      <div className="loader__progress"><i /></div>
      <div className="loader__bottom">
        <span>Software · Systems · AI</span>
        <span className="loader__count">000 — 100</span>
      </div>
    </div>
  );
}
