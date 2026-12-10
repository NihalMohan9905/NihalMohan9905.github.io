import { PROFILE, ABOUT, HIGHLIGHTS, SKILLS, EXPERIENCE, PROJECTS } from "./data.js";

const { useState, useEffect, useRef } = React;
const html = htm.bind(React.createElement);

/* ---------- small helpers ---------- */

function readStore(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch {
    return fallback;
  }
}
function writeStore(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage not available – ignore */
  }
}

/* Fades elements in as they scroll into view (also works for elements added later) */
function useReveal() {
  useEffect(() => {
    const pending = () => document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      const showAll = () => pending().forEach((el) => el.classList.add("visible"));
      showAll();
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    const watch = () => pending().forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

/* Types and deletes the rotating words in the hero */
function useTyping(words, speed = 70, pause = 1600) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? speed / 2 : speed;
    if (!deleting && text === word) delay = pause;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

/* ---------- icons (inline SVG) ---------- */

const Icon = {
  github: html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>`,
  linkedin: html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>`,
  instagram: html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2ZM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0Zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z"/></svg>`,
  sun: html`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  moon: html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  arrow: html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  lock: html`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  menu: html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
};

/* ---------- sections ---------- */

const NAV = [
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

function Header({ theme, onToggle }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return html`
    <header class=${"header" + (scrolled ? " scrolled" : "")}>
      <div class="container header-inner">
        <a href="#top" class="logo" aria-label="Home">
          <span class="logo-mark">${"</>"}</span>
          <span>Nihal<span class="accent">.</span></span>
        </a>
        <nav class=${"nav" + (open ? " open" : "")} aria-label="Main">
          ${NAV.map(
            ([id, label]) => html`<a key=${id} href=${"#" + id} onClick=${() => setOpen(false)}>${label}</a>`
          )}
        </nav>
        <div class="header-actions">
          <button class="icon-btn" onClick=${onToggle} aria-label="Switch colour theme" title="Switch theme">
            ${theme === "dark" ? Icon.sun : Icon.moon}
          </button>
          <button class="icon-btn menu-btn" onClick=${() => setOpen(!open)} aria-label="Open menu" aria-expanded=${open}>
            ${Icon.menu}
          </button>
        </div>
      </div>
    </header>
  `;
}

function Hero() {
  const typed = useTyping(PROFILE.rotating);
  return html`
    <section class="hero" id="top">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container hero-inner">
        <p class="eyebrow reveal">${PROFILE.role} · ${PROFILE.company}</p>
        <h1 class="reveal">Hi, I'm <span class="gradient-text">${PROFILE.name}</span></h1>
        <p class="hero-typed reveal" aria-live="polite">
          I build <span class="typed">${typed}</span><span class="caret" aria-hidden="true"></span>
        </p>
        <p class="hero-intro reveal">${PROFILE.intro}</p>
        <div class="hero-cta reveal">
          <a class="btn primary" href="#projects">View projects</a>
          <a class="btn ghost" href=${PROFILE.links.linkedin} target="_blank" rel="noopener">${Icon.linkedin} LinkedIn</a>
          <a class="btn ghost" href=${PROFILE.links.github} target="_blank" rel="noopener">${Icon.github} GitHub</a>
        </div>
        <div class="hero-meta reveal">
          <span class="dot"></span> Based in ${PROFILE.location}
        </div>
      </div>
      <a href="#about" class="scroll-hint" aria-label="Scroll to About"><span></span></a>
    </section>
  `;
}

function SectionTitle({ kicker, title }) {
  return html`
    <div class="section-title reveal">
      <span class="kicker">${kicker}</span>
      <h2>${title}</h2>
    </div>
  `;
}

function About() {
  return html`
    <section id="about" class="section">
      <div class="container">
        <${SectionTitle} kicker="01" title="About me" />
        <div class="about-grid">
          <div class="about-text reveal">
            ${ABOUT.map((p, i) => html`<p key=${i}>${p}</p>`)}
          </div>
          <div class="about-cards">
            ${HIGHLIGHTS.map(
              (h, i) => html`
                <div key=${h.label} class="stat-card reveal" style=${{ transitionDelay: i * 90 + "ms" }}>
                  <strong>${h.value}</strong>
                  <span>${h.label}</span>
                </div>
              `
            )}
          </div>
        </div>
      </div>
    </section>
  `;
}

function Skills() {
  return html`
    <section id="skills" class="section">
      <div class="container">
        <${SectionTitle} kicker="02" title="Skills" />
        <div class="skills-grid">
          ${SKILLS.map(
            (s, i) => html`
              <div key=${s.group} class="card skill-card reveal" style=${{ transitionDelay: i * 80 + "ms" }}>
                <h3>${s.group}</h3>
                <div class="chips">
                  ${s.items.map((it) => html`<span key=${it} class="chip">${it}</span>`)}
                </div>
              </div>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

function Experience() {
  return html`
    <section id="experience" class="section">
      <div class="container">
        <${SectionTitle} kicker="03" title="Experience" />
        <div class="timeline">
          ${EXPERIENCE.map(
            (e) => html`
              <div key=${e.company} class="timeline-item reveal">
                <div class="timeline-dot" aria-hidden="true"></div>
                <div class="card">
                  <div class="exp-head">
                    <h3>${e.role}</h3>
                    <span class="exp-company">${e.company}</span>
                  </div>
                  <p class="exp-place">${e.place}</p>
                  <ul>
                    ${e.points.map((p) => html`<li key=${p}>${p}</li>`)}
                  </ul>
                </div>
              </div>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

/* Card that tilts slightly toward the mouse */
function ProjectCard({ project, delay }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", (-y * 5).toFixed(2) + "deg");
    el.style.setProperty("--ry", (x * 7).toFixed(2) + "deg");
    el.style.setProperty("--mx", ((x + 0.5) * 100).toFixed(1) + "%");
    el.style.setProperty("--my", ((y + 0.5) * 100).toFixed(1) + "%");
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const { links } = project;
  return html`
    <article
      ref=${ref}
      class="card project-card reveal"
      style=${{ transitionDelay: delay + "ms" }}
      onMouseMove=${onMove}
      onMouseLeave=${onLeave}
    >
      <div class="project-top">
        <div class="project-tags">
          ${project.tags.map((t) => html`<span key=${t} class="tag">${t}</span>`)}
        </div>
        ${project.private && html`<span class="private">${Icon.lock} Private</span>`}
      </div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tech">${project.tech.map((t) => html`<span key=${t}>${t}</span>`)}</div>
      <div class="project-links">
        ${links.demo && html`<a class="btn small primary" href=${links.demo} target="_blank" rel="noopener">Live demo ${Icon.arrow}</a>`}
        ${links.code && html`<a class="btn small ghost" href=${links.code} target="_blank" rel="noopener">${Icon.github} Code</a>`}
        ${!links.demo && !links.code && html`<span class="muted">Company project · code not public</span>`}
      </div>
    </article>
  `;
}

function Projects() {
  const filters = ["All", "Web", "AI", "Desktop"];
  const [active, setActive] = useState("All");
  const shown = PROJECTS.filter((p) => active === "All" || p.tags.includes(active));

  return html`
    <section id="projects" class="section">
      <div class="container">
        <${SectionTitle} kicker="04" title="Projects" />
        <div class="filters reveal" role="tablist" aria-label="Filter projects">
          ${filters.map(
            (f) => html`
              <button
                key=${f}
                role="tab"
                aria-selected=${active === f}
                class=${"filter" + (active === f ? " active" : "")}
                onClick=${() => setActive(f)}
              >
                ${f}
              </button>
            `
          )}
        </div>
        <div class="projects-grid" key=${active}>
          ${shown.map((p, i) => html`<${ProjectCard} key=${p.title} project=${p} delay=${i * 80} />`)}
        </div>
      </div>
    </section>
  `;
}

function Contact() {
  const { links } = PROFILE;
  return html`
    <section id="contact" class="section">
      <div class="container">
        <div class="contact-card reveal">
          <span class="kicker">05</span>
          <h2>Let's work together</h2>
          <p>I'm open to conversations about web development, React projects and AI-powered applications. The quickest way to reach me is LinkedIn.</p>
          <div class="contact-links">
            <a class="btn primary" href=${links.linkedin} target="_blank" rel="noopener">${Icon.linkedin} Message on LinkedIn</a>
            <a class="btn ghost" href=${links.github} target="_blank" rel="noopener">${Icon.github} GitHub</a>
            <a class="btn ghost" href=${links.instagram} target="_blank" rel="noopener">${Icon.instagram} Instagram</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function Footer() {
  return html`
    <footer class="footer">
      <div class="container footer-inner">
        <span>© ${new Date().getFullYear()} ${PROFILE.name}</span>
        <span class="muted">Built with React and AI tools</span>
      </div>
    </footer>
  `;
}

/* ---------- app ---------- */

function App() {
  const [theme, setTheme] = useState(() => readStore("theme", "dark"));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    writeStore("theme", theme);
  }, [theme]);

  useReveal();

  return html`
    <${Header} theme=${theme} onToggle=${() => setTheme(theme === "dark" ? "light" : "dark")} />
    <main>
      <${Hero} />
      <${About} />
      <${Skills} />
      <${Experience} />
      <${Projects} />
      <${Contact} />
    </main>
    <${Footer} />
  `;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
