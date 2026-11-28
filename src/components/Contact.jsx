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
    <section id="contact" className="section">
      <div className="container contact-grid">
        <div className="section-heading reveal">
          <span className="section-index">05 / Contact</span>
          <h2>Let&apos;s Connect</h2>
          <p className="section-lead">
            Looking for an internship, a junior role, or just want to talk about
            web development? Reach out — I&apos;d be glad to hear from you.
          </p>

          <div className="contact-list">
            {contactRows.map((row) => {
              const content = (
                <>
                  <span className="contact-icon"><i className={row.icon} aria-hidden="true"></i></span>
                  <span><small>{row.label}</small><strong>{row.value}</strong></span>
                </>
              );

              return row.href ? (
                <a
                  key={row.label}
                  href={row.href}
                  {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {content}
                </a>
              ) : (
                <div className="contact-row" key={row.label}>{content}</div>
              );
            })}
          </div>
        </div>

        <div className="contact-form-wrap reveal">
          <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a message</h3>
            <p className="form-hint">This opens your email app with your message ready to send.</p>
            <label>
              <span>Your email</span>
              <input type="email" name="email" placeholder="you@example.com" required autoComplete="email" />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="6" placeholder="Tell me about the opportunity or your idea..." required></textarea>
            </label>
            <button className="btn btn-primary" type="submit">
              Open Email App <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
