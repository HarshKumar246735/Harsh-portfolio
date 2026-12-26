import { JOB, LINKS, PROJECTS } from "@/shared/data/portfolio";

/* What V2 says. The job, projects and links are the shared ones; everything
   else comes from the resume. */

/* Pictures without a background, from public/v2 (see CREDITS.md there): logos,
   3D objects, and a photo for each project. */
const logo = (name) => `/v2/tech/${name}.svg`;
const object = (name) => `/v2/art/${name}.webp`;
const photo = (id) => `/v2/projects/${id}.webp`;

export const NAME = { first: "Harsh", full: "Harsh Kumar" };
export const ROLE = ["Full-Stack Developer", "React", "Node.js"];
export const PORTRAIT = { src: "/harsh-portrait.webp", width: 1300, height: 1644 };

export const BIO =
  `MCA graduate, now a ${JOB.role} at ${JOB.company} I build full-stack web apps with React, Node.js, Express and MongoDB, from smart parking to food rescue.`;

export const HERO_FACTS = ["MCA 2026", `${PROJECTS.length} Originals`, "5 Seasons"];

export const HERO_CHIPS = [
  { title: "CGPA 7.94", text: "MCA" },
  { title: JOB.role, text: JOB.company, now: true },
  { title: `${PROJECTS.length} live apps`, text: "Try them on this page" },
];

/* The logos that circle the portrait. */
export const ORBIT = ["mongodb", "express", "react", "nodejs", "javascript", "git"].map(logo);

/* Logos for the names projects use in "tech". */
export const TECH_LOGOS = {
  "React.js": logo("react"),
  Vite: logo("vite"),
  "Node.js": logo("nodejs"),
  "Express.js": logo("express"),
  MongoDB: logo("mongodb"),
  "Socket.IO": logo("socketio"),
  JWT: logo("jwt"),
};

/* The sections a profile puts in its own order. "tone" colors the card in
   Continue Exploring, "image" is the picture on it. */
export const SECTIONS = {
  story: { nav: "Resume", title: "The Full Story", text: "The resume, on one page", tone: "purple", image: object("page-facing-up") },
  moments: { nav: "Moments", title: "Top Moments", text: "Job, degree, certificate", tone: "red", image: object("trophy") },
  skills: { nav: "Skills", title: "My Skills", text: "9 genres", tone: "blue", image: object("toolbox") },
  projects: { nav: "Originals", title: "My Projects", text: `${PROJECTS.length} live full-stack apps`, tone: "crimson", image: object("clapper-board") },
  about: { nav: "About", title: "About Me", text: "The pilot", tone: "teal", image: PORTRAIT.src },
  experience: { nav: "Journey", title: "My Journey", text: "5 seasons", tone: "amber", image: object("rocket") },
  picks: { nav: "Top Picks", title: "Top Picks", text: "Ranked", tone: "green", image: object("popcorn") },
};

/* "action" is the second button of the hero. */
export const PROFILES = [
  {
    id: "harsh",
    name: NAME.first,
    text: "The full series, in order",
    order: ["story", "moments", "skills", "projects", "about", "experience", "picks"],
    action: { label: "View Resume", href: LINKS.resume },
  },
  {
    id: "recruiter",
    name: "Recruiter",
    mark: "R",
    text: "Resume, experience and skills first",
    order: ["story", "experience", "skills", "projects", "moments", "about", "picks"],
    action: { label: "View Resume", href: LINKS.resume },
  },
  {
    id: "developer",
    name: "Developer",
    mark: "</>",
    text: "Projects, stack and GitHub first",
    order: ["projects", "skills", "picks", "experience", "story", "moments", "about"],
    action: { label: "GitHub", href: LINKS.github },
  },
  {
    id: "creative",
    name: "Creative",
    mark: "✦",
    text: "The story arc and highlights first",
    order: ["about", "experience", "picks", "projects", "moments", "skills", "story"],
    action: { label: "My Work", href: "#projects" },
  },
];

export const RESUME = {
  education: [
    {
      title: "Graphic Era Hill University, Dehradun",
      date: "2024 – 2026",
      text: "Master of Computer Applications (MCA) · CGPA 7.94 / 10",
    },
    { title: "MJPR University", date: "2023", text: "Bachelor of Science, Mathematics" },
  ],
  work: {
    title: `${JOB.role}, ${JOB.company}`,
    date: JOB.period,
    text: JOB.text,
  },
  certificate: {
    title: "Web Development, Simplilearn SkillUp",
    text: "HTML5, CSS3, JavaScript, PHP and MySQL",
  },
};

export const STATS = [
  { value: "7.94", label: "CGPA" },
  { value: String(PROJECTS.length), label: "Originals" },
  { value: "1", label: "Internship" },
];

export const MOMENTS = [
  {
    label: "Right now",
    title: JOB.role,
    place: `${JOB.company} · ${JOB.period}`,
    text: JOB.text,
    image: object("briefcase"),
  },
  {
    label: "Degree",
    title: "MCA Completed",
    place: "Graphic Era Hill University",
    text: "Master of Computer Applications, 2024 to 2026, with a CGPA of 7.94 out of 10.",
    image: object("graduation-cap"),
  },
  {
    label: "Shipped",
    title: `${PROJECTS.length} Full-Stack Apps`,
    place: PROJECTS.map(({ title }) => title).join(" · "),
    text: "Designed, built and deployed, each with its own client, API and database.",
    image: object("rocket"),
  },
  {
    label: "Certificate",
    title: "Web Development",
    place: "Simplilearn SkillUp",
    text: RESUME.certificate.text + ".",
    image: object("sports-medal"),
  },
];

/* Where a skill shows up. "tech" is the name a project lists it under. */
const everywhere = `All ${PROJECTS.length} Originals`;
const inProjects = (tech) =>
  PROJECTS.filter((project) => project.tech.includes(tech)).map(({ title }) => title);
/* "part" is the project's "demo" or "api" address. */
const hostedOn = (domain, part) => {
  const titles = PROJECTS.filter((project) => project[part]?.includes(domain)).map(({ title }) => title);
  return titles.length === PROJECTS.length ? [everywhere] : titles;
};

export const SKILLS = [
  {
    id: "languages",
    name: "Languages",
    note: "JavaScript runs in every Original",
    tone: "red",
    items: [
      { name: "JavaScript", image: logo("javascript"), used: [everywhere, JOB.short] },
      { name: "Python", image: logo("python") },
      { name: "SQL", image: object("card-file-box") },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    note: "Interfaces, state and the web platform",
    tone: "blue",
    items: [
      { name: "React.js", image: logo("react"), used: [everywhere, JOB.short] },
      { name: "Redux", image: logo("redux") },
      { name: "HTML5", image: logo("html5"), used: [everywhere] },
      { name: "CSS3", image: logo("css3"), used: [everywhere] },
      { name: "Responsive Design", image: object("mobile-phone"), used: [everywhere] },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    note: "APIs and sessions",
    tone: "green",
    items: [
      { name: "Node.js", image: logo("nodejs"), used: [everywhere, JOB.short] },
      { name: "Express.js", image: logo("express"), used: [everywhere, JOB.short] },
      { name: "REST APIs", image: object("link"), used: [everywhere] },
      { name: "JWT Authentication", image: logo("jwt"), used: [everywhere] },
    ],
  },
  {
    id: "realtime",
    name: "Real-Time & Caching",
    note: "Live updates, and fast reads",
    tone: "crimson",
    items: [
      { name: "Socket.IO", image: logo("socketio"), used: inProjects("Socket.IO") },
      // FoodRescue's BullMQ queues run on Redis.
      { name: "Redis", image: logo("redis"), used: inProjects("BullMQ") },
      { name: "Caching", image: object("high-voltage") },
    ],
  },
  {
    id: "databases",
    name: "Databases",
    note: "Documents and tables",
    tone: "purple",
    items: [
      { name: "MongoDB", image: logo("mongodb"), used: [everywhere, JOB.short] },
      { name: "MySQL", image: logo("mysql"), used: ["Simplilearn certificate"] },
      { name: "PostgreSQL", image: logo("postgresql") },
    ],
  },
  {
    id: "cloud",
    name: "Deployment & Cloud",
    note: "Where the apps run in production",
    tone: "blue",
    items: [
      { name: "AWS Amplify", image: logo("amplify") },
      { name: "Vercel", image: logo("vercel"), used: hostedOn("vercel.app", "demo") },
      { name: "Render", image: logo("render"), used: hostedOn("onrender.com", "api") },
      { name: "MongoDB Atlas", image: logo("mongodb") },
      { name: "Neon", image: logo("neon") },
      { name: "Cloudinary", image: logo("cloudinary") },
    ],
  },
  {
    id: "core",
    name: "CS Fundamentals",
    note: "The foundations",
    tone: "amber",
    items: [
      { name: "Data Structures & Algorithms", image: object("puzzle-piece") },
      { name: "OOPS", image: object("package") },
      { name: "DBMS", image: object("file-cabinet") },
      { name: "Operating Systems", image: object("desktop-computer") },
      { name: "Computer Networks", image: object("globe-with-meridians") },
    ],
  },
  {
    id: "tools",
    name: "Tools",
    note: "Behind the camera",
    tone: "teal",
    items: [
      { name: "Git", image: logo("git"), used: [everywhere] },
      { name: "GitHub", image: logo("github"), used: [everywhere] },
      { name: "VS Code", image: logo("vscode") },
      { name: "Postman", image: logo("postman") },
      { name: "Swagger UI", image: logo("swagger") },
      { name: "Android Studio", image: logo("androidstudio") },
    ],
  },
  {
    id: "ai",
    name: "AI Tools",
    note: "What each one is for",
    tone: "crimson",
    items: [
      { name: "ChatGPT", image: logo("chatgpt"), used: ["Research", "Descriptions", "Planning"] },
      { name: "Gemini", image: logo("gemini"), used: ["Design", "Images with Nano Banana"] },
      { name: "Claude Code", image: logo("claude"), used: ["Coding"] },
    ],
  },
];

/* The look of each project's poster. A new project gets the first one. */
export const POSTERS = {
  learnsphere: { tone: "purple", photo: photo("learnsphere") },
  parkease: { tone: "blue", photo: photo("parkease") },
  drivenow: { tone: "amber", photo: photo("drivenow") },
  foodrescue: { tone: "green", photo: photo("foodrescue") },
};
export const posterOf = ({ id }) => POSTERS[id] ?? POSTERS.learnsphere;

export const ABOUT = {
  quote:
    "I enjoy transforming ideas into real-world products using clean code and modern technologies.",
  facts: [
    { label: "Now", value: JOB.role, text: `${JOB.company}, since ${JOB.since}` },
    { label: "Main stack", value: "MERN", text: "MongoDB, Express, React, Node.js" },
    { label: "Degree", value: "MCA, 2026", text: "Graphic Era Hill University" },
    { label: "Before that", value: "B.Sc. Mathematics", text: "MJPR University" },
  ],
  interests: ["React", "Backend development", "Problem solving"],
};

export const SEASONS = [
  {
    name: "The Beginning",
    date: "2023",
    text: "It starts with numbers, proofs and patient problem solving.",
    episodes: [
      {
        title: "The Mathematician",
        meta: "MJPR University",
        text: "Completed a Bachelor of Science in Mathematics.",
        tags: ["Mathematics", "Problem solving"],
        tone: "purple",
        image: object("abacus"),
      },
    ],
  },
  {
    name: "Enter: Computing",
    date: "2024 – 2026",
    text: "From mathematics to software.",
    episodes: [
      {
        title: "The Postgraduate",
        meta: "Graphic Era Hill University",
        text: "Master of Computer Applications, finished with a CGPA of 7.94 out of 10.",
        tags: ["MCA", "CGPA 7.94"],
        tone: "blue",
        image: object("graduation-cap"),
      },
      {
        title: "The Fundamentals",
        meta: "Core computer science",
        text: "Data structures, algorithms, databases, operating systems and networks.",
        tags: ["DSA", "DBMS", "OS", "Networks"],
        tone: "amber",
        image: object("puzzle-piece"),
      },
    ],
  },
  {
    name: "Learning to Build",
    date: `1 certificate, ${PROJECTS.length} Originals`,
    text: "First the web itself, then four problems with four full-stack answers.",
    episodes: [
      {
        title: "The Certificate",
        meta: "Simplilearn SkillUp",
        text: "Web Development: front end, PHP back end and MySQL databases.",
        tags: ["HTML5", "CSS3", "PHP", "MySQL"],
        tone: "red",
        image: object("sports-medal"),
      },
      ...PROJECTS.map((project) => ({
        title: project.title,
        meta: project.subtitle,
        text: project.problem,
        tags: project.tech.slice(0, 1).concat(project.tech.slice(2, 5)),
        tone: posterOf(project).tone,
        image: posterOf(project).photo,
        project: project.id,
      })),
    ],
  },
  {
    name: "Now Airing",
    date: JOB.period,
    text: "The current season: building with the MERN stack, on the job.",
    episodes: [
      {
        title: JOB.role,
        meta: JOB.company,
        text: JOB.text,
        tags: JOB.tech,
        tone: "crimson",
        image: object("laptop"),
      },
    ],
  },
  {
    name: "What's Next",
    date: "Coming soon",
    text: "The next season is still being cast.",
    episodes: [
      {
        title: "Your Team?",
        meta: "Now casting",
        text: "Open to software development roles, and to projects worth building.",
        tags: ["Full stack", "React", "Node.js"],
        tone: "green",
        image: object("handshake"),
        href: "#contact",
      },
    ],
  },
];

const pick = (id, label, text) => {
  const project = PROJECTS.find((item) => item.id === id);
  const { tone, photo: image } = posterOf({ id });
  return project && { title: project.title, label, text, tone, image, project: id };
};

export const PICKS = [
  { title: "React.js", label: "Main tool", text: everywhere, tone: "blue", image: logo("react") },
  pick("learnsphere", "The big one", "Courses, quizzes and certificates"),
  { title: "Node.js", label: "Behind the scenes", text: everywhere, tone: "green", image: logo("nodejs") },
  pick("foodrescue", "With a purpose", "Surplus food to those who need it"),
  { title: "MongoDB", label: "Memory", text: everywhere, tone: "teal", image: logo("mongodb") },
  pick("parkease", "Real time", "Fees that run by the minute"),
  { title: "Express.js", label: "The connection", text: everywhere, tone: "red", image: logo("express") },
  pick("drivenow", "Two sides", "Owners list, customers book"),
].filter(Boolean);

/* What floats around "To be continued". */
export const ENDING_PROPS = ["popcorn", "clapper-board", "admission-tickets", "star"].map(object);
