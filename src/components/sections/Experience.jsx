import { useState } from 'react'
import { SectionTag } from '../ui/SectionTag'
import { ArrowUpRight } from '../ui/Icons'

export function Experience({ data }) {
  const { tag, heading, intro, resumeText, resumeUrl, items } = data
  // Default to the item marked expandedByDefault or the 4th item (FutureTech Berlin)
  const defaultExpandedId =
    items.find((item) => item.expandedByDefault)?.id || items[3]?.id || items[0]?.id
  const [expandedId, setExpandedId] = useState(defaultExpandedId)

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        {/* Section Header */}
        <div className="experience-header">
          <div className="experience-header-left">
            <SectionTag>{tag}</SectionTag>
            <h2 className="experience-heading">{heading}</h2>
          </div>
          <div className="experience-header-right">
            <p className="experience-intro">{intro}</p>
            <a
              href={resumeUrl}
              className="experience-resume-link"
              aria-label="Download or view Resume CV"
            >
              <span>{resumeText}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Experience List / Accordion */}
        <div className="experience-list">
          {items.map((item) => {
            const isExpanded = expandedId === item.id

            return (
              <div
                key={item.id}
                className={`experience-row ${isExpanded ? 'is-expanded' : ''}`}
              >
                {/* Clickable Header Row */}
                <button
                  type="button"
                  className="experience-row-header"
                  onClick={() => toggleExpand(item.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`exp-content-${item.id}`}
                >
                  <div className="experience-company-wrap">
                    <span className="experience-company">{item.company}</span>
                  </div>

                  <div className="experience-role-wrap">
                    <span className="experience-role">{item.role}</span>
                  </div>

                  <div className="experience-period-wrap">
                    <span className="experience-period-badge">{item.period}</span>
                    <span
                      className={`experience-arrow-indicator ${
                        isExpanded ? 'active' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </button>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <div
                    id={`exp-content-${item.id}`}
                    className="experience-row-expanded"
                  >
                    <div className="experience-expanded-content">
                      {/* Gallery Thumbnails */}
                      {item.thumbnails && item.thumbnails.length > 0 && (
                        <div className="experience-thumbnails-grid">
                          {item.thumbnails.map((thumb, index) => (
                            <div
                              key={index}
                              className="experience-thumbnail-wrapper"
                            >
                              <img
                                src={thumb}
                                alt={`${item.company} project preview ${index + 1}`}
                                className="experience-thumbnail-img"
                                loading="lazy"
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Description & Action */}
                      <div className="experience-expanded-footer">
                        <p className="experience-expanded-desc">
                          {item.description}
                        </p>
                        <a
                          href="#works"
                          className="btn-circle-dark"
                          aria-label={`View full projects for ${item.company}`}
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
