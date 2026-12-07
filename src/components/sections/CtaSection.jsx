import { ArrowUpRight } from '../ui/Icons'

export function CtaSection({ data, email }) {
  const { heading, subtext, buttonText } = data

  return (
    <section className="cta-section">
      <div className="cta-container">
        <h2 className="cta-heading">{heading}</h2>
        <p className="cta-subtext">{subtext}</p>
        <div className="cta-actions">
          <a
            href={`mailto:${email}`}
            className="btn btn-primary cta-btn"
            aria-label={`Send inquiry to ${email}`}
          >
            <span>{buttonText}</span>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
