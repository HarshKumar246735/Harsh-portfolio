import "./globals.css";

export const metadata = {
  title: "Harsh Kumar | React & Full Stack Developer",
  description:
    "Portfolio of Harsh Kumar, a React and full stack developer building modern, responsive and user-friendly web applications.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  themeColor: "#e9e6df",
};

/* Hides the blocks the agents will build before the first paint. If the app
   never starts, the content is shown anyway after a few seconds.
   Reloads and #links restore a scroll position, which needs the real height
   of every section from the start (see AgentLayer). */
const bootScript = `
var root = document.documentElement;
var visit = performance.getEntriesByType("navigation")[0];
if (location.hash || (visit && visit.type !== "navigate")) {
  root.classList.add("full-layout");
} else {
  root.classList.add("hero-first");
}
setTimeout(function () { root.classList.remove("agents-boot", "hero-first"); }, 5000);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  root.classList.add("agents-boot");
}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
