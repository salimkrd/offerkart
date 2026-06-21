import { steps } from '../data/siteData.js';

export default function HowItWorks() {
  return (
    <section className="section-pad" id="how-it-works">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Simple online shopping savings</p>
          <h2>How OfferKart Helps You Save</h2>
        </div>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card" key={step.title}>
              <span>{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
