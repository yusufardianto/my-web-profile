import { CheckIcon, CurvedArrow, ArrowUpRight } from '../ui/Icons'

export function About({ data }) {
  const { heading, bio, metric, portrait, highlights, miniWorks } = data

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Top Split: Bio & Metric Cards */}
        <div className="about-top-grid">
          {/* Left: Bio narrative with decorative arrow */}
          <div className="about-bio-column">
            <h2 className="about-heading">{heading}</h2>
            <p className="about-bio-text">{bio}</p>
            <div className="about-arrow-decor" aria-hidden="true">
              <CurvedArrow />
            </div>
          </div>

          {/* Right: Metrics, Avatar & Highlights */}
          <div className="about-cards-column">
            {/* 120% Growth Stat Card */}
            <div className="about-metric-card">
              <div className="metric-badge-icon" aria-hidden="true">
                <span>✦</span>
              </div>
              <h3 className="metric-value">{metric.value}</h3>
              <p className="metric-label">{metric.label}</p>
            </div>

            {/* Profile Avatar Card */}
            <div className="about-avatar-card">
              <img
                src={portrait}
                alt="Yusuf Ardianto"
                className="about-avatar-img"
                loading="lazy"
              />
            </div>

            {/* Core Highlights Card */}
            <div className="about-highlights-card">
              <ul className="highlights-list">
                {highlights.map((item, index) => (
                  <li key={index} className="highlight-item">
                    <span className="highlight-icon" aria-hidden="true">
                      <CheckIcon size={14} />
                    </span>
                    <span className="highlight-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom: 3-column Mini Works Preview Showcase */}
        <div className="about-showcase-row">
          {miniWorks.map((work) => (
            <article key={work.id} className="about-work-card">
              <div className="about-work-image-wrapper">
                <img
                  src={work.image}
                  alt={work.title}
                  className="about-work-image"
                  loading="lazy"
                />
                {work.id === 'mini-2' && (
                  <a
                    href={work.link || '#works'}
                    target={work.link?.startsWith('http') ? '_blank' : undefined}
                    rel={work.link?.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="about-work-center-btn"
                    aria-label={`View ${work.title}`}
                  >
                    <ArrowUpRight size={20} />
                  </a>
                )}
              </div>
              <div className="about-work-meta">
                <h4 className="about-work-title">{work.title}</h4>
                <a
                  href={work.link || '#works'}
                  target={work.link?.startsWith('http') ? '_blank' : undefined}
                  rel={work.link?.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="about-work-arrow-link"
                  aria-label={`Learn more about ${work.title}`}
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
