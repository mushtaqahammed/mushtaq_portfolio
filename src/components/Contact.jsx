import Reveal from './Reveal.jsx';
import { buttonBase, buttonPrimary, containerClass } from '../uiStyles.js';

const contactRows = [
  {
    icon: 'fa-regular fa-envelope',
    label: 'Email',
    value: 'mushtaqahammed4920@gmail.com',
    href: 'mailto:mushtaqahammed4920@gmail.com',
  },
  {
    icon: 'fa-solid fa-phone',
    label: 'Phone',
    value: '+8801855430876',
    href: 'tel:+8801855430876',
  },
  {
    icon: 'fa-solid fa-location-dot',
    label: 'Location',
    value: 'Dhaka, Bangladesh',
  },
  {
    icon: 'fa-brands fa-github',
    label: 'GitHub',
    value: 'github.com/mushtaqahammed',
    href: 'https://github.com/mushtaqahammed',
    external: true,
  },
  {
    icon: 'fa-brands fa-linkedin-in',
    label: 'LinkedIn',
    value: 'mushtaq-ahammed-1198bb452',
    href: 'https://www.linkedin.com/in/mushtaq-ahammed-1198bb452/',
    external: true,
  },
];

function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const email = String(data.get('email') || '').trim();
  const message = String(data.get('message') || '').trim();

  const subject = 'Portfolio enquiry';
  const body = message + '\n\nFrom: ' + email;

  window.location.href =
    'mailto:mushtaqahammed4920@gmail.com?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(body);
}

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-[88px] bg-bg py-[112px] max-wide:py-24 max-nav:py-[88px]">
      <div className={`${containerClass} grid grid-cols-2 gap-[72px] max-wide:gap-[52px] max-nav:grid-cols-1`}>
        <Reveal className="max-w-[660px]">
          <span className="mb-[14px] block font-mono text-xs font-semibold uppercase tracking-[0.06em] text-accent">05 / Contact</span>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink [text-wrap:balance]">Let&apos;s Connect</h2>
          <p className="mt-[14px] max-w-[58ch] text-base text-muted">
            Looking for an internship, a junior role, or just want to talk about
            web development? Reach out — I&apos;d be glad to hear from you.
          </p>

          <div className="mt-[34px] flex flex-col gap-2">
            {contactRows.map((row) => {
              const content = (
                <>
                  <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-accent-wash text-[15px] text-accent">
                    <i className={row.icon} aria-hidden="true"></i>
                  </span>
                  <span>
                    <small className="block text-[11px] uppercase tracking-[0.07em] text-muted">{row.label}</small>
                    <strong className="block break-words text-sm font-semibold text-ink-soft transition-colors duration-200">{row.value}</strong>
                  </span>
                </>
              );

              const rowClass = 'flex items-center gap-[14px] py-[10px] hover:[&>span>strong]:text-accent';

              return row.href ? (
                <a
                  key={row.label}
                  className={rowClass}
                  href={row.href}
                  {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {content}
                </a>
              ) : (
                <div className={rowClass} key={row.label}>{content}</div>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="rounded-[18px] border border-line bg-surface p-[34px] shadow-[0_12px_32px_rgba(15,23,42,0.06)] max-sm2:p-6">
          <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
            <h3 className="text-xl font-bold tracking-[-0.02em] text-ink [text-wrap:balance]">Send a message</h3>
            <p className="mb-[22px] mt-[6px] text-[13px] text-muted">This opens your email app with your message ready to send.</p>
            <label className="mb-[18px] block">
              <span className="mb-[7px] block text-[13px] font-semibold text-ink-soft">Your email</span>
              <input
                className="w-full rounded-[9px] border border-line bg-[#fbfcfe] px-[14px] py-3 text-sm text-ink outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent focus:ring-[3px] focus:ring-accent/10"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </label>
            <label className="mb-[18px] block">
              <span className="mb-[7px] block text-[13px] font-semibold text-ink-soft">Message</span>
              <textarea
                className="min-h-[130px] w-full resize-y rounded-[9px] border border-line bg-[#fbfcfe] px-[14px] py-3 text-sm text-ink outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent focus:ring-[3px] focus:ring-accent/10"
                name="message"
                rows="6"
                placeholder="Tell me about the opportunity or your idea..."
                required
              ></textarea>
            </label>
            <button className={`${buttonBase} ${buttonPrimary} mt-[6px]`} type="submit">
              Open Email App <i className="fa-solid fa-paper-plane text-[13px]" aria-hidden="true"></i>
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
