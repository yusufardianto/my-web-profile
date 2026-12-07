import { useState } from 'react'
import { SectionTag } from '../ui/SectionTag'
import { ArrowUpRight, ArrowLeft, ArrowRight } from '../ui/Icons'

export function LatestWorks({ data }) {
  const { tag, heading, projects } = data
  const [activeIndex, setActiveIndex] = useState(0)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="works" className="works-section">
      <div className="works-container">
        {/* Centered Section Header */}
        <div className="works-header">
          <SectionTag className="works-tag">{tag}</SectionTag>
          <h2 className="works-heading">{heading}</h2>
        </div>

        {/* Projects Grid */}
        <div className="works-grid">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className={`work-card ${idx === activeIndex ? 'is-active-card' : ''}`}
            >
              <div className="work-card-image-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="work-card-img"
                  loading="lazy"
                />
                {/* Center overlay button for featured project or on hover */}
                <a
                  href={project.link}
                  target={project.link?.startsWith('http') ? '_blank' : undefined}
                  rel={project.link?.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="work-center-action"
                  aria-label={`Open project details for ${project.title}`}
                >
                  <ArrowUpRight size={22} />
                </a>
              </div>

              <div className="work-card-info">
                <div className="work-card-titles">
                  <h3 className="work-card-title">{project.title}</h3>
                  <p className="work-card-category">{project.category}</p>
                </div>
                <a
                  href={project.link}
                  target={project.link?.startsWith('http') ? '_blank' : undefined}
                  rel={project.link?.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="work-card-arrow-link"
                  aria-label={`View ${project.title}`}
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel / Navigation Bar */}
        <div className="works-controls">
          <button
            type="button"
            className="works-control-btn"
            onClick={handlePrev}
            aria-label="Previous work"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="works-dots" role="tablist" aria-label="Project slides">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                className={`works-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                role="tab"
                aria-selected={idx === activeIndex}
              />
            ))}
          </div>

          <button
            type="button"
            className="works-control-btn"
            onClick={handleNext}
            aria-label="Next work"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
