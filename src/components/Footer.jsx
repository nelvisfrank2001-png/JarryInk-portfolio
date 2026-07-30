import InkMark from "./InkMark";
import "./Footer.css";

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/_jarry.ink?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
];

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <InkMark className="footer__mark" tone="brand" />
            <div>
              <p className="footer__wordmark">
                Jarry<span>Ink</span>
              </p>
              <p className="footer__tagline">
                Creating powerful visual experiences through design and
                color.
              </p>
            </div>
          </div>

          <nav className="footer__col" aria-label="Footer navigation">
            <p className="footer__col-title">Navigate</p>
            <ul>
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <p className="footer__col-title">Follow</p>
            <ul>
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">Studio</p>
            <p className="footer__text">Dar es Salaam, Tanzania</p>
            <p className="footer__text">wazirijafary779@gmail.com</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 JarryInk. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
