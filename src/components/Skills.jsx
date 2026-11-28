import Reveal from './Reveal.jsx';
import { containerClass, sectionClass } from '../uiStyles.js';

const skillIconStyles = {
  blue: 'bg-[#dbeafe] text-[#1d4ed8]',
  violet: 'bg-[#ede9fe] text-[#6d28d9]',
  teal: 'bg-[#ccfbf1] text-[#0f766e]',
  green: 'bg-[#dcfce7] text-[#15803d]',
  amber: 'bg-[#fef3c7] text-[#b45309]',
  slate: 'bg-[#e2e8f0] text-[#334155]',
};

const techStyles = {
  'ico-js': 'bg-[#fef3c7] text-[#a16207]',
  'ico-cpp': 'bg-[#dbeafe] text-[#1d4ed8]',
  'ico-html': 'bg-[#ffedd5] text-[#c2410c]',
  'ico-css': 'bg-[#dbeafe] text-[#1d4ed8]',
  'ico-react': 'bg-[#cffafe] text-[#0e7490]',
  'ico-next': 'bg-[#e2e8f0] text-[#0f172a]',
  'ico-tailwind': 'bg-[#cffafe] text-[#0e7490]',
  'ico-responsive': 'bg-[#e0e7ff] text-[#4338ca]',
  'ico-node': 'bg-[#dcfce7] text-[#15803d]',
  'ico-express': 'bg-[#e2e8f0] text-[#334155]',
  'ico-api': 'bg-[#e0e7ff] text-[#4338ca]',
  'ico-mongo': 'bg-[#dcfce7] text-[#15803d]',
  'ico-auth': 'bg-[#f3e8ff] text-[#7e22ce]',
  'ico-jwt': 'bg-[#fee2e2] text-[#b91c1c] text-[8px]',
  'ico-stripe': 'bg-[#ede9fe] text-[#5b21b6]',
  'ico-git': 'bg-[#ffedd5] text-[#c2410c]',
  'ico-github': 'bg-[#e2e8f0] text-[#0f172a]',
  'ico-vscode': 'bg-[#dbeafe] text-[#1d4ed8]',
  'ico-npm': 'bg-[#fee2e2] text-[#b91c1c]',
  'ico-imgbb': 'bg-[#dbeafe] text-[#1d4ed8]',
};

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
    <section id="skills" className={`${sectionClass} bg-bg-alt`}>
      <div className={containerClass}>
        <Reveal className="mx-auto mb-[52px] max-w-[660px] text-center">
          <span className="mb-[14px] block font-mono text-xs font-semibold uppercase tracking-[0.06em] text-accent">02 / Skills</span>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink [text-wrap:balance]">Technical Skills</h2>
          <p className="mt-[14px] max-w-[58ch] text-base text-muted">The tools and technologies I work with, grouped by what they do.</p>
        </Reveal>

        <div className="grid grid-cols-3 gap-[22px] max-md2:grid-cols-2 max-sm2:grid-cols-1">
          {skillGroups.map((group) => (
            <Reveal
              as="article"
              key={group.title}
              className="rounded-[14px] border border-line bg-surface p-7 shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-[border-color,transform] duration-200 hover:-translate-y-[3px] hover:border-[#bfdbfe]"
            >
              <div className="mb-[22px] flex items-center gap-3">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-[9px] text-[15px] ${skillIconStyles[group.color]}`}>
                  <i className={group.icon} aria-hidden="true"></i>
                </span>
                <h3 className="text-[15.5px] font-bold tracking-[-0.01em] text-ink">{group.title}</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {group.skills.map((skill) => (
                  <li key={skill.label} className="flex items-center gap-[11px] text-sm font-medium text-ink-soft">
                    <span className={`grid h-[30px] w-[30px] shrink-0 place-items-center rounded-lg font-mono text-[10px] font-bold tracking-[-0.04em] [&>i]:text-[15px] ${techStyles[skill.className]}`}>
                      {skill.icon ? <i className={skill.icon} aria-hidden="true"></i> : skill.badge}
                    </span> {skill.label}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
