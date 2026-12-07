import { ArrowDown } from '../ui/Icons'

export function Hero({ data }) {
  const { stats, greeting, tagline, subtext, image, scrollText } = data

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* Left Column: Stats & Headline */}
        <div className="hero-content">
          {/* Key Metrics / Highlights Header */}
          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="hero-stat-card">
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Main Greeting & Typography */}
          <div className="hero-typography">
            <h1 className="hero-title">{greeting}</h1>
            <h2 className="hero-subtitle">{tagline}</h2>
          </div>

          <p className="hero-description">{subtext}</p>

          {/* Scroll Down Anchor */}
          <a href="#about" className="hero-scroll-btn" aria-label="Scroll to About Me section">
            <span className="hero-scroll-icon">
              <ArrowDown size={18} />
            </span>
            <span className="hero-scroll-text">{scrollText}</span>
          </a>
        </div>

        {/* Right Column: Hero Portrait */}
        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img
              src={image}
              alt="Yusuf Ardianto - Software Engineer"
              className="hero-image"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
