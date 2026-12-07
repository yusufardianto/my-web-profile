export function SectionTag({ children, className = '' }) {
  return (
    <div className={`section-tag ${className}`}>
      <span className="section-tag-dot" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}
