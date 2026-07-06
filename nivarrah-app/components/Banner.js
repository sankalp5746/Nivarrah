export default function Banner() {
  return (
    <div className="banner">
      <picture>
        <source media="(max-width: 900px)" srcSet="/images/lower_banner.png" />
        <img src="https://images.weserv.nl/?url=www.nivarrah.com/css/images/book-a-session.png" alt="Book a session with Nivarrah" style={{ width: '100%' }} />
      </picture>
    </div>
  );
}
