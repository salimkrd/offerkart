import { latestDeals } from '../data/siteData.js';

function DealImage({ deal }) {
  return (
    <div className="deal-image-wrap">
      {deal.image ? (
        <img
          src={deal.image}
          alt={deal.title}
          className="deal-image"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
            event.currentTarget.nextElementSibling?.classList.add('is-visible');
          }}
        />
      ) : null}
      <div className={`deal-image-placeholder ${deal.image ? '' : 'is-visible'}`} aria-hidden="true">
        <span className="placeholder-icon">&#8377;</span>
      </div>
      <span className="discount-badge">{deal.discount}</span>
    </div>
  );
}

export default function LatestDeals() {
  return (
    <section className="section-pad" id="deals">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Daily offer previews</p>
          <h2>Latest Deal Highlights</h2>
        </div>
        <div className="deals-grid">
          {latestDeals.map((deal) => (
            <article className="deal-card" key={deal.title}>
              <DealImage deal={deal} />
              <div className="deal-content">
                <div className="deal-card-head">
                  <p className="platform-name">{deal.platform}</p>
                  <span>Verified</span>
                </div>
                <h3>{deal.title}</h3>
                <div className="price-row">
                  <span className="old-price">{deal.oldPrice}</span>
                  <strong>{deal.newPrice}</strong>
                </div>
                <a className="btn btn-primary btn-full" href="#">
                  Get Deal
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
