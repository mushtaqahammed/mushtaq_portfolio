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
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-index">04 / Education</span>
          <h2>Education &amp; Learning</h2>
          <p className="section-lead">My academic path and the fundamentals I keep sharpening.</p>
        </div>

        <div className="info-grid">
          <article className="info-card reveal">
            <span className="info-icon"><i className="fa-solid fa-graduation-cap" aria-hidden="true"></i></span>
            <h3>B.Sc. in Computer Science and Engineering</h3>
            <dl className="detail-list">
              {details.map((item) => (
                <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
              ))}
            </dl>
          </article>

          <article className="info-card reveal">
            <span className="info-icon"><i className="fa-solid fa-bullseye" aria-hidden="true"></i></span>
            <h3>Problem Solving &amp; Continuous Learning</h3>
            <ul className="learning-list">
              {learning.map((item) => (
                <li key={item}><i className="fa-solid fa-check" aria-hidden="true"></i> {item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
