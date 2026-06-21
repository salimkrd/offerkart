import { links } from '../data/siteData.js';

export default function CommunityCTA() {
  return (
    <section className="community-cta section-pad">
      <div className="container community-inner">
        <p className="eyebrow">Daily offers, zero fuss</p>
        <h2>Never Miss a Best Deal Again</h2>
        <p>
          Join OfferKart communities and get daily updates on trending products, limited-time offers,
          price drops, and budget deals.
        </p>
        <div className="cta-actions">
          <a className="btn btn-primary" href={links.whatsapp} target="_blank" rel="noreferrer">
            Join WhatsApp Group
          </a>
          <a className="btn btn-gold" href={links.instagram}>
            Follow Instagram
          </a>
          <a className="btn btn-outline-light" href={links.telegram}>
            Join Telegram Channel
          </a>
        </div>
      </div>
    </section>
  );
}
