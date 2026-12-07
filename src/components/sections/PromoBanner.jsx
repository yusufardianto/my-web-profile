import { SectionTag } from '../ui/SectionTag'
import { ArrowUpRight } from '../ui/Icons'

export function PromoBanner({ data, onBookClick }) {
  const { tag, title, subtitle, buttonText, image } = data

  return (
    <section className="promo-section" aria-label="Special Collaboration Offer">
      <div className="promo-container">
        <div
          className="promo-card"
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="promo-overlay" />
          <div className="promo-content">
            <SectionTag className="promo-tag">{tag}</SectionTag>
            <h2 className="promo-title">{title}</h2>
            <p className="promo-subtitle">{subtitle}</p>
            <div className="promo-action">
              <a
                href="#contact"
                className="btn btn-primary promo-btn"
                onClick={onBookClick}
              >
                <span>{buttonText}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
