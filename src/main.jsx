import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const skills = [
  ['HTML & CSS', 'FRONT END', 'Page structure, styling and responsive layouts'],
  ['JavaScript', 'FRONT END', 'Core language fundamentals'],
  ['PHP', 'BACK END', 'Server-side programming fundamentals'],
  ['SQL', 'DATABASE', 'Relational database fundamentals'],
  ['C / C++', 'PROGRAMMING', 'Programming foundations'],
  ['C#', 'PROGRAMMING', 'Language fundamentals'],
  ['Responsive Design', 'WEB', 'Layouts for desktop, tablet and mobile'],
  ['GitHub', 'TOOLS', 'Repositories and version-control workflow'],
];

const education = [
  { year: '2020', title: 'B.Sc. Information Technology', place: 'North East Frontier Technical University · India', note: 'CGPA 6.74 · Degree equivalence recognized by Tribhuvan University, Nepal' },
  { year: '2015', title: 'Intermediate (10+2), Science', place: 'Maa Bhagwati Public School · Agra, India', note: 'First Division' },
  { year: '2008', title: 'School Leaving Certificate', place: 'Shree Jan Jagriti Secondary School · Sindhuli, Nepal', note: 'Second Division' },
];

const approach = [
  ['01', 'UNDERSTAND', 'Start with the why.', 'Understand the problem before choosing the tools.'],
  ['02', 'EXPLORE', 'Learn by doing.', 'Break ideas into small steps and test them in practice.'],
  ['03', 'IMPROVE', 'Build, review, repeat.', 'Use feedback and mistakes as part of the process.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="topline" />
      <header className="nav wrap">
        <a className="brand" href="#home" aria-label="Bijay Dimdong home">BD<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'CLOSE −' : 'MENU +'}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {[['About', '#about'], ['Journey', '#journey'], ['Skills', '#skills'], ['Work', '#work'], ['Contact', '#contact']].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        </nav>
        <a className="nav-cta" href="mailto:bijaydimdong.dev@gmail.com">Let’s connect <span>↗</span></a>
      </header>

      <main id="home">
        <section className="hero wrap">
          <div className="hero-copy">
            <div className="eyebrow"><i /> IT PROFESSIONAL & DIGITAL CREATOR</div>
            <p className="hello">Hello, I’m</p>
            <h1>Bijay<br /><em>Dimdong.</em></h1>
            <p className="hero-sub">IT Professional <b>·</b> Digital Creator <b>·</b> Aspiring Full-Stack Developer</p>
            <p className="intro">I’m an IT graduate building my next chapter in technology. I enjoy learning how things work, turning ideas into digital experiences, and growing through hands-on practice.</p>
            <div className="hero-actions"><a className="btn primary" href="#work">Explore my work <span>↘</span></a><a className="text-link" href="#about">Get to know me <span>↓</span></a></div>
            <div className="hero-social"><a href="https://github.com/bijaydimdong" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/bijaydimdong" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="mailto:bijaydimdong.dev@gmail.com">EMAIL ↗</a></div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="portrait-photo"><img src="/images/bijay-mountain.jpg" alt="Bijay looking toward a snow-covered Himalayan mountain" /></div>
            <div className="float-tag tag-top">⌘ &nbsp; LEARN · BUILD · GROW</div>
            <div className="float-tag tag-bottom">ROOTED IN NEPAL <span>↗</span></div><div className="spark">✳</div>
          </div>
          <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span>IT · CREATIVITY · CURIOSITY</span></div>
        </section>

        <section className="ticker" aria-label="Personal motto"><div>CURIOUS BY NATURE <b>✳</b> BUILDING WITH PURPOSE <b>✳</b> LEARNING EVERY DAY <b>✳</b> CURIOUS BY NATURE <b>✳</b> BUILDING WITH PURPOSE <b>✳</b> LEARNING EVERY DAY <b>✳</b></div></section>

        <section className="section wrap" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="about-grid">
            <h2>Technology is a journey.<br /><span>I’m here to build mine.</span></h2>
            <div>
              <p className="large-copy">I’m Bijay, an IT graduate from Sindhuli, Nepal, with a growing interest in full-stack web development and digital creativity.</p>
              <p className="muted">My background in information technology has given me a foundation in computing and problem-solving. I’m now building on that foundation through practical coding, experimentation, and continuous learning.</p>
              <p className="muted">I also value discipline, exploration, and new experiences. For me, growth happens both in front of a screen and out in the world.</p>
              <figure className="about-photo"><img src="/images/bijay-hiking.jpg" alt="Bijay hiking with a backpack in a green mountain landscape" /><figcaption>Beyond the screen — exploring, learning, and growing.</figcaption></figure>
            </div>
          </div>
          <div className="stats"><div><strong>B.Sc. IT</strong><span>Academic foundation</span></div><div><strong>2020</strong><span>Graduation year</span></div><div><strong>Nepal</strong><span>Home country</span></div><div><strong>∞</strong><span>Curiosity to learn</span></div></div>
        </section>

        <section className="section dark" id="journey"><div className="wrap">
          <div className="section-label">02 / ACADEMIC JOURNEY</div>
          <div className="section-head"><h2>Learning shaped<br /><span>my perspective.</span></h2><p className="muted">The academic milestones that helped build my foundation.</p></div>
          <div className="timeline">{education.map(item => <article className="timeline-item" key={item.title}><div className="year">{item.year}</div><div><h3>{item.title}</h3><p>{item.place}</p><small>{item.note}</small></div><span className="arrow">↗</span></article>)}</div>
        </div></section>

        <section className="section wrap" id="skills">
          <div className="section-label">03 / SKILLS & TOOLKIT</div>
          <div className="section-head"><h2>What I’m learning<br /><span>to build with.</span></h2><p className="muted">A growing toolkit shaped by study and practice. I focus on strengthening fundamentals one step at a time.</p></div>
          <div className="skill-grid">{skills.map(([name, group, detail], index) => <article className="skill" key={name}><span>0{index + 1} / {group}</span><strong>{name}</strong><small>{detail}</small><i>↗</i></article>)}</div>
          <p className="note">This list reflects technologies and areas I have studied or practised. It does not represent formal proficiency certifications.</p>
        </section>

        <section className="section projects" id="work"><div className="wrap">
          <div className="section-label">04 / DIGITAL PRESENCE</div>
          <div className="section-head"><h2>Explore what I’m<br /><span>building next.</span></h2><p className="muted">My work is evolving. Visit my GitHub profile to follow my coding journey and explore the repositories I share.</p></div>
          <div className="feature-project">
            <div className="feature-visual"><div className="browser-bar"><i /><i /><i /><span>bijaydimdong.dev</span></div><div className="feature-mark">BD<span>.</span></div><div className="feature-caption">PERSONAL PORTFOLIO / 2026</div></div>
            <div className="feature-info"><div className="project-meta"><small>01 / PERSONAL WEBSITE</small><small>PORTFOLIO PROJECT</small></div><h3>Personal Portfolio</h3><p>A digital home for my background, learning journey, skills, and future projects — designed to grow as I do.</p><div className="tag-list"><span>React</span><span>Vite</span><span>CSS</span><span>Responsive UI</span></div><a className="inline-link" href="https://github.com/bijaydimdong" target="_blank" rel="noreferrer">Visit my GitHub profile <b>↗</b></a></div>
          </div>
          <div className="github-strip"><div><span className="github-icon">GH</span><div><strong>Follow my development journey</strong><p>See my public repositories and future updates on GitHub.</p></div></div><a className="btn dark-btn" href="https://github.com/bijaydimdong" target="_blank" rel="noreferrer">github.com/bijaydimdong ↗</a></div>
          <p className="note">More project case studies will be added as completed work and verified repository links are available.</p>
        </div></section>

        <section className="section wrap work"><div className="section-label">05 / MY APPROACH</div><h2>Stay curious.<br /><span>Keep making progress.</span></h2><div className="work-grid">{approach.map(([number, label, title, description]) => <article key={number}><b>{number} / {label}</b><h3>{title}</h3><p>{description}</p></article>)}</div></section>

        <footer className="footer" id="contact"><div className="wrap">
          <div className="section-label">06 / CONTACT</div><p className="hello">Have an idea, a question, or an opportunity?</p><h2>Let’s make<br /><em>something useful.</em></h2>
          <a className="email-cta" href="mailto:bijaydimdong.dev@gmail.com">bijaydimdong.dev@gmail.com <span>↗</span></a>
          <div className="footer-bottom"><div><strong>Bijay Dimdong<span>.</span></strong><p>IT Professional & Digital Creator</p></div><div className="contact-links"><a href="mailto:bijaydimdong.dev@gmail.com">Email ↗</a><a href="https://www.linkedin.com/in/bijaydimdong" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/bijaydimdong" target="_blank" rel="noreferrer">GitHub ↗</a></div></div>
          <div className="copyright"><span>© {new Date().getFullYear()} BIJAY DIMDONG</span><a href="#home">BACK TO TOP ↑</a><span>MADE WITH CURIOSITY & CARE</span></div>
        </div></footer>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
