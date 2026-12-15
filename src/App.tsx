import { useEffect, useRef, useState } from 'react';
import { engineeringCaseStudies, experience, profile, projects, resumeUrl, skillGroups } from './content';
import { projectHref, useProjectNavigation } from './projectNavigation';
import { Icon, type IconName } from './Icons';
import { ProjectArt } from './ProjectArt';
import { ProjectDialog } from './ProjectDialog';
import { QuickAnswers } from './QuickAnswers';
import portrait from './assets/clement-portrait.webp';

const navigation = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
const highlightIcons: IconName[] = ['code', 'layers', 'workflow', 'terminal'];
const freelanceProjects = projects.filter((project) => project.featured);
const collegeProjects = projects.filter((project) => !project.featured);

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#192e26' : '#f4f1e9');
  }, [theme]);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = (event: MediaQueryListEvent) => {
      try { if (localStorage.getItem('clement-theme')) return; } catch { /* Storage can be unavailable. */ }
      const next = event.matches ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    preference.addEventListener('change', followSystem);
    return () => preference.removeEventListener('change', followSystem);
  }, []);
  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('clement-theme', next); } catch { /* The toggle still works without persistence. */ }
  }
  return <button className="icon-button theme-toggle" onClick={toggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}><Icon name={theme === 'light' ? 'moon' : 'sun'} size={19} /></button>;
}

export function App() {
  const [activeSection, setActiveSection] = useState<string>();
  const [scrolled, setScrolled] = useState(false);
  const { project: selectedProject, openProject, closeProject } = useProjectNavigation();
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActiveSection(visible.target.id === 'top' ? undefined : visible.target.id);
    }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    ['top', ...navigation.map(({ id }) => id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
      clearTimeout(copyTimer.current);
    };
  }, []);

  async function copyEmail() {
    clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch { setCopyState('error'); }
    copyTimer.current = setTimeout(() => setCopyState('idle'), 3500);
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner container">
          <a className="brand" href="#top" aria-label="Clement Rubiato, back to top">
            <span className="brand-mark">c<span>.</span></span>
            <span className="brand-name">clement<span>.</span></span>
          </a>
          <nav className="navigation" aria-label="Main navigation">
            {navigation.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'is-active' : undefined}
                aria-current={activeSection === id ? 'location' : undefined} onClick={() => setActiveSection(id)}>
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero container" id="top" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />
          <span className="hero-orbit" aria-hidden="true" />
          <Icon name="spark" size={45} className="hero-spark" />
          <p className="eyebrow hero-eyebrow"><span className="status-dot" />{profile.availability}</p>
          <h1 id="hero-title">Hi, I’m Clement.<br /><span>Software <em>Engineer.</em></span></h1>
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <Icon name="down" size={17} /></a>
            <a className="button button-secondary" href={resumeUrl} target="_blank" rel="noopener noreferrer" aria-describedby="resume-note">
              View résumé <Icon name="arrow" size={17} />
            </a>
          </div>
          <div className="hero-bottom">
            <span><Icon name="pin" size={15} /> Based in the Philippines</span>
            <div className="profile-links">
              <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="arrow" size={14} /></a>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="arrow" size={14} /></a>
            </div>
          </div>
        </section>

        <section className="work section container" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Selected <em>work.</em></h2>
            <p>Client projects in lending operations, road monitoring, and event coordination.</p>
          </div>
          <div className="project-grid">
            {freelanceProjects.map((project) => (
              <article key={project.id} className={`project project-${project.id}`}>
                <ProjectArt project={project} />
                <div className="project-info">
                  <p className="project-category">{project.context} · {project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  {project.contribution && <p className="project-credit">{project.contribution.summary}</p>}
                  {project.status && <span className="project-status"><span className="status-dot" />{project.status}</span>}
                  <p className="project-technologies">{project.stack.slice(0, 4).join(' / ')}</p>
                  <div className="card-links">
                    <a className="text-link" id={`open-${project.id}`} href={projectHref(project.id)}
                      onClick={openProject} aria-label={`Read case study for ${project.title}`} aria-haspopup="dialog">
                      Case study <Icon name="arrow" size={16} />
                    </a>
                    {project.website && (
                      <a className="text-link" href={project.website.href} target="_blank" rel="noopener noreferrer"
                        aria-label={`${project.website.label} for ${project.title}`}>
                        {project.website.label} <Icon name="arrow" size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section container" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <h2 id="experience-title">Professional <em>experience.</em></h2>
            <p>{experience.summary}</p>
          </div>
          <div className="experience-layout">
            <div className="experience-company">
              <span className="company-monogram" aria-hidden="true">s<span>↗</span></span>
              <p className="previous-role eyebrow">Previous role</p>
              <h3>{experience.role}</h3>
              <p className="company-name">{experience.company}</p>
              <p className="experience-meta">{experience.dates}<br />{experience.location}</p>
            </div>
            <div className="experience-highlights">
              {experience.highlights.map((item, index) => (
                <div className="experience-item" key={item.title}>
                  <span className="experience-icon"><Icon name={highlightIcons[index]} size={21} /></span>
                  <div><h3>{item.title}</h3><p>{item.description}</p></div>
                </div>
              ))}
            </div>
          </div>
          <section className="engineering-notes" id="engineering" aria-labelledby="engineering-title">
            <h3 id="engineering-title">Engineering <em>case studies.</em></h3>
            {engineeringCaseStudies.map((study) => (
              <article className="engineering-study" key={study.id} id={study.id}>
                <div>
                  <h4>{study.title}</h4>
                  <p className="project-technologies">{study.stack.join(' / ')}</p>
                </div>
                <div className="study-details">
                  <p>{study.context}</p>
                  <p>{study.approach}</p>
                  <p><strong>Result.</strong> {study.result}</p>
                </div>
              </article>
            ))}
          </section>
        </section>

        <section className="about section container" id="about" aria-labelledby="about-title">
          <div className="toolbox" id="skills">
            <div className="toolbox-heading">
              <h2>Technical <em>toolbox.</em></h2>
              <p>Tools used across professional, freelance, and academic projects.</p>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3><ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          <section className="academic-work" id="academic" aria-labelledby="academic-title">
            <div className="academic-heading">
              <h2 id="academic-title">Academic <em>projects.</em></h2>
              <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">More on GitHub <Icon name="arrow" size={16} /></a>
            </div>
            <div className="academic-grid">
              {collegeProjects.map((project) => (
                <a key={project.id} className="academic-project" id={`open-${project.id}`} href={projectHref(project.id)}
                  aria-label={`Explore ${project.title}`} aria-haspopup="dialog" onClick={openProject}>
                  <span className="academic-copy">
                    <span className="project-category">{project.context}</span>
                    <strong>{project.title}</strong>
                    <span className="academic-summary">{project.summary}</span>
                    <span className="project-technologies">{project.stack.slice(0, 4).join(' / ')}</span>
                  </span>
                  <Icon name="arrow" size={19} />
                </a>
              ))}
            </div>
          </section>
          <div className="about-layout about-profile">
            <figure className="portrait-card">
              <div className="portrait-photo">
                <img src={portrait} width="900" height="900" loading="lazy" decoding="async" alt="Clement Rubiato seated at a café" />
              </div>
              <figcaption className="portrait-details">
                <span className="portrait-note">Hello from the Philippines <Icon name="spark" size={18} /></span>
              </figcaption>
            </figure>
            <div className="about-copy">
              <h2 id="about-title">About <em>Clement.</em></h2>
              <p>I’m John Clement Rubiato, a Software Engineer based in the Philippines. I like working through how people use a process, then building the interfaces and integrations that help them get it done.</p>
              <p>{profile.learning}</p>
              <div className="education-note">
                <span className="eyebrow">Education</span>
                <strong>BS in Information Technology</strong>
                <span>Bukidnon State University · 2025</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact container" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <h2 id="contact-title">Let’s <em>talk.</em></h2>
            <p>I’m open to software engineering work in full-stack and backend development, API integrations, and business process automation.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>Email me <Icon name="arrow" size={18} /></a>
              <button className="button button-secondary copy-button" type="button" onClick={copyEmail}>
                <Icon name={copyState === 'copied' ? 'check' : 'copy'} size={17} />
                {copyState === 'copied' ? 'Email copied' : 'Copy email'}
              </button>
            </div>
            <a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            <span className="copy-status" role="status">{copyState === 'error' ? 'Copy unavailable. You can use the email link above.' : copyState === 'copied' ? 'Email address copied to your clipboard.' : ''}</span>
            <div className="contact-links profile-links">
              <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="arrow" size={14} /></a>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="arrow" size={14} /></a>
              <a className="text-link" href={resumeUrl} target="_blank" rel="noopener noreferrer">Résumé (PDF) <Icon name="arrow" size={14} /></a>
            </div>
            <p className="resume-note" id="resume-note">{profile.resumeNote}</p>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <div className="footer-top">
          <a className="brand footer-brand" href="#top">clement<span>.</span></a>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a className="back-to-top text-link" href="#top">Back to top <Icon name="arrow" size={15} /></a>
        </div>
      </footer>
      <QuickAnswers onProjectLink={openProject} />
      {selectedProject && <ProjectDialog key={selectedProject.id} project={selectedProject} onClose={closeProject} />}
    </>
  );
}
