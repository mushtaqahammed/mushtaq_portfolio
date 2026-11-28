import Reveal from './Reveal.jsx';
import { containerClass } from '../uiStyles.js';

export default function About() {
  return (
    <section id="about" className="scroll-mt-[88px] bg-bg py-[88px]">
      <div className={`${containerClass} grid grid-cols-[0.85fr_1.15fr] gap-20 max-wide:gap-[52px] max-nav:grid-cols-1`}>
        <Reveal className="about-aside">
          <div className="mb-6">
            <span className="mb-[14px] block font-mono text-xs font-semibold uppercase tracking-[0.06em] text-accent">01 / About</span>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink [text-wrap:balance]">About Me</h2>
            <p className="mt-[14px] max-w-[58ch] text-base text-muted">A little about who I am and what I&apos;m building towards.</p>
          </div>

          <figure className="m-0 max-w-[380px] max-nav:mx-auto">
            <img
              className="block aspect-[4/5] w-full rounded-[18px] border border-line bg-surface object-cover object-[center_30%] shadow-[0_12px_32px_rgba(15,23,42,0.06)]"
              src="/images/foysal.jpg"
              alt="Profile portrait"
              width="1448"
              height="1086"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>

        <Reveal className="about-body text-[15.5px] text-text">
          <p>
            I am a Computer Science and Engineering student at World University
            of Bangladesh with a strong interest in web development and modern
            software technologies. I enjoy building responsive, user-friendly
            web applications and solving real-world problems through programming.
          </p>
          <p className="mt-[14px]">
            I primarily work with JavaScript, React.js, Next.js and modern
            frontend technologies, while continuously developing my backend
            development skills using Node.js, Express.js and MongoDB.
          </p>
          <p className="mt-[14px]">
            I am passionate about learning new technologies, improving my
            problem-solving abilities, and growing as a professional software
            developer.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 max-sm2:grid-cols-1">
            <div className="rounded-[10px] border border-line border-l-[3px] border-l-accent bg-surface px-4 py-[13px]">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.07em] text-muted">Department</span>
              <strong className="text-sm font-semibold leading-[1.4] text-ink-soft">Computer Science &amp; Engineering</strong>
            </div>
            <div className="rounded-[10px] border border-line border-l-[3px] border-l-accent bg-surface px-4 py-[13px]">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.07em] text-muted">Institution</span>
              <strong className="text-sm font-semibold leading-[1.4] text-ink-soft">World University of Bangladesh</strong>
            </div>
            <div className="rounded-[10px] border border-line border-l-[3px] border-l-accent bg-surface px-4 py-[13px]">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.07em] text-muted">Studying since</span>
              <strong className="text-sm font-semibold leading-[1.4] text-ink-soft">2025</strong>
            </div>
            <div className="rounded-[10px] border border-line border-l-[3px] border-l-accent bg-surface px-4 py-[13px]">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.07em] text-muted">Based in</span>
              <strong className="text-sm font-semibold leading-[1.4] text-ink-soft">Dhaka, Bangladesh</strong>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
