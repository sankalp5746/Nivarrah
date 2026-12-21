export default function Hero() {
  return (
    <section id="hero">
      <picture>
        <source media="(max-width: 900px)" srcSet="/images/hero.png" />
        <img
          className="hero-bg-img"
          src="/images/image.png"
          alt="Nivarrah — Vedic Wisdom"
        />
      </picture>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <p className="hero-kicker">Advance Vedic Astrology • Numerology • Vedic Wisdom</p>
        <h1>Nivarrah</h1>
        <p className="hero-subtitle">Path to Divine Healing</p>
        <a href="#about" className="btn-primary">Begin Your Journey</a>
      </div>
    </section>
  );
}
