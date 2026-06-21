import { contactDetails } from '../data/siteData.js';

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Thank you for contacting OfferKart!');
    event.currentTarget.reset();
  };

  return (
    <section className="section-pad blue-section" id="contact">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">Contact OfferKart</p>
          <h2>Contact OfferKart</h2>
          <p className="contact-intro">
            Reach out for brand queries, daily offers, coupon deals, price drop alerts, or smart deals
            India community updates.
          </p>
          <div className="contact-cards">
            {contactDetails.map((item) => (
              <a
                className="contact-card"
                href={item.href}
                key={item.label}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
              >
                <span>{item.icon}</span>
                <div>
                  <p>{item.label}</p>
                  <strong>{item.value}</strong>
                </div>
              </a>
            ))}
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" placeholder="How can we help?" required />
          </label>
          <button className="btn btn-primary" type="submit">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
