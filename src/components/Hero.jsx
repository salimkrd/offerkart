import { links } from '../data/siteData.js';

export default function Hero() {
  return (
    <section className="hero section-pad" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Smart deals India, updated daily</p>
          <h1>
            Discover <span>Smart Deals</span> Every Day
          </h1>
          <p className="hero-subtitle">
            Find the best offers, price drops, coupon deals, and budget products from Amazon, Flipkart,
            Meesho, Shopsy, Myntra, Ajio and more.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={links.whatsapp} target="_blank" rel="noreferrer">
              Join WhatsApp Group
            </a>
            <a className="btn btn-secondary" href={links.instagram}>
              Follow on Instagram
            </a>
          </div>
          <div className="hero-stats" aria-label="OfferKart deal coverage">
            <div>
              <strong>6+</strong>
              <span>Shopping platforms</span>
            </div>
            <div>
              <strong>Daily</strong>
              <span>Deal alerts</span>
            </div>
            <div>
              <strong>Free</strong>
              <span>Community updates</span>
            </div>
          </div>
          <div className="trust-badges" aria-label="OfferKart trust badges">
            <span>Daily Deal Updates</span>
            <span>Verified Offers</span>
            <span>Budget-Friendly Finds</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="OfferKart deal preview illustration">
          <div className="visual-card deal-alert">
            <div>
              <p>Price Drop Alert</p>
              <strong>Wireless Earbuds</strong>
            </div>
            <span>60% OFF</span>
          </div>
          <div className="visual-card deal-main">
            <div className="deal-main-top">
              <span className="mini-icon">&#8377;</span>
              <div>
                <p>Smart Savings</p>
                <h2>&#8377;799</h2>
              </div>
            </div>
            <div className="deal-meter">
              <span />
            </div>
            <small>Amazon deals, Flipkart offers, Meesho deals, Shopsy deals</small>
          </div>
          <div className="visual-platforms" aria-label="Featured deal platforms">
            <span>Amazon</span>
            <span>Flipkart</span>
            <span>Meesho</span>
            <span>Ajio</span>
          </div>
          <div className="visual-card coupon-card">
            <span className="coupon-cut" />
            <div>
              <p>Coupon Deal</p>
              <strong>Extra 15% Cashback</strong>
            </div>
          </div>
          <div className="floating-badge">Best Deal</div>
        </div>
      </div>
    </section>
  );
}
