const RevealText = ({ text, reveal = text }: { text: string; reveal?: string }) => (
  <span className="reveal-text" aria-hidden="true">
    {[text, reveal].map((label, layer) => (
      <span className="reveal-layer" key={layer}>
        {[...label].map((letter, index) => (
          <span className="reveal-letter" key={index}>
            <span
              className={layer === 0 ? 'reveal-front' : 'reveal-back'}
              style={{ transitionDelay: `${Math.min(index * 30, 240)}ms` }}
            >
              {letter === ' ' ? '\u00a0' : letter}
            </span>
          </span>
        ))}
      </span>
    ))}
  </span>
);

export const Footer = () => (
  <footer className="personal-footer content-section" id="contact">
    <div className="footer-columns">
      <section aria-labelledby="footer-contact-heading">
        <h2 id="footer-contact-heading">Contact</h2>
        <ul>
          <li><a data-platform="gmail" href="mailto:wangdylanlorrenzo88@gmail.com" aria-label="Email wangdylanlorrenzo88@gmail.com"><RevealText text="Email me" reveal="wangdylanlorrenzo88@gmail.com" /></a></li>
          <li><a data-platform="whatsapp" href="https://wa.me/6281292892727" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +62 812-9289-2727"><RevealText text="WhatsApp" reveal="+62 812-9289-2727" /></a></li>
          <li>
            <a className="cv-button" href="/newResume.pdf" download="DylanLorrenzo_CV_Resume.pdf" aria-label="Download CV">
              <span className="cv-dot" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </span>
              <span>Download CV</span>
            </a>
          </li>
        </ul>
      </section>
      <section aria-labelledby="footer-elsewhere-heading">
        <h2 id="footer-elsewhere-heading">Elsewhere</h2>
        <ul>
          <li><a data-platform="github" href="https://github.com/dylanlurr" target="_blank" rel="noopener noreferrer" aria-label="GitHub @dylanlurr"><RevealText text="GitHub" reveal="@dylanlurr" /></a></li>
          <li><a data-platform="linkedin" href="https://www.linkedin.com/in/dylan-lorrenzo88" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn dylan-lorrenzo88"><RevealText text="LinkedIn" reveal="dylan-lorrenzo88" /></a></li>
          <li><a data-platform="instagram" href="https://www.instagram.com/dylanlorrenzoo/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer" aria-label="Instagram @dylanlorrenzoo"><RevealText text="Instagram" reveal="@dylanlorrenzoo" /></a></li>
        </ul>
      </section>
    </div>
    <p className="colophon">© {new Date().getFullYear()} Dylan Lorrenzo</p>
  </footer>
);
