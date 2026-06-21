import { platforms } from '../data/siteData.js';

export default function Platforms() {
  return (
    <section className="section-pad" id="platforms">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Trusted ecommerce platforms</p>
          <h2>Deals From Your Favorite Platforms</h2>
        </div>
        <div className="card-grid platform-grid">
          {platforms.map((platform) => (
            <article className="info-card platform-card" key={platform.name}>
              <span className="text-icon">{platform.icon}</span>
              <h3>{platform.name}</h3>
              <p>{platform.description}</p>
              <a href="#deals">Explore Deals</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
