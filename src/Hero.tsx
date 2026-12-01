import { HERO } from "./data.ts";

type HeroProps = {
  onBook: () => void;
};

export default function Hero({ onBook }: HeroProps) {
  return (
    <section className="hero" id="top" aria-label="Face & Body Sweden">
      <article className={`hero__slide ${HERO.tone === "light" ? "is-light" : "is-dark"}`}>
        <img
          className="hero__photo"
          src={HERO.image}
          alt={HERO.alt}
          style={{ objectPosition: HERO.position ?? "center" }}
        />
        <div className="hero__scrim" />
        <div className="hero__copy">
          <div className="wrap">
            <p className="eyebrow">{HERO.kicker}</p>
            <p className="hero__title">{HERO.title}</p>
            <p className="hero__text">{HERO.text}</p>
            <button type="button" className="hero__cta" onClick={onBook}>
              Boka tid
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
