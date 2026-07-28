export function HeroPlaceholder() {
  return (
    <figure className="hero-visual" aria-labelledby="hero-visual-caption">
      <div className="hero-visual-topline">
        <span>3D / Video Scroll</span>
        <span>Platzhalter · Phase 2</span>
      </div>
      <div className="hero-stage" aria-hidden="true">
        <span className="orbit orbit-one" />
        <span className="orbit orbit-two" />
        <span className="heart-placeholder">♡</span>
        <span className="motion-line motion-line-one" />
        <span className="motion-line motion-line-two" />
      </div>
      <figcaption id="hero-visual-caption">
        <strong>Hier entsteht das schwebende Aquarellherz.</strong>
        <span>
          Die spätere Bewegung verbindet Fürsorge, Vertrauen und den Weg in den
          Alltag.
        </span>
      </figcaption>
    </figure>
  );
}
