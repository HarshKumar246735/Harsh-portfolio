export const LINKS = {
  github: "https://github.com/HarshKumar246735",
  linkedin: "https://www.linkedin.com/in/harsh-kumar-b70bb1377/",
  email: "mailto:hkharsh246735@gmail.com",
  phone: "tel:+916396196495",
  resume: "/resume.pdf",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Journey" },
  { id: "contact", label: "Contact" },
];

/* The current job, in one place: every design reads it from here. */
export const JOB = {
  role: "MERN Intern",
  company: "Wifrit Pvt. Ltd.",
  short: "Wifrit",
  since: "November 2026",
  period: "Nov 2026 – Present",
  text: "Working on web applications with MongoDB, Express.js, React and Node.js.",
  tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
};

export const ABOUT_STATS = [
  { label: "EDUCATION • 01", value: "B.Sc.", lines: ["Mathematics", "MJPR University"] },
  { label: "EDUCATION • 02", value: "MCA • 2026", lines: ["Completed", "Graphic Era Hill University"] },
  { label: "CURRENT ROLE", value: JOB.role.toUpperCase(), lines: [JOB.company, JOB.period] },
  { label: "FUTURE GOAL", value: "FULL STACK", lines: ["Full Stack Developer", "MERN & scalable applications"] },
];

export const MILESTONES = [
  {
    year: "2023",
    title: "B.Sc. Mathematics",
    text: "Completed my Bachelor's degree in Mathematics from MJPR University.",
  },
  {
    year: "2026",
    title: "MCA Completed",
    text: "Completed my Master of Computer Applications from Graphic Era Hill University.",
  },
  {
    year: "NOW",
    title: JOB.role,
    text: `Working at ${JOB.company} since ${JOB.since}, building web applications with the MERN stack.`,
    state: "active",
  },
  {
    year: "GOAL",
    title: "Full Stack Developer",
    text: "My long-term goal is to become a strong Full Stack Developer and build scalable end-to-end applications.",
    state: "future",
  },
];

export const SKILL_CATEGORIES = [
  { icon: "</>", name: "Programming" },
  { icon: "⚛", name: "Frontend" },
  { icon: "API", name: "Backend" },
  { icon: "01", name: "Core CS" },
  { icon: "DB", name: "Databases" },
  { icon: ">_", name: "Tools & IDEs" },
];

export const TECH_STACK = [
  ["HT", "HTML5"],
  ["CS", "CSS3"],
  ["JS", "JavaScript"],
  ["⚛", "React.js"],
  ["N", "Node.js"],
  ["EX", "Express.js"],
  ["M", "MongoDB"],
  ["SQL", "MySQL"],
  ["G", "Git"],
  ["GH", "GitHub"],
  ["VS", "VS Code"],
  ["P", "Postman"],
  ["SW", "Swagger UI"],
  ["RX", "Redux"],
  ["IO", "Socket.IO"],
  ["RD", "Redis"],
  ["AM", "AWS Amplify"],
  ["▲", "Vercel"],
  ["R", "Render"],
  ["MA", "MongoDB Atlas"],
  ["NE", "Neon"],
  ["CL", "Cloudinary"],
  ["GPT", "ChatGPT"],
  ["✦", "Gemini"],
  ["CC", "Claude Code"],
];

export const FULL_STACK = [
  {
    icon: "◈",
    title: "Frontend Development",
    text: "Building responsive, interactive and user-friendly interfaces for modern web applications.",
    tags: ["HTML5", "CSS3", "JavaScript", "ES6+", "React.js", "Redux", "React Hooks", "Context API", "Responsive Design", "DOM"],
  },
  {
    icon: "⌘",
    title: "Backend Development",
    text: "Developing server-side applications, APIs and business logic for full stack applications.",
    tags: ["Node.js", "Express.js", "REST APIs", "Middleware", "Error Handling"],
  },
  {
    icon: "⇄",
    title: "Real-Time & Caching",
    text: "Pushing live updates to every user, and keeping frequent reads fast with an in-memory cache.",
    tags: ["Socket.IO", "WebSockets", "Live Notifications", "Redis", "Caching"],
  },
  {
    icon: "◇",
    title: "Database",
    text: "Designing and managing structured and unstructured data for reliable and scalable applications.",
    tags: ["MongoDB", "MySQL", "PostgreSQL", "SQL", "CRUD", "Database Design", "Relationships", "Queries"],
  },
  {
    icon: "⚡",
    title: "API & Security",
    text: "Connecting frontend and backend through APIs, with secure authentication, authorization and validation.",
    tags: ["HTTP", "GET", "POST", "PUT", "DELETE", "JWT", "Authorization", "CORS", "HTTPS", "Input Validation", "Password Hashing"],
  },
  {
    icon: "↗",
    title: "Deployment & Cloud",
    text: "Taking applications to production on managed hosting, cloud databases and media storage.",
    tags: ["AWS Amplify", "Vercel", "Render", "MongoDB Atlas", "Neon", "Cloudinary", "Environment Variables", "Basic CI/CD"],
  },
  {
    icon: "⚙",
    title: "Development Tools",
    text: "Tools and workflows used to develop, test, debug and maintain modern web applications.",
    tags: ["Git", "GitHub", "VS Code", "Postman", "Swagger UI", "npm", "Chrome DevTools", "REST Client"],
  },
  {
    icon: "✦",
    title: "AI-Assisted Development",
    text: "ChatGPT for research, descriptions and planning; Gemini for design ideas and images with its Nano Banana model; Claude Code for coding.",
    tags: ["ChatGPT", "Gemini", "Nano Banana", "Claude Code"],
  },
];

export const STACK_FLOW = [
  { name: "Frontend", detail: "React.js · Redux" },
  { name: "Backend", detail: "Node + Express" },
  { name: "Database", detail: "MongoDB / SQL" },
  { name: "Deployment", detail: "Vercel · Render" },
];

/* Shown by every design. "demo" is the deployed site that ProjectPreview
   embeds, and "api" the address that wakes its server, which sleeps when it is
   not used. "image" is a screenshot of the running app, for when the site
   cannot be embedded. Facts come from each repository's README and code. */
export const PROJECTS = [
  {
    id: "learnsphere",
    title: "LearnSphere",
    subtitle: "Online Learning Management System",
    type: "LEARNING PLATFORM",
    image: "/project-learnsphere.webp",
    text: "A learning platform where students take video courses, sit quizzes, track their progress and earn certificates, with separate workspaces for instructors and admins.",
    problem:
      "Courses, quizzes, progress, certificates and class discussion usually live in separate tools. LearnSphere keeps them in one place.",
    features: [
      "Course catalogue with search, filters and video lessons",
      "Quizzes scored on the server, with attempts and results",
      "PDF certificates that anyone can verify on a public page",
      "Live messaging, course discussions and study rooms",
      "Course builder and analytics for instructors",
    ],
    architecture: [
      "Express REST API over 20 Mongoose models",
      "Socket.IO handlers for chat, discussions, study rooms and notifications",
      "JWT in HTTP-only cookies, CSRF protection and three user roles",
      "API and socket tests written with Jest and Supertest",
    ],
    role: "Sole contributor to the repository: React client, Express API and database models.",
    tech: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Zod", "PDFKit"],
    demo: "https://learn-sphere-online-learning-manage.vercel.app",
    api: "https://learnsphere-online-learning-management.onrender.com/health",
    source: `${LINKS.github}/LearnSphere-Online-Learning-Management-System`,
  },
  {
    id: "parkease",
    title: "ParkEase",
    subtitle: "Smart Parking Management System",
    type: "SMART PARKING",
    image: "/project-parkease.webp",
    text: "A parking system for malls. Drivers reserve a bay, check in on arrival and watch the fee run live, while operators manage floors, slots, rates and revenue.",
    problem:
      "Drivers circle for a free bay without knowing what they will pay, and operators cannot see occupancy or revenue as it happens.",
    features: [
      "Live bay availability by floor and zone",
      "Reservations held for a 15-minute arrival window",
      "Live timer with per-minute billing by vehicle type",
      "Simulated checkout with a downloadable receipt",
      "Admin console for slots, rates, payments and reports",
    ],
    architecture: [
      "Atomic updates and partial unique indexes stop two drivers booking one bay",
      "Background jobs expire late reservations and release paid bays",
      "The rate is fixed at check-in, so price changes never touch a running session",
      "Unit tests cover the billing rules and the slot state machine",
    ],
    role: "Sole contributor to the repository: React client, Express API and database models.",
    tech: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Recharts"],
    demo: "https://park-ease-smart-parking-management.vercel.app",
    api: "https://parkease-smart-parking-management-system-u419.onrender.com/api/health",
    source: `${LINKS.github}/ParkEase_Smart-Parking-Management-System`,
  },
  {
    id: "drivenow",
    title: "DriveNow",
    subtitle: "Premium Car Rental Marketplace",
    type: "RENTAL MARKETPLACE",
    image: "/project-drivenow.webp",
    text: "A marketplace that connects customers with independent car owners. Customers search, book and pay in demo mode; owners list cars and manage requests, handovers and earnings.",
    problem:
      "Independent owners need a simple way to rent out their cars, and customers need clear prices and availability before they book.",
    features: [
      "Search by city, dates and availability, with filters and sorting",
      "Hourly, daily and weekly rentals priced on the server",
      "Listing wizard with vehicle photos and documents",
      "Simulated payments, deposits and refunds, with invoices",
      "Owner dashboard for requests, returns and earnings",
    ],
    architecture: [
      "MongoDB transactions with an overlap check prevent double bookings",
      "HTTP-only JWT cookies, role-based routes and a CSRF guard",
      "Zod validates what the API receives",
      "Unit tests cover the pricing rules",
    ],
    role: "Sole contributor to the repository: React client, Express API and database models.",
    tech: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Zod"],
    demo: "https://drivenow-premium-car-rental-marketp.vercel.app",
    api: "https://drivenow-premium-car-rental-marketplace.onrender.com/api/health",
    source: `${LINKS.github}/DriveNow-Premium-Car-Rental-Marketplace`,
  },
  {
    id: "foodrescue",
    title: "FoodRescue",
    subtitle: "Smart Food Donation & Rescue Platform",
    type: "SOCIAL IMPACT",
    image: "/project-foodrescue.webp",
    text: "A platform that moves surplus food to people who need it. Donors publish listings, verified NGOs request portions, and volunteers deliver them with a QR code at each handover.",
    problem:
      "Restaurants, grocery stores and bakeries throw away surplus food while NGOs nearby need it. FoodRescue connects the two.",
    features: [
      "Donation listings with pickup deadlines and recurring schedules",
      "NGO search by distance, category and quantity, as a list or map",
      "QR codes that verify collection and delivery",
      "Volunteer pickups with optional live location",
      "Admin tools for NGO verification, moderation and audit logs",
    ],
    architecture: [
      "Geospatial MongoDB queries find donations nearby",
      "Server-side state machines control donations, requests and pickups",
      "Background jobs on BullMQ and Redis, with a cron fallback",
      "Socket.IO rooms send each user their own live updates",
    ],
    role: "Sole contributor to the repository: React client, Express API and database models.",
    tech: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Leaflet", "BullMQ"],
    demo: "https://food-rescue-smart-food-donation-res.vercel.app",
    api: "https://foodrescue-smart-food-donation-rescue.onrender.com/api/v1/health",
    source: `${LINKS.github}/FoodRescue_Smart-Food-Donation-Rescue-Management-Platform`,
  },
];

export const EDUCATION = [
  {
    year: "2026",
    title: "Master of Computer Applications",
    subtitle: "MCA",
    text: "Completed my Master of Computer Applications with a focus on software development, programming and modern computing technologies.",
  },
  {
    year: "2023",
    title: "Bachelor of Science",
    subtitle: "Mathematics",
    text: "Completed my bachelor's degree in Mathematics, developing strong analytical and problem-solving skills.",
  },
];
