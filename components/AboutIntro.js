export default function AboutIntro() {
  const services = [
    'Advance Vedic Astrology',
    'Vedic Numerology',
    'Past Life Karmic Death Analysis',
    'Rudraksh Science',
    'Business Numerology',
    'Astro Base Logo Analysis',
  ];

  return (
    <section id="about-intro">
      <div className="section-heading">
        <p className="sloka">यथा पिण्डे तथा ब्रह्माण्डे</p>
        <h2>Ancient Wisdom for Modern Life</h2>
      </div>

      <p className="intro-text">
        Guided by Sunnyy K Parekh through Advance Vedic Astrology,
        Vedic Numerology, Past Life Karmic Death Analysis and
        Rudraksh Science — helping individuals, families and
        businesses find clarity and alignment.
      </p>

      <div className="services">
        {services.map((svc) => (
          <span key={svc}>{svc}</span>
        ))}
      </div>
    </section>
  );
}
