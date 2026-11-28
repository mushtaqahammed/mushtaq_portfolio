const codeLines = [
  <><span className="tok-key">const</span> developer = {'{'}</>,
  <>{'  '}<span className="tok-prop">name</span>: <span className="tok-str">{"'Mushtaq Ahammed'"}</span>,</>,
  <>{'  '}<span className="tok-prop">role</span>: <span className="tok-str">{"'Junior Frontend Developer'"}</span>,</>,
  <>{'  '}<span className="tok-prop">focus</span>: [<span className="tok-str">{"'React'"}</span>, <span className="tok-str">{"'Next.js'"}</span>],</>,
  <>{'  '}<span className="tok-prop">learning</span>: <span className="tok-str">{"'Node · Express · MongoDB'"}</span>,</>,
  <>{'  '}<span className="tok-prop">basedIn</span>: <span className="tok-str">{"'Dhaka, BD'"}</span></>,
  <>{'};'}</>,
  <></>,
  <><span className="tok-fn">build</span>(developer);</>,
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <p className="availability"><span className="status-dot"></span> Open to internships and junior developer roles</p>
          <h1>Hi, I&apos;m <span className="accent">Mushtaq Ahammed</span>.</h1>
          <p className="hero-role">Junior Frontend Developer <span className="role-separator">/</span> Aspiring Full-Stack Developer</p>
          <p className="hero-intro">
            CSE student at World University of Bangladesh. I build responsive,
            user-friendly web experiences with JavaScript, React and Next.js —
            and I&apos;m growing my backend skills with Node.js, Express and MongoDB.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View Projects <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a className="btn btn-outline-light" href="mailto:mushtaqahammed4920@gmail.com">
              <i className="fa-regular fa-envelope" aria-hidden="true"></i> Email Me
            </a>
          </div>

          <div className="hero-meta">
            <a href="https://github.com/mushtaqahammed" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github" aria-hidden="true"></i> GitHub
            </a>
            <a href="https://www.linkedin.com/in/mushtaq-ahammed-1198bb452/" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i> LinkedIn
            </a>
            <span><i className="fa-solid fa-location-dot" aria-hidden="true"></i> Dhaka, Bangladesh</span>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="code-window">
            <div className="window-bar">
              <span className="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span className="window-title">about-me.js</span>
            </div>
            <pre><code>{codeLines.map((line, index) => (
              <span key={index}>{line}{index < codeLines.length - 1 ? '\n' : ''}</span>
            ))}</code></pre>
          </div>
          <p className="visual-caption"><i className="fa-solid fa-code" aria-hidden="true"></i> CSE student · Web developer</p>
        </div>
      </div>
    </section>
  );
}
