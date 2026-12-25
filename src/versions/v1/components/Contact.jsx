import { LINKS } from "@/shared/data/portfolio";

const ORB =
  "pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_30%_30%,#edffc9,var(--color-leaf))] opacity-20 blur-[5px]";
const CHANNELS = [
  { label: "GitHub", href: LINKS.github },
  { label: "LinkedIn", href: LINKS.linkedin },
  { label: "Email", href: LINKS.email },
  { label: "Call Me", href: LINKS.phone },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[75vh] items-center justify-center overflow-hidden border-t border-black/8 px-5 py-[90px] md:min-h-[85vh] md:px-[7%] md:py-[120px]"
    >
      <div className={`${ORB} -bottom-[100px] -left-[100px] size-[280px]`} />
      <div className={`${ORB} -top-[70px] -right-[70px] size-[220px]`} />

      <div className="relative z-5 w-full max-w-[1100px]">
        <div data-build className="mb-[18px] text-[13px] font-extrabold text-leaf">
          07
        </div>
        <span data-build className="text-xs font-extrabold tracking-[3px] text-moss">
          LET&apos;S CONNECT
        </span>
        <h2
          data-build
          className="mx-auto my-[30px] max-w-[950px] text-[clamp(42px,14vw,55px)] leading-[0.95] font-black tracking-[-3px] md:text-[clamp(55px,7vw,100px)] md:tracking-[-5px]"
        >
          Let&apos;s build something
          <span className="block text-leaf">great together.</span>
        </h2>
        <p
          data-build
          className="mx-auto mb-10 max-w-[600px] text-base leading-[1.7] text-muted md:text-[17px]"
        >
          I&apos;m open to software development opportunities, collaborations
          and interesting projects.
        </p>
        <div
          data-build
          className="mx-auto mt-[35px] grid max-w-[300px] gap-3 sm:flex sm:max-w-none sm:justify-center"
        >
          {CHANNELS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className="flex min-w-[125px] items-center justify-between rounded-[30px] border border-black/16 bg-white/20 px-[18px] py-3 text-[13px] transition duration-300 hover:-translate-y-1 hover:bg-white/55"
            >
              {label}
              <span className="text-moss">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
