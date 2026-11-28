const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand brand--footer" href="#home">
            <span className="brand-mark" aria-hidden="true">MA</span>
            <span className="brand-text">mushtaq<span className="brand-dot">.</span>dev</span>
          </a>
          <p>Junior Frontend Developer · Aspiring Full-Stack Developer<br />CSE student, World University of Bangladesh.</p>
        </div>
        <div>
          <h4>Navigate</h4>
          <ul className="footer-links">
            {links.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Elsewhere</h4>
          <div className="footer-social">
            <a href="https://github.com/mushtaqahammed" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fa-brands fa-github" aria-hidden="true"></i></a>
            <a href="https://www.linkedin.com/in/mushtaq-ahammed-1198bb452/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>
            <a href="mailto:mushtaqahammed4920@gmail.com" aria-label="Email"><i className="fa-regular fa-envelope" aria-hidden="true"></i></a>
          </div>
          <a className="footer-mail" href="mailto:mushtaqahammed4920@gmail.com">mushtaqahammed4920@gmail.com</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© <span id="year">{new Date().getFullYear()}</span> Mushtaq Ahammed. Built with HTML, CSS and a lot of curiosity.</p>
        <a href="#home">Back to top <i className="fa-solid fa-arrow-up" aria-hidden="true"></i></a>
      </div>
    </footer>
  );
}
