export default function About() {
  const values = ['Smart Deals', 'Trusted Offers', 'Fast Updates', 'Maximum Savings'];

  return (
    <section className="section-pad soft-section" id="about">
      <div className="container about-grid">
        <div>
          <p className="eyebrow">About the brand</p>
          <h2>About OfferKart</h2>
          <p>
            OfferKart is a smart deal-discovery platform created to help online shoppers find the best
            offers, discounts, coupons, price drops, and budget-friendly products every day. We focus
            on simple, trusted, and useful deal updates so users can save more on every purchase.
          </p>
        </div>
        <div className="about-brand-panel">
          <img src="/assets/offerkart-icon.png" alt="OfferKart app icon" />
          <div className="value-chip-wrap" aria-label="OfferKart brand values">
            {values.map((value) => (
              <span className="value-chip" key={value}>
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
