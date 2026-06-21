import { categories } from '../data/siteData.js';

export default function Categories() {
  return (
    <section className="section-pad soft-section" id="categories">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Best deals online by category</p>
          <h2>Today's Best Deal Categories</h2>
        </div>
        <div className="card-grid category-grid">
          {categories.map((category) => (
            <article className="info-card category-card" key={category.title}>
              <span className="text-icon">{category.icon}</span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <a href="#deals">View Deals</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
