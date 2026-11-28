import Reveal from './Reveal.jsx';
import { containerClass, sectionClass } from '../uiStyles.js';

const details = [
  { label: 'Institution', value: 'World University of Bangladesh' },
  { label: 'Department', value: 'Computer Science and Engineering' },
  { label: 'Duration', value: '2025 – Present' },
  { label: 'Location', value: 'Dhaka, Bangladesh' },
];

const learning = [
  'Programming fundamentals',
  'C++ programming',
  'Data structures and algorithms',
  'Problem-solving practice',
  'Learning modern web development technologies',
];

export default function Education() {
  return (
    <section id="education" className={`${sectionClass} bg-bg-alt`}>
      <div className={containerClass}>
        <Reveal className="mb-[52px] max-w-[660px]">
          <span className="mb-[14px] block font-mono text-xs font-semibold uppercase tracking-[0.06em] text-accent">04 / Education</span>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink [text-wrap:balance]">Education &amp; Learning</h2>
          <p className="mt-[14px] max-w-[58ch] text-base text-muted">My academic path and the fundamentals I keep sharpening.</p>
        </Reveal>

        <div className="grid grid-cols-2 gap-6 max-nav:grid-cols-1">
          <Reveal as="article" className="rounded-[14px] border border-line bg-surface p-8 shadow-[0_12px_32px_rgba(15,23,42,0.06)] max-sm2:p-6">
            <span className="mb-5 grid h-11 w-11 place-items-center rounded-[11px] bg-accent-wash text-[18px] text-accent">
              <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>
            </span>
            <h3 className="mb-5 text-lg font-bold tracking-[-0.02em] text-ink [text-wrap:balance]">B.Sc. in Computer Science and Engineering</h3>
            <dl className="detail-list">
              {details.map((item) => (
                <div key={item.label} className="flex justify-between gap-4 border-t border-line py-[10px] text-[13.5px]">
                  <dt className="text-muted">{item.label}</dt>
                  <dd className="text-right font-semibold text-ink-soft">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal as="article" className="rounded-[14px] border border-line bg-surface p-8 shadow-[0_12px_32px_rgba(15,23,42,0.06)] max-sm2:p-6">
            <span className="mb-5 grid h-11 w-11 place-items-center rounded-[11px] bg-accent-wash text-[18px] text-accent">
              <i className="fa-solid fa-bullseye" aria-hidden="true"></i>
            </span>
            <h3 className="mb-5 text-lg font-bold tracking-[-0.02em] text-ink [text-wrap:balance]">Problem Solving &amp; Continuous Learning</h3>
            <ul className="flex flex-col gap-3">
              {learning.map((item) => (
                <li key={item} className="flex gap-[10px] text-sm text-ink-soft">
                  <i className="fa-solid fa-check mt-[6px] shrink-0 text-[11px] text-accent" aria-hidden="true"></i> {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
