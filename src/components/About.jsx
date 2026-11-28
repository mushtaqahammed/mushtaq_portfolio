export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-aside reveal">
          <div className="section-heading">
            <span className="section-index">01 / About</span>
            <h2>About Me</h2>
            <p className="section-lead">A little about who I am and what I&apos;m building towards.</p>
          </div>

          <figure className="about-profile">
            <img
              src="/images/foysal.jpg"
              alt="Profile portrait"
              width="1448"
              height="1086"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        <div className="about-body reveal">
          <p>
            I am a Computer Science and Engineering student at World University
            of Bangladesh with a strong interest in web development and modern
            software technologies. I enjoy building responsive, user-friendly
            web applications and solving real-world problems through programming.
          </p>
          <p>
            I primarily work with JavaScript, React.js, Next.js and modern
            frontend technologies, while continuously developing my backend
            development skills using Node.js, Express.js and MongoDB.
          </p>
          <p>
            I am passionate about learning new technologies, improving my
            problem-solving abilities, and growing as a professional software
            developer.
          </p>

          <div className="fact-grid">
            <div className="fact">
              <span className="fact-label">Department</span>
              <strong>Computer Science &amp; Engineering</strong>
            </div>
            <div className="fact">
              <span className="fact-label">Institution</span>
              <strong>World University of Bangladesh</strong>
            </div>
            <div className="fact">
              <span className="fact-label">Studying since</span>
              <strong>2025</strong>
            </div>
            <div className="fact">
              <span className="fact-label">Based in</span>
              <strong>Dhaka, Bangladesh</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
