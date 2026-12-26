import { JOB, LINKS, PROJECTS } from "@/shared/data/portfolio";

/* What V3 says. Projects and links are the shared ones; everything else comes
   from the resume. In headings, *stars* mark the words set in color. */
export const PORTRAIT = { src: "/harsh-denim.webp", width: 1400, height: 1311 };

export const NAV = [
  { href: "#me", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export const HERO = {
  hello: "Hi, I’m Harsh",
  title: ["Full-stack", "developer"],
  quote: "I enjoy turning ideas into *real-world products*, using *clean code* and modern technologies.",
};

export const DOOR = {
  label: "Why me",
  title: "Apps you can actually open",
  text: "Every project here has its own client, API and database, and a live link you can try.",
};

/* Around the door: top left, top right, bottom left, bottom right. Numbers
   count up, a word just appears. */
export const NUMBERS = [
  { value: 7.94, decimals: 2, text: "CGPA in my Master of Computer Applications" },
  { value: PROJECTS.length, text: "Full-stack apps designed, built and deployed" },
  { value: 2, text: "Degrees: mathematics first, then computing" },
  { value: JOB.short, text: `${JOB.role} there since ${JOB.since}` },
];

export const ABOUT = {
  title: "I’m Harsh, a full-stack developer who moved from mathematics to *building software* people can use.",
  text: "I work across the whole stack: interfaces in React, APIs in Node and Express, and data in MongoDB and SQL. I like problems that need patience, and code that stays easy to read.",
  facts: [
    { title: "2024 – 2026", text: "MCA, Graphic Era Hill University" },
    { title: "B.Sc.", text: "Mathematics, MJPR University" },
    { title: JOB.short, text: `${JOB.role}, ${JOB.period}` },
    { title: "Simplilearn", text: "Web development certificate" },
  ],
};

/* The screens in the hero and the theatre: a tall picture of each page, which
   slowly scrolls inside its frame. Sizes are the real ones of the files. */
const page = (id, height) => ({ src: `/blue-door/${id}.webp`, width: 1000, height });
export const PAGES = {
  learnsphere: page("learnsphere", 3000),
  parkease: page("parkease", 2329),
  drivenow: page("drivenow", 3000),
  foodrescue: page("foodrescue", 2823),
  v1: page("v1", 1990),
  v2: page("v2", 3000),
};

const LINES = {
  learnsphere: "Courses, quizzes, progress and certificates, with workspaces for students, instructors and admins.",
  parkease: "Reserve a bay, check in on arrival and watch the fee run live, while operators manage the floors.",
  drivenow: "Customers search, book and pay in demo mode. Owners list their cars and manage every handover.",
  foodrescue: "Donors publish surplus food, NGOs request it and volunteers deliver it, checked by QR code.",
};

export const SCREENINGS = [
  ...PROJECTS.map(({ id, title, type, text, demo }) => ({
    id,
    title,
    kind: type.toLowerCase(),
    text: LINES[id] ?? text,
    link: { href: demo, label: "Open live site" },
  })),
  {
    id: "v2",
    title: "The Series",
    kind: "portfolio design",
    text: "This portfolio as a streaming service, with profiles, seasons and episodes.",
    link: { href: "/v/2", label: "Open this design" },
  },
  {
    id: "v1",
    title: "Gasp Cursor",
    kind: "portfolio design",
    text: "The first design of this portfolio, assembled on screen by small working cursors.",
    link: { href: "/", label: "Open this design" },
  },
].filter(({ id }) => PAGES[id]);

/* Each project in three steps. The drawing for each one is in Mockups. */
const STORIES = {
  learnsphere: {
    line: "Every lesson, quiz and certificate in one place.",
    steps: [
      "Courses, quizzes, progress and certificates usually live in separate tools.",
      "One platform with video lessons, quizzes scored on the server, and PDF certificates.",
      "An Express API over 20 database models, with Socket.IO for chat and study rooms.",
    ],
  },
  parkease: {
    line: "Know the bay, and the bill, before you park.",
    steps: [
      "Drivers circle for a free bay without knowing what they will pay.",
      "Live availability by floor, reservations held for 15 minutes, and billing by the minute.",
      "The rate is fixed at check-in, and atomic updates stop two drivers booking one bay.",
    ],
  },
  drivenow: {
    line: "Two people can never book the same car.",
    steps: [
      "Independent owners need a simple way to rent out a car, without clashing bookings.",
      "A marketplace with search by city and dates, a listing wizard and an owner dashboard.",
      "Every booking runs in a MongoDB transaction that checks for overlapping dates first.",
    ],
  },
  foodrescue: {
    line: "Surplus food, to someone who needs it.",
    steps: [
      "Restaurants and bakeries throw away surplus food while NGOs nearby need it.",
      "Donors publish listings, NGOs request portions, and volunteers deliver them.",
      "Location queries find food nearby, and a QR code confirms each handover.",
    ],
  },
};
export const STEP_NAMES = ["The problem", "What I built", "Under the hood"];
export const STORIED = PROJECTS.filter(({ id }) => STORIES[id]).map((project) => ({
  ...project,
  ...STORIES[project.id],
}));

export const SKILL_GROUPS = [
  { id: "data", name: "Languages · data" },
  { id: "front", name: "Frontend · tools" },
  { id: "core", name: "Backend · core" },
  { id: "cloud", name: "Cloud · AI" },
];
/* Logos are V2's (sources in public/v2/CREDITS.md). "ink" ones are drawn in one
   dark color, because their own would not show on the ball. */
const LOGOS = {
  JavaScript: { file: "javascript" },
  Python: { file: "python" },
  MongoDB: { file: "mongodb" },
  MySQL: { file: "mysql" },
  PostgreSQL: { file: "postgresql" },
  "React.js": { file: "react", ink: true },
  HTML5: { file: "html5" },
  CSS3: { file: "css3" },
  Git: { file: "git" },
  GitHub: { file: "github", ink: true },
  Postman: { file: "postman" },
  "Swagger UI": { file: "swagger" },
  "VS Code": { file: "vscode" },
  "Android Studio": { file: "androidstudio" },
  "Node.js": { file: "nodejs" },
  "Express.js": { file: "express", ink: true },
  JWT: { file: "jwt", ink: true },
  Redux: { file: "redux" },
  "Socket.IO": { file: "socketio", ink: true },
  Redis: { file: "redis" },
  "AWS Amplify": { file: "amplify" },
  Vercel: { file: "vercel", ink: true },
  Render: { file: "render", ink: true },
  "MongoDB Atlas": { file: "mongodb" },
  Neon: { file: "neon" },
  Cloudinary: { file: "cloudinary" },
  ChatGPT: { file: "chatgpt", ink: true },
  Gemini: { file: "gemini" },
  "Claude Code": { file: "claude" },
};
const skills = (group, names) => names.map((name) => ({ name, group, logo: LOGOS[name] }));
export const SKILLS = [
  ...skills("data", ["JavaScript", "Python", "SQL", "MongoDB", "MySQL", "PostgreSQL", "Redis"]),
  ...skills("front", ["React.js", "Redux", "HTML5", "CSS3", "Responsive design", "Git", "GitHub", "Postman", "Swagger UI", "VS Code", "Android Studio"]),
  ...skills("core", ["Node.js", "Express.js", "REST APIs", "JWT", "Socket.IO", "Caching", "DSA", "OOPS", "DBMS", "Operating systems", "Networks"]),
  ...skills("cloud", ["AWS Amplify", "Vercel", "Render", "MongoDB Atlas", "Neon", "Cloudinary", "ChatGPT", "Gemini", "Claude Code"]),
];

/* "big" is what the dial shows, "tick" the small name on its rim. */
export const JOURNEY = [
  {
    big: "2023",
    tick: "2023",
    title: "B.Sc. in Mathematics",
    place: "MJPR University",
    text: "Where the patient problem solving started.",
  },
  {
    big: "2026",
    tick: "2026",
    title: "Master of Computer Applications",
    place: "Graphic Era Hill University, Dehradun · 2024 – 2026",
    text: "Algorithms, databases, operating systems and networks. Finished with a CGPA of 7.94.",
  },
  {
    big: "Live",
    tick: "Apps",
    title: `${PROJECTS.length} full-stack apps`,
    place: PROJECTS.map(({ title }) => title).join(" · "),
    text: "Each one with its own React client, Express API and MongoDB database.",
  },
  {
    big: "Now",
    tick: "Now",
    title: JOB.role,
    place: `${JOB.company} · ${JOB.period}`,
    text: JOB.text,
  },
  {
    big: "Next",
    tick: "Next",
    title: "Your team?",
    place: "Open to software development roles",
    text: "The door is open. Scroll on to knock.",
  },
];

export const CONTACT = {
  title: "The door is *open.*",
  text: "Hiring, or have something worth building? Write to me.",
  email: LINKS.email.replace("mailto:", ""),
  links: [
    { href: LINKS.github, label: "GitHub" },
    { href: LINKS.linkedin, label: "LinkedIn" },
    { href: LINKS.resume, label: "Resume" },
  ],
};
