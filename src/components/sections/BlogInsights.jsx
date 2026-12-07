import { SectionTag } from '../ui/SectionTag'
import { ArrowUpRight } from '../ui/Icons'

export function BlogInsights({ data }) {
  const { tag, heading, articles } = data

  return (
    <section id="blog" className="blog-section">
      <div className="blog-container">
        {/* Centered Header */}
        <div className="blog-header">
          <SectionTag className="blog-tag">{tag}</SectionTag>
          <h2 className="blog-heading">{heading}</h2>
        </div>

        {/* 3-Column Articles Grid */}
        <div className="blog-grid">
          {articles.map((article) => (
            <article key={article.id} className="blog-card">
              <div className="blog-card-image-wrap">
                <img
                  src={article.image}
                  alt={article.title}
                  className="blog-card-img"
                  loading="lazy"
                />
              </div>

              <div className="blog-card-content">
                <div className="blog-card-badges">
                  <span className="blog-badge blog-badge-cat">
                    {article.category}
                  </span>
                  <span className="blog-badge blog-badge-time">
                    {article.readTime}
                  </span>
                </div>

                <h3 className="blog-card-title">
                  <a href="#blog" className="blog-title-link">
                    {article.title}
                  </a>
                </h3>

                <div className="blog-card-footer">
                  <span className="blog-read-more">Read Article</span>
                  <ArrowUpRight size={15} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
