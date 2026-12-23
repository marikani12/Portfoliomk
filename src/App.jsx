import { useState } from 'react';
import { motion } from 'framer-motion';
import { ComputersCanvas } from './components/canvas';

const EMAIL = '953625148029@ritrjpm.ac.in';
const GITHUB = 'https://github.com/marikani12';

const nav = ['About', 'Skills', 'Projects', 'Education', 'Contact'];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${EMAIL}`; }
  };
  return (
    <main className="site-shell">
      <nav className="nav-wrap">
        <a className="brand" href="#home"><span className="brand-mark">M</span><span>MARIKANI<span className="accent">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <a className="nav-github" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot"/> CSE (AI &amp; ML) · SECOND YEAR</div>
          <h1>Curious mind.<br/><span className="gradient-text">Creative builder.</span></h1>
          <p className="hero-description">Hi, I'm <strong>Marikani P</strong> — an engineering student exploring programming, artificial intelligence and the craft of building useful digital experiences.</p>
          <div className="hero-actions"><a className="primary-btn" href="#projects">Explore my work <span>↗</span></a><a className="text-link" href={`mailto:${EMAIL}`}>Let's connect <span>↗</span></a></div>
          <div className="hero-meta"><span>BASED IN</span><strong>Amathur, Tamil Nadu, India</strong></div>
        </div>
        <div className="hero-visual"><div className="visual-glow"/><div className="model-frame"><ComputersCanvas /></div><div className="floating-note note-top">&lt; building ideas /&gt;</div><div className="floating-note note-bottom"><span className="status-dot"/> Open to learning &amp; opportunities</div><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section id="about" className="content-section">
        <div className="section-kicker">01 / ABOUT</div><div className="section-heading-row"><h2>A little about <span className="gradient-text">me.</span></h2><p className="section-intro">Learning by building, growing through curiosity.</p></div>
        <div className="about-grid"><div className="about-lead"><div className="quote-mark">“</div><p>I'm a motivated second-year B.E. student in Computer Science and Engineering (AI &amp; ML) at Ramco Institute of Technology. I enjoy learning how technology works and turning classroom concepts into practical projects.</p></div><div className="about-facts"><div><span>01</span><strong>Problem solving</strong><small>Breaking challenges into manageable steps.</small></div><div><span>02</span><strong>Teamwork</strong><small>Collaborating, communicating and learning together.</small></div><div><span>03</span><strong>Always learning</strong><small>Exploring programming and emerging technologies.</small></div></div></div>
      </section>

      <section id="skills" className="content-section section-alt"><div className="section-kicker">02 / TOOLKIT</div><div className="section-heading-row"><h2>Skills in <span className="gradient-text">progress.</span></h2><p className="section-intro">The foundations I'm developing right now.</p></div><div className="skills-grid"><div className="skill-card"><span className="skill-number">01</span><div className="skill-symbol">C</div><h3>C Programming</h3><p>Programming fundamentals</p></div><div className="skill-card"><span className="skill-number">02</span><div className="skill-symbol">C<span>++</span></div><h3>C++</h3><p>Object-oriented programming</p></div><div className="skill-card"><span className="skill-number">03</span><div className="skill-symbol java">J</div><h3>Java</h3><p>Programming language</p></div><div className="skill-card interest-card"><span className="skill-number">04</span><div className="interest-label">AREAS OF INTEREST</div><h3>AI &amp; ML · Data Structures</h3><p>Exploring concepts and practical applications.</p></div></div><p className="skills-note">Skills and interests are based on my current student profile and learning journey.</p></section>

      <section id="projects" className="content-section"><div className="section-kicker">03 / SELECTED WORK</div><div className="section-heading-row"><h2>Learning through <span className="gradient-text">projects.</span></h2><p className="section-intro">A practical application of a core computer science concept.</p></div><article className="project-feature"><div className="project-art"><div className="stack-visual"><div className="stack-label">STACK</div><div className="stack-block block-a">Page 03</div><div className="stack-block block-b">Page 02</div><div className="stack-block block-c">Page 01</div><div className="stack-arrow">↕</div></div><span className="art-caption">DATA STRUCTURES / 001</span></div><div className="project-info"><div className="project-type">ACADEMIC PROJECT · DATA STRUCTURES</div><h3>Browser History<br/><span className="gradient-text">Management Using Stack</span></h3><p>A project that demonstrates how the Stack data structure can represent browser navigation history. It explores stack operations to manage visited pages and understand a real-world use of data structures.</p><div className="tag-row"><span>Stack</span><span>Data Structures</span><span>Academic Project</span></div><a className="project-link" href={GITHUB} target="_blank" rel="noreferrer">Visit my GitHub <span>↗</span></a></div></article><p className="project-disclaimer">Project description is based on the academic project listed in my resume. A direct repository link can be added when the project is published.</p></section>

      <section id="education" className="content-section section-alt"><div className="section-kicker">04 / EDUCATION</div><div className="section-heading-row"><h2>The learning <span className="gradient-text">path.</span></h2><p className="section-intro">Academic background and milestones.</p></div><div className="education-list"><div className="education-item current"><div className="edu-year">CURRENT</div><div><h3>B.E. — Computer Science &amp; Engineering (AI &amp; ML)</h3><p>Ramco Institute of Technology</p></div><span className="edu-score">2nd Year</span></div><div className="education-item"><div className="edu-year">HSC · 12TH</div><div><h3>Government Higher Secondary School</h3><p>Amathur, Tamil Nadu</p></div><span className="edu-score">455 / 600 <small>75.83%</small></span></div><div className="education-item"><div className="edu-year">SSLC · 10TH</div><div><h3>Secondary School Leaving Certificate</h3><p>Government Higher Secondary School, Amathur</p></div><span className="edu-score">362 / 500 <small>72.4%</small></span></div></div></section>

      <section id="contact" className="contact-section"><div className="section-kicker">05 / CONTACT</div><div className="contact-content"><div><div className="contact-overline">HAVE AN IDEA OR AN OPPORTUNITY?</div><h2>Let's make<br/><span className="gradient-text">something meaningful.</span></h2><p>I'm always interested in learning, collaborating and connecting with people who enjoy building things.</p></div><div className="contact-card"><span className="contact-label">EMAIL ME</span><a href={`mailto:${EMAIL}`} className="email-address">{EMAIL}</a><button className="copy-btn" onClick={copyEmail}>{copied ? 'Copied ✓' : 'Copy email ↗'}</button><div className="contact-divider"/><span className="contact-label">FIND ME ONLINE</span><a className="social-link" href={GITHUB} target="_blank" rel="noreferrer">GitHub <span>↗</span></a></div></div><footer><a className="brand" href="#home"><span className="brand-mark">M</span><span>MARIKANI<span className="accent">.</span></span></a><span>Designed as a snapshot of my learning journey.</span><span>© {new Date().getFullYear()} MARIKANI P</span></footer></section>
    </main>
  );
}
export default App;
