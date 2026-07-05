import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  achievements,
  certificates,
  faqs,
  navItems,
  profiles,
  projects,
  roles,
  skills,
  stats
} from './data/portfolio';
import './styles.css';

const profileLinks = {
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
  email: 'mailto:shrutesh@example.com'
};

function slug(value: string) {
  return value.toLowerCase().replace(/\s+/g, '-');
}

function useTyping(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const delay = deleting ? 42 : 76;
    const timeout = window.setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setCharIndex((value) => value + 1);
      } else if (!deleting) {
        window.setTimeout(() => setDeleting(true), 900);
      } else if (charIndex > 0) {
        setCharIndex((value) => value - 1);
      } else {
        setDeleting(false);
        setWordIndex((value) => (value + 1) % words.length);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words]);

  return words[wordIndex].slice(0, charIndex);
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [accent, setAccent] = useState('cyan');
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const typedRole = useTyping(roles);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter = activeFilter === 'all' || project.category === activeFilter;
      const haystack = `${project.title} ${project.description} ${project.technologies.join(' ')}`.toLowerCase();
      return matchesFilter && haystack.includes(search.toLowerCase());
    });
  }, [activeFilter, search]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 950);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.accent = accent;
  }, [theme, accent]);

  useEffect(() => {
    const progress = document.querySelector<HTMLDivElement>('.scroll-progress');
    const cursor = document.querySelector<HTMLDivElement>('.cursor-glow');
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      if (progress) progress.style.width = `${percentage}%`;
    };
    const handlePointer = (event: PointerEvent) => {
      if (cursor) {
        cursor.style.transform = `translate(${event.clientX - 140}px, ${event.clientY - 140}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointer, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointer);
    };
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
      if (event.key === 'Escape') {
        setCommandOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <>
      {!loaded && <Preloader />}
      <div className="scroll-progress" />
      <div className="cursor-glow" />
      <Aurora />

      <header className="nav-shell">
        <a className="brand magnetic" href="#home">Shrutesh.dev</a>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          {navItems.map((item) => (
            <a key={item} href={`#${slug(item)}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" type="button" onClick={() => setCommandOpen(true)} aria-label="Open command palette">Ctrl K</button>
          <button className="icon-btn" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button className="menu-btn" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </header>

      {commandOpen && <CommandPalette onClose={() => setCommandOpen(false)} />}

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">Portfolio 2026</p>
            <h1>
              Hi, I'm <span className="gradient-text">Shrutesh Nikam</span>.
              <br />
              I build future-ready software.
            </h1>
            <p className="hero-subtitle">
              {typedRole}<span className="caret">|</span>
            </p>
            <p className="hero-intro">
              I am currently pursuing MCA and passionate about Java, DSA, Web Development, AI, Cloud Computing, and building scalable applications. My goal is to become a Software Engineer at Google or another top product-based company.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary magnetic" href="/resume.pdf">Download Resume</a>
              <a className="btn btn-secondary magnetic" href="#contact">Contact Me</a>
            </div>
            <div className="socials">
              <a href={profileLinks.github}>GitHub</a>
              <a href={profileLinks.linkedin}>LinkedIn</a>
              <a href={profileLinks.email}>Email</a>
            </div>
          </div>

          <div className="hero-visual" data-reveal>
            <div className="orbital-card">
              <img src="/profile.jpg" alt="Shrutesh Nikam professional profile" loading="eager" />
              <div className="status-pill">Open to top-tier opportunities</div>
              <div className="floating-chip chip-one">Java + DSA</div>
              <div className="floating-chip chip-two">AI + Cloud</div>
              <div className="floating-chip chip-three">Full Stack</div>
            </div>
          </div>
        </section>

        <section className="stats-strip" aria-label="Animated statistics">
          {stats.map((item) => <Counter key={item.label} value={item.value} label={item.label} />)}
        </section>

        <Section id="about" eyebrow="About Me" title="A builder with product-company ambition.">
          <div className="about-grid">
            <GlassCard title="Who I Am" text="An MCA candidate focused on Java, DSA, full stack engineering, AI tools, and cloud fundamentals." />
            <GlassCard title="Career Goal" text="To become a Software Engineer at Google or another top product-based company by building strong fundamentals and real projects." />
            <GlassCard title="Strengths" text="Consistency, problem solving, clean presentation, curiosity, teamwork, and fast practical learning." />
            <GlassCard title="Interests" text="Scalable systems, elegant UI, developer tooling, AI products, cloud platforms, and interview-level DSA." />
          </div>
        </Section>

        <Section id="skills" eyebrow="Skills" title="Animated skill system with engineering depth.">
          <div className="skill-grid">
            {skills.map((skill) => (
              <article className="skill-card tilt-card" key={skill.name} data-reveal>
                <div>
                  <span>{skill.group}</span>
                  <h3>{skill.name}</h3>
                </div>
                <div className="skill-meter"><i style={{ width: `${skill.level}%` }} /></div>
                <strong>{skill.level}%</strong>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Education Timeline" title="Academic foundation and growth path.">
          <div className="timeline">
            <TimelineItem year="2026" title="Master of Computer Applications" text="MCA with focus on software development, Java, web technologies, DSA, databases, AI, and cloud computing." />
            <TimelineItem year="2024" title="Bachelor of Science" text="Built analytical thinking, technical discipline, and the foundation for advanced software engineering." />
          </div>
        </Section>

        <Section id="experience" eyebrow="Experience" title="Project-first experience designed for recruiters.">
          <div className="three-grid">
            <GlassCard title="Personal Projects" text="Built portfolio, Java systems, API apps, dashboards, and AI chatbot concepts with production-style presentation." />
            <GlassCard title="Virtual Internship Ready" text="Prepared for software development workflows, GitHub collaboration, documentation, and clean project delivery." />
            <GlassCard title="Freelance Ready" text="Can deliver responsive portfolios, business websites, Java modules, dashboards, and frontend experiences." />
          </div>
        </Section>

        <Section id="projects" eyebrow="Featured Projects" title="Premium project cards with dynamic filtering.">
          <div className="project-controls">
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects, tech, features..." />
            <div>
              {['all', 'web', 'java', 'ai', 'fullstack'].map((filter) => (
                <button key={filter} className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article className="project-card tilt-card" key={project.title} data-reveal>
                <div className="project-image">{project.imageLabel}</div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <div className="project-actions">
                    <a className="btn-mini" href="#">GitHub</a>
                    <a className="btn-mini primary" href="#">Live Demo</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="achievements" eyebrow="Achievements" title="Signals of consistency and ambition.">
          <div className="achievement-grid">
            {achievements.map((item) => <div className="achievement" key={item}>{item}</div>)}
          </div>
        </Section>

        <Section id="certificates" eyebrow="Certificates" title="Credentials that support the stack.">
          <div className="badge-grid">
            {certificates.map((item) => <div className="badge" key={item}>{item}</div>)}
          </div>
        </Section>

        <Section id="profiles" eyebrow="Coding Profiles" title="Practice, proof, and public activity.">
          <div className="profile-grid">
            {profiles.map((item) => <a className="profile-link" href="#" key={item}>{item}</a>)}
          </div>
        </Section>

        <section id="resume" className="resume-band section-pad">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Resume</p>
            <h2>One click for the complete professional snapshot.</h2>
            <p>Download a focused PDF resume covering education, skills, projects, certificates, coding profiles, and contact information.</p>
          </div>
          <a className="btn btn-primary magnetic" href="/resume.pdf">Download Resume PDF</a>
        </section>

        <Section id="services" eyebrow="Services" title="What I can build with polish.">
          <div className="four-grid">
            <GlassCard title="Web Development" text="High-quality responsive websites, portfolios, and landing pages." />
            <GlassCard title="Java Development" text="Java applications, OOP modules, CRUD systems, and database workflows." />
            <GlassCard title="Frontend Development" text="React interfaces with premium layout, animation, and accessibility." />
            <GlassCard title="Backend Development" text="APIs, authentication-ready flows, databases, and server-side logic." />
          </div>
        </Section>

        <Section id="testimonials" eyebrow="Testimonials" title="Feedback-ready section for credibility.">
          <div className="two-grid">
            <blockquote>"Shrutesh shows strong dedication, clean project presentation, and the mindset needed for product engineering."<span>Teacher Review</span></blockquote>
            <blockquote>"Reliable, thoughtful, and focused on building interfaces that feel polished and easy to use."<span>Client Review</span></blockquote>
          </div>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Quick answers for recruiters.">
          <div className="faq-list">
            {faqs.map((faq) => <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />)}
          </div>
        </Section>

        <Section id="blog" eyebrow="Blog" title="Writing and learning notes.">
          <div className="three-grid">
            <GlassCard title="How I practice DSA" text="A structured approach to patterns, revision, and interview preparation." />
            <GlassCard title="Building better portfolios" text="How strong projects, clear writing, and GitHub proof improve recruiter trust." />
            <GlassCard title="AI and cloud roadmap" text="My learning direction for AI tools, AWS fundamentals, and scalable applications." />
          </div>
        </Section>

        <section id="contact" className="contact section-pad">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Contact</p>
            <h2>Let's build something worthy of a top-tier interview.</h2>
            <p>Reach out for internships, collaborations, freelance projects, or software engineering opportunities.</p>
          </div>
          <form className="contact-form" data-reveal onSubmit={(event) => {
            event.preventDefault();
            alert('Thank you! Your message has been submitted.');
          }}>
            <input required placeholder="Name" />
            <input required type="email" placeholder="Email" />
            <input required placeholder="Subject" />
            <textarea required rows={6} placeholder="Message" />
            <button className="btn btn-primary magnetic" type="submit">Send Message</button>
          </form>
        </section>
      </main>

      <aside className={chatOpen ? 'ai-chat is-open' : 'ai-chat'}>
        <button onClick={() => setChatOpen(!chatOpen)}>{chatOpen ? 'Close' : 'AI Assistant'}</button>
        {chatOpen && (
          <div>
            <p className="eyebrow">Portfolio Assistant</p>
            <p>Ask me about Shrutesh's projects, Java skills, DSA focus, or career goals.</p>
            <div className="chat-bubble">Try: "Show best projects for recruiters"</div>
          </div>
        )}
      </aside>

      <div className="theme-customizer" aria-label="Theme customizer">
        {['cyan', 'violet', 'emerald', 'rose'].map((color) => (
          <button key={color} className={accent === color ? 'active' : ''} onClick={() => setAccent(color)} aria-label={`Use ${color} accent`} />
        ))}
      </div>

      <a className="back-top" href="#home" aria-label="Back to top">Top</a>

      <footer className="footer">
        <p>Copyright 2026 Shrutesh Nikam. Made with love, discipline, and ambition.</p>
      </footer>
    </>
  );
}

function Preloader() {
  return (
    <div className="preloader">
      <div className="loader-mark">SN</div>
      <p>Preparing premium experience...</p>
      <div className="skeleton-line" />
    </div>
  );
}

function Aurora() {
  return (
    <div className="aurora" aria-hidden="true">
      <span /><span /><span /><span />
      <div className="particle-field">{Array.from({ length: 28 }).map((_, index) => <i key={index} />)}</div>
    </div>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section-pad">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function GlassCard({ title, text }: { title: string; text: string }) {
  return (
    <article className="glass-card tilt-card" data-reveal>
      <div className="card-icon">{title.slice(0, 2)}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function TimelineItem({ year, title, text }: { year: string; title: string; text: string }) {
  return (
    <article className="timeline-item" data-reveal>
      <span>{year}</span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

function Counter({ value, label }: { value: number; label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const total = 60;
    const timer = window.setInterval(() => {
      frame += 1;
      setCount(Math.round((value * frame) / total));
      if (frame >= total) window.clearInterval(timer);
    }, 24);

    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <div className="stat-card" data-reveal>
      <strong>{count}{value === 95 ? '+' : '+'}</strong>
      <span>{label}</span>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <article className={open ? 'faq-item is-open' : 'faq-item'}>
      <button onClick={() => setOpen(!open)}>{question}<span>{open ? '-' : '+'}</span></button>
      {open && <p>{answer}</p>}
    </article>
  );
}

function CommandPalette({ onClose }: { onClose: () => void }) {
  return (
    <div className="command-overlay" onClick={onClose}>
      <div className="command-box" onClick={(event) => event.stopPropagation()}>
        <input autoFocus placeholder="Jump to a section..." />
        {navItems.map((item) => (
          <a key={item} href={`#${slug(item)}`} onClick={onClose}>{item}</a>
        ))}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
