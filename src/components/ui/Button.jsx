export function Button({
  children,
  variant = 'primary', // 'primary' | 'outline' | 'circle' | 'text' | 'dark'
  href,
  onClick,
  className = '',
  icon,
  ariaLabel,
  type = 'button',
  ...rest
}) {
  const combinedClass = `btn btn-${variant} ${className}`.trim()

  if (href) {
    return (
      <a
        href={href}
        className={combinedClass}
        aria-label={ariaLabel}
        {...rest}
      >
        {children}
        {icon && <span className="btn-icon">{icon}</span>}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={combinedClass}
      onClick={onClick}
      aria-label={ariaLabel}
      {...rest}
    >
      {children}
      {icon && <span className="btn-icon">{icon}</span>}
    </button>
  )
}
