import Reveal from './Reveal.jsx';
import {
  buttonBase,
  buttonOutline,
  buttonPrimary,
  buttonSmall,
  containerClass,
  sectionClass,
} from '../uiStyles.js';

const projects = [
  {
    visual: 'bg-[#10233b]',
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
    visual: 'bg-[#1b2140]',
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
    <section id="projects" className={sectionClass}>
      <div className={containerClass}>
        <Reveal className="mb-[52px] max-w-[660px]">
          <span className="mb-[14px] block font-mono text-xs font-semibold uppercase tracking-[0.06em] text-accent">03 / Projects</span>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink [text-wrap:balance]">Featured Projects</h2>
          <p className="mt-[14px] max-w-[58ch] text-base text-muted">A couple of full-stack applications I&apos;ve designed and built.</p>
        </Reveal>

        <div className="grid grid-cols-2 items-start gap-[26px] max-nav:grid-cols-1">
          {projects.map((project) => (
            <Reveal
              as="article"
              key={project.title}
              className="overflow-hidden rounded-[18px] border border-line bg-surface shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[#bfdbfe]"
            >
              <div className={`relative grid h-40 place-items-center overflow-hidden ${project.visual} after:absolute after:inset-0 after:bg-[radial-gradient(rgba(148,163,184,0.16)_1px,transparent_1px)] after:bg-[length:18px_18px] after:opacity-35 after:content-['']`}>
                <span className="relative z-[1] rounded-[14px] border border-white/25 px-[18px] py-2 font-mono text-[42px] font-semibold tracking-[-0.06em] text-white/90" aria-hidden="true">{project.glyph}</span>
                <span className="absolute bottom-[18px] left-5 z-[2] rounded-full border border-white/20 bg-white/10 px-3 py-[5px] text-[11.5px] font-semibold text-[#e2e8f0]">{project.category}</span>
              </div>

              <div className="p-[30px] max-sm2:p-6">
                <h3 className="text-[23px] font-bold tracking-[-0.03em] text-ink [text-wrap:balance]">{project.title}</h3>
                <p className="mt-[10px] text-[14.5px] text-muted">{project.description}</p>

                <ul className="mt-6 flex flex-col gap-[10px]">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-[10px] text-[13.5px] leading-[1.5] text-text">
                      <i className="fa-solid fa-check mt-[6px] shrink-0 text-[11px] text-accent" aria-hidden="true"></i> {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-[26px] flex flex-wrap gap-[7px]" aria-label="Technologies used">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-accent-wash px-[9px] py-1 font-mono text-[11px] font-medium text-[#1d4ed8]">{tag}</span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-[10px] border-t border-line pt-6">
                  <a className={`${buttonBase} ${buttonSmall} ${buttonPrimary}`} href={project.live} target="_blank" rel="noopener noreferrer">
                    Live Demo <i className="fa-solid fa-arrow-up-right-from-square text-[13px]" aria-hidden="true"></i>
                  </a>
                  <a className={`${buttonBase} ${buttonSmall} ${buttonOutline}`} href={project.client} target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-github text-[13px]" aria-hidden="true"></i> GitHub
                  </a>
                  <a className="inline-flex items-center gap-[5px] text-[12.5px] font-semibold text-muted transition-colors duration-200 hover:text-accent" href={project.server} target="_blank" rel="noopener noreferrer">
                    API repo <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
