const projects = [
  {
    visual: 'project-visual--mentor',
    glyph: 'ML',
    category: 'Full-Stack Web Application',
    title: 'MentorLagbe',
    description: 'A tuition and mentorship platform designed to connect students with tutors, with role-based functionality for students, tutors and administrators.',
    features: [
      'Role-based authentication and dashboards for Students, Tutors and Admins',
      'Tutors create, manage and track tuition posts',
      'Students browse tuition opportunities and submit applications',
      'Stripe integration for Pro subscription payments',
      'Admin dashboard for managing users and approving posts',
    ],
    tags: ['Next.js', 'React.js', 'Express.js', 'MongoDB', 'BetterAuth', 'Stripe', 'Tailwind CSS'],
    live: 'https://mentorlagbe-client-nine.vercel.app',
    client: 'https://github.com/mushtaqahammed/mentorlagbe-client',
    server: 'https://github.com/mushtaqahammed/mentorlagbe-server',
  },
  {
    visual: 'project-visual--book',
    glyph: 'BN',
    category: 'Book Management Web Application',
    title: 'BookNook',
    description: 'A book management application where users can explore books and manage borrowing activities in one place.',
    features: [
      'Browse and explore available books',
      'Add and manage book information',
      'Borrow and return books',
      'Authentication and protected routes',
    ],
    tags: ['Next.js', 'React.js', 'MongoDB', 'BetterAuth', 'Tailwind CSS'],
    live: 'https://booknook-forntend.vercel.app/',
    client: 'https://github.com/mushtaqahammed/booknook-client',
    server: 'https://github.com/mushtaqahammed/booknook-server',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-index">03 / Projects</span>
          <h2>Featured Projects</h2>
          <p className="section-lead">A couple of full-stack applications I&apos;ve designed and built.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.title}>
              <div className={`project-visual ${project.visual}`}>
                <span className="project-glyph" aria-hidden="true">{project.glyph}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="feature-list">
                  {project.features.map((feature) => (
                    <li key={feature}><i className="fa-solid fa-check" aria-hidden="true"></i> {feature}</li>
                  ))}
                </ul>
                <div className="tech-tags" aria-label="Technologies used">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-links">
                  <a className="btn btn-small btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">
                    Live Demo <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                  </a>
                  <a className="btn btn-small btn-outline" href={project.client} target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-github" aria-hidden="true"></i> GitHub
                  </a>
                  <a className="text-link" href={project.server} target="_blank" rel="noopener noreferrer">
                    API repo <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
