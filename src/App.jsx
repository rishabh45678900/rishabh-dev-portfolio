import { useEffect, useState } from 'react';

const projects = [
  {
    number: '01',
    name: 'MergeShield',
    type: 'Developer tooling · API reliability',
    description: 'A compatibility analyzer that helps teams catch breaking OpenAPI changes before they reach production.',
    stack: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'Docker'],
    link: 'https://mergeshield-nu.vercel.app/',
    visual: 'merge',
    label: 'API CHANGE ANALYSIS'
  },
  {
    number: '02',
    name: 'AI Career OS',
    type: 'AI product · Career workflow',
    description: 'A career workspace designed to bring job-search planning and AI-assisted workflows into one focused experience.',
    stack: ['Next.js', 'Tailwind CSS', 'Clerk'],
    link: '',
    visual: 'career',
    label: 'CAREER WORKSPACE'
  },
  {
    number: '03',
    name: 'Student Task Manager',
    type: 'Full-stack application',
    description: 'A task management app built around a straightforward workflow for creating, organizing and tracking student work.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: '',
    visual: 'tasks',
    label: 'TASK OVERVIEW'
  }
];

const skills = [
  ['BACKEND', 'Java', 'Spring Boot', 'REST APIs', 'Node.js', 'Express'],
  ['FRONTEND', 'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  ['DATA & TOOLS', 'PostgreSQL', 'MongoDB', 'Git', 'Docker', 'GitHub Actions'],
  ['AI & CLOUD', 'AI integration', 'LLM workflows', 'AWS fundamentals']
];

function Arrow({ diagonal = false }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function ProjectVisual({ kind, label }) {
  return (
    <div className={`project-visual ${kind}`}>
      <div className="visual-top"><span className="visual-dot" /><span className="visual-dot" /><span className="visual-dot" /><span className="visual-label">{label}</span></div>
      {kind === 'merge' && <div className="merge-ui"><div className="merge-sidebar"><i /><i /><i /><i /></div><div className="merge-main"><div className="ui-kicker">CONTRACT DIFF</div><div className="ui-heading">API compatibility</div><div className="diff-row"><b>GET</b><span>/v1/users</span><em>UNCHANGED</em></div><div className="diff-row warn"><b>POST</b><span>/v1/orders</span><em>BREAKING</em></div><div className="diff-row"><b>PATCH</b><span>/v1/profile</span><em>SAFE</em></div><div className="diff-line" /></div></div>}
      {kind === 'career' && <div className="career-ui"><div className="career-head"><span>Good morning</span><b>Career dashboard</b></div><div className="career-cards"><div><small>APPLICATIONS</small><strong>Workspace</strong><i /></div><div><small>YOUR NEXT STEP</small><strong>Build momentum</strong><i /></div></div><div className="career-bar"><span /><span /><span /><span /><span /><span /><span /></div></div>}
      {kind === 'tasks' && <div className="tasks-ui"><div className="task-title">My tasks <span>•••</span></div><div className="task-item"><i /> Review lecture notes <small>Today</small></div><div className="task-item"><i /> Finish project brief <small>Tomorrow</small></div><div className="task-item"><i /> Prepare for assessment <small>Friday</small></div><div className="task-progress"><span /></div></div>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()));
    update(); const id = setInterval(update, 60000); return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('in-view'); }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <header className="nav">
        <a className="brand" href="#top" onClick={closeMenu}>RV<span>®</span></a>
        <div className="nav-right"><span className="availability"><i /> OPEN TO OPPORTUNITIES</span><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? 'CLOSE −' : 'MENU +'}</button></div>
      </header>
      {menuOpen && <div className="menu-overlay"><div className="menu-links"><a href="#work" onClick={closeMenu}>Selected work <Arrow diagonal /></a><a href="#about" onClick={closeMenu}>About <Arrow diagonal /></a><a href="#contact" onClick={closeMenu}>Contact <Arrow diagonal /></a></div><span className="menu-note">MUMBAI, INDIA · {time} IST</span></div>}

      <main id="top">
        <section className="hero">
          <div className="hero-meta"><span>JAVA FULL STACK DEVELOPER</span><span>BASED IN MUMBAI, INDIA</span></div>
          <h1>BUILDING<br /><span className="outline">WHAT'S</span> NEXT<span className="period">.</span></h1>
          <div className="hero-bottom"><p>I’m Rishabh — a developer focused on building dependable full-stack products and exploring meaningful AI integrations.</p><a className="circle-link" href="#work" aria-label="Scroll to selected work">↓</a></div>
          <div className="hero-index"><span>PORTFOLIO / 2026</span><span>SCROLL TO EXPLORE&nbsp; ↓</span></div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-head reveal"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Made to<br /><span className="muted">make a difference.</span></h2></div><p>A selection of projects where I turn ideas into useful, working software.</p></div>
          <div className="project-list">
            {projects.map((project) => <article className="project reveal" key={project.number}>
              <div className="project-info"><span className="project-number">{project.number} / 03</span><div><span className="eyebrow">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div><a className="project-link" href={project.link || '#contact'} target={project.link ? '_blank' : undefined} rel="noreferrer">{project.link ? 'VIEW LIVE PROJECT' : 'ASK ME ABOUT IT'} <Arrow diagonal /></a></div>
              <a className="project-art-link" href={project.link || '#contact'} target={project.link ? '_blank' : undefined} rel="noreferrer" aria-label={`View ${project.name}`}><ProjectVisual kind={project.visual} label={project.label} /></a>
            </article>)}
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-head reveal"><div><span className="eyebrow">02 / A LITTLE ABOUT ME</span><h2>Curious by<br /><span className="muted">default.</span></h2></div><p>I enjoy understanding how things work — from a clean user interface to the systems and APIs behind it.</p></div>
          <div className="about-grid reveal"><div className="about-statement">I care about <span>clarity, craft</span> and software that solves a real problem.</div><div className="about-details"><p>My current focus is Java and Spring Boot for backend engineering, paired with React on the frontend. I’m also learning how to integrate AI capabilities into practical products.</p><p>I’m pursuing a Computer Science degree at the University of Mumbai and continuously building projects to sharpen my engineering fundamentals.</p><a className="text-link" href="https://www.linkedin.com/in/rishabh-verma-3b5674397/" target="_blank" rel="noreferrer">MORE ON LINKEDIN <Arrow diagonal /></a></div></div>
        </section>

        <section className="capabilities section-pad">
          <div className="cap-title reveal"><span className="eyebrow">03 / TOOLKIT</span><h2>Things I<br /><span className="muted">work with.</span></h2></div>
          <div className="skill-grid">{skills.map(([category, ...items]) => <div className="skill-group reveal" key={category}><span className="eyebrow">{category}</span><div>{items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
        </section>

        <section className="experience section-pad">
          <div className="section-head reveal"><div><span className="eyebrow">04 / EXPERIENCE & EDUCATION</span><h2>Learning by<br /><span className="muted">doing.</span></h2></div><p>Early-career experience, ambassador roles and a steady commitment to learning.</p></div>
          <div className="timeline">
            <div className="timeline-row reveal"><span>JAN 2026</span><div><h3>Full Stack Developer Intern</h3><p>Enginow · Internship</p></div><span>01 MONTH</span></div>
            <div className="timeline-row reveal"><span>APR — SEP 2026</span><div><h3>Google Student Ambassador</h3><p>Student community & campus engagement</p></div><span>AMBASSADOR</span></div>
            <div className="timeline-row reveal"><span>JAN — JUN 2026</span><div><h3>GeeksforGeeks Student Ambassador</h3><p>Student community</p></div><span>AMBASSADOR</span></div>
            <div className="timeline-row reveal"><span>2024 — PRESENT</span><div><h3>Bachelor’s in Computer Science</h3><p>University of Mumbai · In progress</p></div><span>EDUCATION</span></div>
          </div>
          <p className="experience-note">Dates and role descriptions reflect the experience details currently available. More specific responsibilities can be added when verified.</p>
        </section>

        <section className="contact section-pad" id="contact">
          <span className="eyebrow reveal">05 / HAVE A GOOD ONE IN MIND?</span>
          <h2 className="reveal">LET’S MAKE<br /><span className="outline">IT REAL.</span></h2>
          <div className="contact-bottom reveal"><p>Interested in internships, collaborations or building something useful? I’d be glad to connect.</p><a className="contact-cta" href="mailto:hello@rishabhverma.dev">GET IN TOUCH <Arrow diagonal /></a></div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#top">RV<span>®</span></a><span>DESIGNED & BUILT BY RISHABH VERMA</span><div><a href="https://github.com/rishabh45678900" target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a><a href="https://www.linkedin.com/in/rishabh-verma-3b5674397/" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a></div><span>© 2026</span></footer>
    </>
  );
}