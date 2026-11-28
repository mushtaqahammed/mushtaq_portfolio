import { containerClass } from '../uiStyles.js';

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
    <footer className="bg-ink pb-7 pt-[72px] text-[#cbd5e1]">
      <div className={`${containerClass} grid grid-cols-[1.5fr_0.8fr_1fr] gap-[56px] max-nav:grid-cols-2 max-sm2:grid-cols-1`}>
        <div>
          <a className="mb-4 inline-flex items-center gap-[11px] text-[19px] font-extrabold tracking-[-0.03em] text-white max-sm2:text-[17px]" href="#home">
            <span className="grid h-9 w-9 place-items-center rounded-[9px] bg-[#1e293b] font-mono text-[13px] font-semibold tracking-[-0.04em] text-accent-light" aria-hidden="true">MA</span>
            <span className="brand-text">mushtaq<span className="text-accent">.</span>dev</span>
          </a>
          <p className="max-w-[42ch] text-[13.5px] text-[#94a3b8]">
            Junior Frontend Developer · Aspiring Full-Stack Developer<br />CSE student, World University of Bangladesh.
          </p>
        </div>
        <div>
          <h4 className="mb-[18px] text-xs font-semibold uppercase tracking-[0.08em] text-white">Navigate</h4>
          <ul className="flex flex-col gap-[9px]">
            {links.map((link) => (
              <li key={link.href}>
                <a className="text-[13.5px] text-[#94a3b8] transition-colors duration-200 hover:text-white" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-[18px] text-xs font-semibold uppercase tracking-[0.08em] text-white">Elsewhere</h4>
          <div className="mb-[18px] flex gap-[10px]">
            <a className="grid h-[38px] w-[38px] place-items-center rounded-[9px] border border-[#94a3b83d] text-[15px] text-[#cbd5e1] transition-[border-color,color] duration-200 hover:border-accent-light hover:text-accent-light" href="https://github.com/mushtaqahammed" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fa-brands fa-github" aria-hidden="true"></i></a>
            <a className="grid h-[38px] w-[38px] place-items-center rounded-[9px] border border-[#94a3b83d] text-[15px] text-[#cbd5e1] transition-[border-color,color] duration-200 hover:border-accent-light hover:text-accent-light" href="https://www.linkedin.com/in/mushtaq-ahammed-1198bb452/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>
            <a className="grid h-[38px] w-[38px] place-items-center rounded-[9px] border border-[#94a3b83d] text-[15px] text-[#cbd5e1] transition-[border-color,color] duration-200 hover:border-accent-light hover:text-accent-light" href="mailto:mushtaqahammed4920@gmail.com" aria-label="Email"><i className="fa-regular fa-envelope" aria-hidden="true"></i></a>
          </div>
          <a className="text-[13px] text-[#93c5fd]" href="mailto:mushtaqahammed4920@gmail.com">mushtaqahammed4920@gmail.com</a>
        </div>
      </div>
      <div className={`${containerClass} mt-[56px] flex items-center justify-between gap-5 border-t border-[#94a3b829] pt-6 max-sm2:flex-col max-sm2:items-start max-sm2:gap-[10px]`}>
        <p className="text-[12.5px]">© <span id="year">{new Date().getFullYear()}</span> Mushtaq Ahammed. Built with HTML, CSS and a lot of curiosity.</p>
        <a className="inline-flex items-center gap-[6px] text-[12.5px] font-semibold text-[#cbd5e1] transition-colors duration-200 hover:text-accent-light" href="#home">Back to top <i className="fa-solid fa-arrow-up" aria-hidden="true"></i></a>
      </div>
    </footer>
  );
}
