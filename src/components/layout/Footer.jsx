import { ArrowUpRight } from '../ui/Icons'

export function Footer({ navigation, email, copyright, socials }) {
  return (
    <footer id="contact" className="site-footer">
      <div className="footer-container">
        {/* Top / Main Footer Row */}
        <div className="footer-main">
          {/* Left Column: Navigation & Copyright */}
          <div className="footer-left">
            <nav className="footer-nav" aria-label="Footer Navigation">
              <ul className="footer-nav-list">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="footer-nav-link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="footer-copyright">{copyright}</p>
          </div>

          {/* Right Column: Heroic Email Callout */}
          <div className="footer-right">
            <a
              href={`mailto:${email}`}
              className="footer-email-link"
              aria-label={`Send email to ${email}`}
            >
              <span className="footer-email-text">{email}</span>
              <span className="footer-email-icon" aria-hidden="true">
                <ArrowUpRight size={28} />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Bar: Social Media Links */}
        <div className="footer-bottom">
          <div className="footer-socials">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                className="footer-social-link"
              >
                <span>{social.name}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
