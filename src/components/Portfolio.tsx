import { useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import portrait from '../images/portrait.png';

type Section = 'home' | 'about' | 'projects' | 'experience' | 'contact';

const sectionOrder: Section[] = ['home', 'about', 'experience', 'projects', 'contact'];

const tabs: Array<{ id: Section; label: string; color: string }> = [
  { id: 'home', label: 'Home', color: '#E8EBED' },
  { id: 'about', label: 'About', color: '#F7E5A4' },
  { id: 'experience', label: 'Experience', color: '#B9D8C2' },
  { id: 'projects', label: 'Projects', color: '#F5C4A5' },
  { id: 'contact', label: 'Contact', color: '#B8D7EA' },
];

const skills = {
  Languages: ['JavaScript', 'Python', 'C / C++', 'SQL', 'HTML / CSS'],
  Frameworks: ['React', 'Next.js', 'Node.js', 'Express', 'REST APIs'],
  'Databases & Cloud': ['MySQL', 'MongoDB', 'Supabase', 'AWS EC2', 'AWS ECS', 'DynamoDB', 'AWS S3'],
  'DevOps & Tools': ['Git', 'Docker', 'Jest', 'Linux', 'CI/CD', 'GitHub Actions', 'QA'],
};

const projects = [
  {
    title: 'Receipt Checker - AI Receipt Reader with Rule-Based Checks',
    date: 'December 2026',
    description: "A web tool that reads receipts from pasted text or photos, extracts the vendor, date and amounts, and flags the ones that don't add up.",
    tech: ['Python', 'FastAPI', 'Claude API', 'AWS Lambda', 'GitHub Actions', 'JavaScript'],
    link: 'https://github.com/3leana/receipt-checker',
    demo: 'https://receiptchecker.dev',
    impact: [
      'Implemented a pipeline that separates LLM extraction from rule-based validation, so every flag is deterministic and repeatable, with per-run latency and token cost tracked and displayed.',
      'Measured every change against a 43-receipt answer key, reaching about 95 to 98% fully correct and cutting hidden-instruction attacks that worked from 4 of 12 to 0 of 12.',
      'Deployed on AWS Lambda with a custom domain, spending caps and a kill switch, with GitHub Actions testing and deploying on every push.',
    ],
  },
  {
    title: 'Astron - B2B Construction Project Management Platform',
    date: 'March 2024',
    description: 'A web-based platform designed to centralize planning, tracking, and collaboration for construction and renovation projects.',
    tech: ['React', 'Node.js', 'Express', 'REST API', 'Figma'],
    link: 'https://github.com/ssaha001/astron-ui',
    impact: [
      'Developed frontend features using React and connected application functionality through REST APIs.',
      'Designed project management interfaces to organize progress, materials, and workforce planning.',
      'Reached finalist status at the Housing Crisis Hackathon.',
    ],
  },
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState<Section>('home');

  const spiralLoops = Array.from({ length: 12 }, (_, index) => index);

  const renderContent = () => {
    if (activeSection === 'home') {
      return (
        <div className="home-layout">
          <div className="portrait-wrap">
            <img src={portrait} alt="Eleana Mita" className="portrait" />
          </div>

          <div className="intro">
            <button className="name-button" onClick={() => setActiveSection('home')} aria-label="Return to introduction">
              Eleana Mita
            </button>
            <p className="intro-copy">
              Hi, I'm Eleana! I'm a Software Development student who enjoys turning ideas into working software,
              solving technical problems, and exploring new technologies.
            </p>
            <p className="personal-detail">
              Usually working on another project, experimenting with code, or exploring local patisseries.
            </p>
            <div className="social-links">
              <a href="https://github.com/3leana" target="_blank" rel="noopener noreferrer">
                <Github size={17} aria-hidden="true" />
                GitHub
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a href="https://linkedin.com/in/eleana-mita" target="_blank" rel="noopener noreferrer">
                <Linkedin size={17} aria-hidden="true" />
                LinkedIn
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      );
    }

    if (activeSection === 'about') {
      return (
        <div className="section-content about-layout">
          <header className="section-heading">
            <div>
              <h1>About me</h1>
            </div>
            <span className="annotation">A little about me.</span>
          </header>

          <p className="about-intro">
            I enjoy building full-stack products, working with cloud technologies, and exploring practical ways to integrate AI into useful software.
          </p>

          <div className="education-block">
            <p className="entry-label">Education</p>
            <h2>Honours Bachelor of Technology</h2>
            <p className="education-program">Software Development</p>
            <p className="entry-title">Seneca Polytechnic</p>
            <p className="entry-meta">Expected graduation: August 2027</p>
          </div>

          <div className="interests-block">
            <p className="entry-label">Areas of interest</p>
            <div className="tag-list interest-tags">
              {['Full-Stack Development', 'Cloud & DevOps', 'AI Integration', 'Software Automation'].map((interest) => (
                <span className="interest-tag" key={interest}>{interest}</span>
              ))}
            </div>
          </div>

          <div className="skills-block">
            <p className="entry-label">Skills</p>
            <div className="skill-grid">
              {Object.entries(skills).map(([category, items]) => (
                <div className="skill-category" key={category}>
                  <h3>{category}</h3>
                  <div className="tag-list">
                    {items.map((skill) => (
                      <span className="skill-tag" key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (activeSection === 'projects') {
      return (
        <div className="section-content">
          <header className="section-heading">
            <div>
              <h1>Projects</h1>
            </div>
            <span className="annotation">Ideas become projects</span>
          </header>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-card-heading">
                  <p className="entry-meta">{project.date}</p>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} on GitHub`}>
                      <Github size={17} aria-hidden="true" />
                      <span>GitHub</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                    {'demo' in project && project.demo ? (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open the live demo of ${project.title}`}>
                        <ExternalLink size={17} aria-hidden="true" />
                        <span>Live demo</span>
                      </a>
                    ) : null}
                  </div>
                </div>
                <h2>{project.title}</h2>
                <p className="project-description">{project.description}</p>
                <ul className="achievement-list">
                  {project.impact.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="tag-list project-tags">
                  {project.tech.map((tech) => (
                    <span className="tech-tag" key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      );
    }

    if (activeSection === 'experience') {
      return (
        <div className="section-content">
          <header className="section-heading">
            <div className="work-experience">
              <h1>Work Experience</h1>
            </div>
          </header>

          <div className="experience-columns">
            <article className="timeline-entry ssp-entry">
              <div className="timeline-marker" />
              <div className="timeline-date">May 2026 - August 2026</div>
              <div>
                <p className="entry-label">SSP POS</p>
                <h2>Full-Stack Software Engineer (Co-op)</h2>
                <ul className="experience-list">
                  <li>Contributed to Next.js features and bug fixes across 5+ active web applications.</li>
                  <li>Worked on CI/CD automation and release pipelines using GitHub Actions.</li>
                  <li>Built an automated release pipeline with PyInstaller and AWS S3 to package and publish Windows application builds.</li>
                  <li>Contributed to Python tooling and Android application testing.</li>
                  <li>Worked on deployment pipeline improvements and software quality.</li>
                </ul>
              </div>
            </article>

            <section className="hackathon-entry" aria-labelledby="hackathon-heading">
              <div>
                <p className="entry-label">Volunteer experience</p>
                <h2 id="hackathon-heading">Seneca Hackathon 2026</h2>
              </div>
              <div className="role-timeline">
                <article className="role-entry">
                  <div className="role-marker" />
                  <p className="timeline-date">February 2026 - March 2026</p>
                  <h3>IT Coordinator</h3>
                  <ul className="experience-list">
                    <li>Coordinated a 7-person development team.</li>
                    <li>Worked with event leadership to translate requirements into technical tasks.</li>
                  </ul>
                </article>
                <article className="role-entry">
                  <div className="role-marker" />
                  <p className="timeline-date">March 2026 - April 2026</p>
                  <h3>IT Director & Coordinator</h3>
                  <ul className="experience-list">
                    <li>Contributed to a registration management portal supporting 300+ participants.</li>
                    <li>Helped replace manual Excel-based registration workflows.</li>
                    <li>Contributed to the registration portal and marketing website.</li>
                  </ul>
                </article>
              </div>
            </section>
          </div>
        </div>
      );
    }

    return (
      <div className="section-content contact-layout">
        <header className="section-heading">
          <div>
            <h1>Let's connect</h1>
          </div>
        </header>
        <div className="contact-copy">
          <p>
            Currently exploring Winter 2027 software development co-op opportunities.
            Feel free to reach out!
          </p>
          <div className="contact-links">
            <a href="mailto:mita.eleana@gmail.com">
              <Mail size={18} aria-hidden="true" />
              <span>
                <small>Email</small>
                mita.eleana@gmail.com
              </span>
            </a>
            <a href="https://github.com/3leana" target="_blank" rel="noopener noreferrer">
              <Github size={18} aria-hidden="true" />
              <span>
                <small>GitHub</small>
                github.com/3leana
              </span>
            </a>
            <a href="https://linkedin.com/in/eleana-mita" target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} aria-hidden="true" />
              <span>
                <small>LinkedIn</small>
                linkedin.com/in/eleana-mita
              </span>
            </a>
          </div>
          <a
            className="source-link"
            href="https://github.com/3leana/portfolio"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={16} aria-hidden="true" />
            View source code
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
        <span className="annotation contact-annotation">Hope to hear from you!</span>
      </div>
    );
  };

  return (
    <main className="portfolio-shell">
      <header className="portfolio-heading">
        <span className="portfolio-heading-name">Eleana Mita</span>
      </header>
      <div className="notebook-stage">
        <nav className="divider-tabs" aria-label="Portfolio sections">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              className={`divider-tab tab-${tab.id} ${activeSection === tab.id ? 'active' : ''}`}
              style={{
                '--tab-color': tab.color,
                '--tab-index': index,
              } as CSSProperties}
              aria-current={activeSection === tab.id ? 'page' : undefined}
              onClick={() => setActiveSection(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="spiral-binding" aria-hidden="true">
          {spiralLoops.map((loop) => (
            <span className="spiral-loop" key={loop}>
              <i />
            </span>
          ))}
        </div>

        <article className="notebook-page" key={activeSection}>
          <button className="page-brand" type="button" onClick={() => setActiveSection('home')}>
            EM
          </button>
          <div className="page-number">Page {String(sectionOrder.indexOf(activeSection) + 1).padStart(2, '0')}</div>
          <div className="page-content">
            <div className="page-body">
              {renderContent()}
            </div>
            <nav className="page-pagination" aria-label="Page navigation">
              {(() => {
                const currentIndex = sectionOrder.indexOf(activeSection);
                const previous = sectionOrder[currentIndex - 1];
                const next = sectionOrder[currentIndex + 1];
                return (
                  <>
                    {previous ? (
                      <button type="button" onClick={() => setActiveSection(previous)}>
                        <ArrowLeft size={15} aria-hidden="true" />
                        {tabs.find((tab) => tab.id === previous)?.label}
                      </button>
                    ) : <span className="pagination-edge">Start</span>}
                    {next ? (
                      <button type="button" onClick={() => setActiveSection(next)}>
                        {tabs.find((tab) => tab.id === next)?.label}
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    ) : <span className="pagination-edge">End</span>}
                  </>
                );
              })()}
            </nav>
          </div>
        </article>
      </div>
    </main>
  );
}
