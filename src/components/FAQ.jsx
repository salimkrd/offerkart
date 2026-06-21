import { useState } from 'react';
import { faqs } from '../data/siteData.js';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-pad" id="faq">
      <div className="container faq-wrap">
        <div className="section-heading">
          <p className="eyebrow">Quick answers</p>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <strong>{isOpen ? '-' : '+'}</strong>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
