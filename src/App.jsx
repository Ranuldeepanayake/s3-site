/**
 * Renders Ranul's portfolio, including experience, selected projects, skills,
 * education, and links to public contact details and the separately hosted CV.
 */
import { portfolio } from "./data/portfolio.js";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
];

/**
 * Renders the small directional arrow used beside prominent links.
 * @returns {import("react").JSX.Element} Decorative arrow icon.
 */
function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      <path d="M4.25 10h11.5m-4.75-4.75L15.75 10 11 14.75" />
    </svg>
  );
}

/**
 * Renders a numbered label shared by the portfolio's content sections.
 * @param {{ number: string, children: import("react").ReactNode }} props Section number and title.
 * @returns {import("react").JSX.Element} Accessible section label.
 */
function SectionLabel({ number, children }) {
  return (
    <p className="section-label">
      <span>{number}</span>
      <span aria-hidden="true">/</span>
      {children}
    </p>
  );
}

/**
 * Renders one external profile link with a consistent accessible label.
 * @param {{ href: string, label: string }} props Public profile URL and name.
 * @returns {import("react").JSX.Element} External profile link.
 */
function SocialLink({ href, label }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {label}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

/**
 * Composes the portfolio page from the CV-derived profile content.
 * The CV itself is intentionally hosted separately at the S3 bucket root.
 * @returns {import("react").JSX.Element} Complete, responsive portfolio.
 */
function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Ranul Deepanayake, home">
          <span className="wordmark-mark">R</span>
          <span>Ranul Deepanayake</span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-link" href="#contact">
          Let&apos;s talk <ArrowIcon />
        </a>
      </header>

      <main id="main">
        <section className="hero page-width" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              CLOUD &amp; DEVOPS ENGINEER <span aria-hidden="true">·</span> SRI LANKA
            </p>
            <h1 id="hero-title">
              Building
              <br />
              <span>reliable cloud</span>
              <br />
              foundations.
            </h1>
            <p className="hero-description">{portfolio.introduction}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#experience">
                Explore my work <ArrowIcon />
              </a>
              <a
                className="button button-light"
                href={portfolio.cvPath}
                target="_blank"
                rel="noreferrer"
              >
                View CV <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="cv-note">
              <a href={portfolio.cvPath} download>
                Download my CV
              </a>
              <span aria-hidden="true">·</span>
              PDF hosted separately
            </p>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-label label-top">CLOUD SYSTEMS</div>
            <div className="art-label label-bottom">BUILT TO RUN</div>
            <div className="art-stamp">RD</div>
            <span className="art-spark spark-one">✳</span>
            <span className="art-spark spark-two">✳</span>
          </div>
          <div className="hero-index" aria-hidden="true">
            <span>01</span>
            <span className="index-line" />
            <span>06</span>
          </div>
        </section>

        <section className="intro-section" id="about">
          <div className="page-width intro-grid">
            <SectionLabel number="01">ABOUT</SectionLabel>
            <div>
              <h2>
                Thoughtful systems.
                <br />
                <span>Reliable by design.</span>
              </h2>
              <p className="section-copy">{portfolio.about}</p>
            </div>
            <aside className="intro-aside">
              <span className="aside-spark" aria-hidden="true">
                ✳
              </span>
              <p>Curious by nature</p>
              <span>Always learning, always building</span>
            </aside>
          </div>
        </section>

        <section className="experience-section page-width" id="experience">
          <div className="section-heading">
            <SectionLabel number="02">EXPERIENCE</SectionLabel>
            <p className="section-note">
              Building, automating, and keeping services dependable.
            </p>
          </div>
          <div className="experience-list">
            {portfolio.experience.map((role, index) => (
              <article className="experience-item" key={role.company}>
                <div className="experience-marker" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="experience-content">
                  <div className="experience-heading">
                    <div>
                      <h3>{role.title}</h3>
                      <p className="experience-company">{role.company}</p>
                    </div>
                    <p className="experience-date">{role.dates}</p>
                  </div>
                  <p className="experience-summary">{role.summary}</p>
                  <ul className="detail-list">
                    {role.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="page-width">
            <div className="section-heading">
              <SectionLabel number="03">SELECTED PROJECTS</SectionLabel>
              <p className="section-note">
                A mix of production work and hands-on experiments.
              </p>
            </div>
            <div className="projects-grid">
              {portfolio.projects.map((project, index) => (
                <article
                  className={`project-card project-card-${index + 1}`}
                  key={project.name}
                >
                  <div className="project-card-top">
                    <span className="project-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="project-type">{project.type}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul className="technology-list" aria-label="Technologies">
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills-section page-width" id="skills">
          <div className="skills-intro">
            <SectionLabel number="04">TOOLBOX</SectionLabel>
            <h2>
              The tools behind
              <br />
              <span>the work.</span>
            </h2>
            <p>
              A practical toolkit spanning cloud infrastructure, automation,
              delivery pipelines, and observability.
            </p>
          </div>
          <div className="skill-groups">
            {portfolio.skillGroups.map((group) => (
              <div className="skill-group" key={group.name}>
                <h3>{group.name}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="education-section" id="education">
          <div className="page-width education-inner">
            <SectionLabel number="05">EDUCATION</SectionLabel>
            <div className="education-list">
              {portfolio.education.map((qualification) => (
                <article className="education-item" key={qualification.degree}>
                  <span className="education-mark" aria-hidden="true">
                    ✳
                  </span>
                  <div>
                    <h3>{qualification.degree}</h3>
                    <p>{qualification.institution}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-width contact-inner">
            <SectionLabel number="06">SAY HELLO</SectionLabel>
            <div className="contact-content">
              <p className="contact-kicker">Have a good one in mind?</p>
              <h2>Let&apos;s build something dependable.</h2>
              <p>
                I&apos;m always glad to connect about cloud infrastructure,
                DevOps, and ideas worth making real.
              </p>
              <a className="button button-dark" href={`mailto:${portfolio.email}`}>
                {portfolio.email} <ArrowIcon />
              </a>
              <div className="social-links" aria-label="Other ways to connect">
                {portfolio.socialLinks.map((link) => (
                  <SocialLink key={link.label} {...link} />
                ))}
              </div>
            </div>
            <div className="contact-decoration" aria-hidden="true">
              RD<span>✳</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-mark">R</span>
          <span>Ranul Deepanayake</span>
        </a>
        <p>Thoughtfully made in Sri Lanka.</p>
        <a href={portfolio.cvPath} download>
          Download CV <span aria-hidden="true">↓</span>
        </a>
      </footer>
    </>
  );
}

export default App;
