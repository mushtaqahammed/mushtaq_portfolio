const skillGroups = [
  {
    icon: 'fa-solid fa-code',
    color: 'blue',
    title: 'Programming Languages',
    skills: [
      { icon: 'fa-brands fa-js', className: 'ico-js', label: 'JavaScript' },
      { badge: 'C++', className: 'ico-cpp', label: 'C++' },
      { icon: 'fa-brands fa-html5', className: 'ico-html', label: 'HTML5' },
      { icon: 'fa-brands fa-css3-alt', className: 'ico-css', label: 'CSS3' },
    ],
  },
  {
    icon: 'fa-solid fa-puzzle-piece',
    color: 'violet',
    title: 'Frontend Development',
    skills: [
      { icon: 'fa-brands fa-react', className: 'ico-react', label: 'React.js' },
      { badge: 'N', className: 'ico-next', label: 'Next.js' },
      { badge: 'TW', className: 'ico-tailwind', label: 'Tailwind CSS' },
      { icon: 'fa-solid fa-mobile-screen-button', className: 'ico-responsive', label: 'Responsive Web Design' },
    ],
  },
  {
    icon: 'fa-solid fa-server',
    color: 'teal',
    title: 'Backend Development',
    skills: [
      { icon: 'fa-brands fa-node-js', className: 'ico-node', label: 'Node.js' },
      { badge: 'Ex', className: 'ico-express', label: 'Express.js' },
      { icon: 'fa-solid fa-diagram-project', className: 'ico-api', label: 'REST APIs' },
    ],
  },
  {
    icon: 'fa-solid fa-database',
    color: 'green',
    title: 'Database',
    skills: [
      { badge: 'M', className: 'ico-mongo', label: 'MongoDB' },
    ],
  },
  {
    icon: 'fa-solid fa-shield-halved',
    color: 'amber',
    title: 'Authentication & Payment',
    skills: [
      { badge: 'BA', className: 'ico-auth', label: 'BetterAuth' },
      { badge: 'JWT', className: 'ico-jwt', label: 'JWT' },
      { icon: 'fa-brands fa-stripe', className: 'ico-stripe', label: 'Stripe Integration' },
    ],
  },
  {
    icon: 'fa-solid fa-screwdriver-wrench',
    color: 'slate',
    title: 'Tools & Technologies',
    skills: [
      { icon: 'fa-brands fa-git-alt', className: 'ico-git', label: 'Git' },
      { icon: 'fa-brands fa-github', className: 'ico-github', label: 'GitHub' },
      { badge: 'VS', className: 'ico-vscode', label: 'VS Code' },
      { icon: 'fa-brands fa-npm', className: 'ico-npm', label: 'npm' },
      { badge: 'IB', className: 'ico-imgbb', label: 'ImgBB API' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-heading centered reveal">
          <span className="section-index">02 / Skills</span>
          <h2>Technical Skills</h2>
          <p className="section-lead">The tools and technologies I work with, grouped by what they do.</p>
        </div>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article className="skill-card reveal" key={group.title}>
              <div className="skill-card-head">
                <span className={`skill-icon skill-icon--${group.color}`}>
                  <i className={group.icon} aria-hidden="true"></i>
                </span>
                <h3>{group.title}</h3>
              </div>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill.label}>
                    <span className={`tech-icon ${skill.className}`}>
                      {skill.icon ? <i className={skill.icon} aria-hidden="true"></i> : skill.badge}
                    </span> {skill.label}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
