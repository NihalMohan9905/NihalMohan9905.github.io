// All content for the portfolio lives here, so it is easy to update.

export const PROFILE = {
  name: "Nihal Mohan Kasturi",
  role: "Web Developer",
  company: "Analogics Tech Pvt Ltd",
  location: "Hyderabad, India",
  rotating: ["interactive websites", "React interfaces", "AI-assisted web apps", "responsive UIs"],
  intro:
    "I build responsive, interactive websites with React and JavaScript, and I use AI tools to design and build them faster.",
  links: {
    github: "https://github.com/NihalMohan9905",
    linkedin: "https://www.linkedin.com/in/nihalkasturi",
    instagram: "https://www.instagram.com/nihal_mohan_kasturi",
  },
};

export const ABOUT = [
  "I'm a Web Developer at Analogics Tech Pvt Ltd and a B.Tech graduate in Computer Science and Engineering.",
  "I enjoy turning ideas into clean, interactive interfaces. My day-to-day work is building responsive company websites and reusable UI components with React.js and JavaScript.",
  "I also work a lot with AI tools and prompt engineering, using them to plan, design and build web projects faster without losing quality.",
];

export const HIGHLIGHTS = [
  { value: "React", label: "Main UI library" },
  { value: "AI", label: "Tools in my workflow" },
  { value: "B.Tech", label: "Computer Science" },
];

export const SKILLS = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive design"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL"] },
  { group: "Also used", items: ["Java", "JSP", "JavaFX"] },
  { group: "AI", items: ["AI-assisted development", "Prompt engineering", "LLM API integration"] },
];

export const EXPERIENCE = [
  {
    role: "Web Developer",
    company: "Analogics Tech Pvt Ltd",
    place: "Hyderabad, India",
    points: [
      "Developed responsive company websites using React.js and JavaScript",
      "Built reusable UI components to improve maintainability",
      "Improved website performance and user experience",
      "Collaborated with the development team on client projects, including the C2P company website",
    ],
  },
];

export const PROJECTS = [
  {
    title: "AI Prompt Builder",
    tags: ["AI", "Web"],
    description:
      "Interactive React app for building clear, structured prompts for AI assistants. Pick a template, fill in the fields, watch a live preview and a prompt-strength score, then copy or save it.",
    tech: ["React", "JavaScript", "CSS", "Local storage"],
    links: {
      demo: "https://nihalmohan9905.github.io/ai-prompt-builder/",
      code: "https://github.com/NihalMohan9905/ai-prompt-builder",
    },
  },
  {
    title: "LawMate – AI Legal Assistant",
    tags: ["AI", "Desktop"],
    description:
      "JavaFX desktop app that turns a case summary or uploaded PDF, DOCX or TXT files into AI-generated legal arguments and counter-arguments, with multi-language output.",
    tech: ["Java 17", "JavaFX", "LLM API", "PDFBox / POI"],
    links: { code: "https://github.com/NihalMohan9905/lawmate-ai-legal-assistant" },
  },
  {
    title: "Justice Guide",
    tags: ["Web"],
    description:
      "Web application that helps users find nearby lawyers, electricians, plumbers and drivers, with registration, login and category and location search.",
    tech: ["JSP", "MySQL", "HTML / CSS / JS", "Tomcat"],
    links: { code: "https://github.com/NihalMohan9905/legal-assistant-web-app" },
  },
  {
    title: "C2P – Company Website",
    tags: ["Web"],
    private: true,
    description:
      "Responsive company website built at Analogics Tech using React.js and JavaScript, with a modern, user-friendly interface and reusable components.",
    tech: ["React", "JavaScript", "HTML / CSS"],
    links: {},
  },
];
