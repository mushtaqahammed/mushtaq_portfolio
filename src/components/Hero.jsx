import Reveal from './Reveal.jsx';
import {
  buttonBase,
  buttonOutlineLight,
  buttonPrimary,
  containerClass,
} from '../uiStyles.js';

const codeLines = [
  <><span className="tok-key text-[#7dd3fc]">const</span> developer = {'{'}</>,
  <>{'  '}<span className="tok-prop text-[#e2e8f0]">name</span>: <span className="tok-str text-[#86efac]">{"'Mushtaq Ahammed'"}</span>,</>,
  <>{'  '}<span className="tok-prop text-[#e2e8f0]">role</span>: <span className="tok-str text-[#86efac]">{"'Junior Frontend Developer'"}</span>,</>,
  <>{'  '}<span className="tok-prop text-[#e2e8f0]">focus</span>: [<span className="tok-str text-[#86efac]">{"'React'"}</span>, <span className="tok-str text-[#86efac]">{"'Next.js'"}</span>],</>,
  <>{'  '}<span className="tok-prop text-[#e2e8f0]">learning</span>: <span className="tok-str text-[#86efac]">{"'Node · Express · MongoDB'"}</span>,</>,
  <>{'  '}<span className="tok-prop text-[#e2e8f0]">basedIn</span>: <span className="tok-str text-[#86efac]">{"'Dhaka, BD'"}</span></>,
  <>{'};'}</>,
  <></>,
  <><span className="tok-fn text-[#fbbf24]">build</span>(developer);</>,
];

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-[88px] bg-ink py-[112px] text-[#e2e8f0] max-nav:py-[80px] max-nav:pb-[72px]">
      <div className={`${containerClass} grid grid-cols-[1.05fr_0.95fr] items-center gap-16 max-wide:gap-[52px] max-md2:gap-12 max-nav:grid-cols-1`}>
        <Reveal className="hero-copy">
          <p className="mb-6 inline-flex items-center gap-[9px] rounded-full border border-[#60a5fa4d] bg-[#60a5fa17] px-4 py-2 text-[13px] font-semibold tracking-[0.01em] text-[#bfdbfe]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#4ade80] shadow-[0_0_0_4px_rgba(74,222,128,0.14)]"></span>
            Open to internships and junior developer roles
          </p>
          <h1 className="max-w-[14ch] text-[clamp(2.5rem,5.4vw,4.1rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-white [text-wrap:balance] max-wide:max-w-none">
            Hi, I&apos;m <span className="text-accent-light">Mushtaq Ahammed</span>.
          </h1>
          <p className="mt-4 font-mono text-[clamp(0.9rem,1.6vw,1.05rem)] font-medium text-[#93c5fd]">
            Junior Frontend Developer <span className="mx-[6px] text-[#475569]">/</span> Aspiring Full-Stack Developer
          </p>
          <p className="mt-5 max-w-[52ch] text-base text-[#aab6c8]">
            CSE student at World University of Bangladesh. I build responsive,
            user-friendly web experiences with JavaScript, React and Next.js —
            and I&apos;m growing my backend skills with Node.js, Express and MongoDB.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 max-sm2:[&>*]:w-full">
            <a className={`${buttonBase} ${buttonPrimary}`} href="#projects">
              View Projects <i className="fa-solid fa-arrow-right text-[13px]" aria-hidden="true"></i>
            </a>
            <a className={`${buttonBase} ${buttonOutlineLight}`} href="mailto:mushtaqahammed4920@gmail.com">
              <i className="fa-regular fa-envelope text-[13px]" aria-hidden="true"></i> Email Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-[13px] text-[#94a3b8] max-sm2:gap-x-[18px] max-sm2:gap-y-3">
            <a className="inline-flex items-center gap-[7px] transition-colors duration-200 hover:text-white" href="https://github.com/mushtaqahammed" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github text-[15px] text-accent-light" aria-hidden="true"></i> GitHub
            </a>
            <a className="inline-flex items-center gap-[7px] transition-colors duration-200 hover:text-white" href="https://www.linkedin.com/in/mushtaq-ahammed-1198bb452/" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-linkedin-in text-[15px] text-accent-light" aria-hidden="true"></i> LinkedIn
            </a>
            <span className="inline-flex items-center gap-[7px]">
              <i className="fa-solid fa-location-dot text-[15px] text-accent-light" aria-hidden="true"></i> Dhaka, Bangladesh
            </span>
          </div>
        </Reveal>

        <Reveal className="hero-visual max-w-[620px] max-nav:mx-auto">
          <div className="overflow-hidden rounded-2xl border border-[#94a3b82b] bg-[#111c30] shadow-[0_24px_56px_rgba(0,0,0,0.28)]">
            <div className="flex h-[42px] items-center gap-[14px] border-b border-[#94a3b824] bg-[#0d1728] px-4">
              <span className="inline-flex gap-[6px]" aria-hidden="true">
                <i className="h-[9px] w-[9px] rounded-full bg-[#f87171]"></i>
                <i className="h-[9px] w-[9px] rounded-full bg-[#fbbf24]"></i>
                <i className="h-[9px] w-[9px] rounded-full bg-[#4ade80]"></i>
              </span>
              <span className="font-mono text-xs text-[#94a3b8]">about-me.js</span>
            </div>
            <pre className="overflow-x-auto px-[26px] py-7 max-sm2:px-4 max-sm2:py-[18px]">
              <code className="whitespace-pre font-mono text-[13px] leading-[1.85] text-[#cbd5e1] max-sm2:text-[11px]">
                {codeLines.map((line, index) => (
                  <span key={index}>{line}{index < codeLines.length - 1 ? '\n' : ''}</span>
                ))}
              </code>
            </pre>
          </div>
          <p className="mt-[18px] flex items-center justify-center gap-2 font-mono text-xs text-[#94a3b8]">
            <i className="fa-solid fa-code text-accent-light" aria-hidden="true"></i> CSE student · Web developer
          </p>
        </Reveal>
      </div>
    </section>
  );
}
