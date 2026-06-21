import { benefits } from '../data/siteData.js';

export default function WhyChoose() {
  return (
    <section className="section-pad blue-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Built for smarter shopping</p>
          <h2>Why Smart Shoppers Choose OfferKart</h2>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit}>
              <span aria-hidden="true">✓</span>
              <p>{benefit}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
