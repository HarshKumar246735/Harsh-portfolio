import { ABOUT_STATS, MILESTONES } from "@/shared/data/portfolio";

const WRAP = "mx-auto max-w-[1500px]";
const RING =
  "pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border";
const ORBIT =
  "absolute top-1/2 left-1/2 z-7 -translate-x-1/2 -translate-y-1/2 animate-[spin_8s_linear_infinite] rounded-full";
const ORBIT_DOT =
  "absolute size-[9px] rounded-full bg-leaf shadow-[0_0_15px_var(--color-leaf)]";
const FLOATS = [
  { name: "REACT.JS", position: "top-[17%] left-[5%]" },
  { name: "PYTHON", position: "top-[16%] right-[5%] [animation-delay:-1s]" },
  { name: "JAVASCRIPT", position: "bottom-[18%] left-[4%] [animation-delay:-2s]" },
  { name: "FULL STACK", position: "right-[4%] bottom-[17%] [animation-delay:-3s]" },
];

function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-1 overflow-hidden"
    >
      {/* The grid starts one square higher, so moving down never shows a gap. */}
      <div className="absolute -inset-[100px] overflow-hidden opacity-80 [transform:perspective(900px)_rotateX(55deg)_scale(1.4)]">
        <div className="absolute inset-x-0 -top-[70px] bottom-0 animate-grid-pan bg-[linear-gradient(rgba(0,0,0,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.025)_1px,transparent_1px)] bg-size-[70px_70px]" />
      </div>
      <div className="absolute top-1/5 left-[38%] size-[600px] animate-drift rounded-full bg-grass/7 opacity-70 blur-[120px]" />
      <div className="absolute top-[10%] -right-[100px] size-[350px] rounded-full bg-mint/6 blur-[100px]" />
      <div className="absolute bottom-[10%] -left-[120px] size-[300px] rounded-full bg-mint/5 blur-[100px]" />
    </div>
  );
}

function Visual() {
  return (
    <div
      data-build
      className="relative order-first flex min-h-[430px] w-full items-center justify-center md:min-h-[500px] lg:order-none xl:min-h-[550px]"
    >
      <div className={`${RING} size-[270px] border-grass/20 sm:size-[330px]`} />
      <div className={`${RING} size-[340px] animate-[spin_25s_linear_infinite_reverse] border-dashed border-black/10 sm:size-[430px]`} />
      <div className={`${RING} size-[410px] border-grass/8 sm:size-[520px]`} />

      <div className={`${ORBIT} size-[270px] sm:size-[330px]`}>
        <span className={`${ORBIT_DOT} -top-1 left-1/2`} />
      </div>
      <div className={`${ORBIT} size-[340px] [animation-direction:reverse] [animation-duration:13s] sm:size-[430px]`}>
        <span className={`${ORBIT_DOT} -bottom-1 left-1/2`} />
      </div>

      <div className="relative z-5 flex size-[190px] animate-float-slow items-center justify-center rounded-full border border-grass/45 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,.9),rgba(255,255,255,.35)_55%,rgba(126,190,38,.09))] shadow-[0_35px_80px_rgba(0,0,0,.12),inset_0_0_50px_rgba(126,190,38,.08)] sm:size-60">
        <div className="flex size-[150px] flex-col items-center justify-center rounded-full border border-black/8 bg-white/38 shadow-[inset_0_0_35px_rgba(67,255,145,0.06)] backdrop-blur-[10px] sm:size-[190px]">
          <span className="text-[42px] font-black tracking-[-5px] text-[#222] [text-shadow:0_0_20px_rgba(67,255,145,0.25)] sm:text-[55px]">
            HK
          </span>
          <div className="my-2.5 h-0.5 w-[45px] bg-leaf shadow-[0_0_12px_rgba(67,255,145,0.8)]" />
          <span className="text-[10px] leading-normal font-bold tracking-[2px] text-[#777]">
            SOFTWARE
            <br />
            DEVELOPER
          </span>
        </div>
      </div>

      {FLOATS.map(({ name, position }) => (
        <div
          key={name}
          className={`absolute z-7 animate-float-label rounded-[20px] border border-grass/20 bg-white/62 px-2.5 py-1 text-[10px] font-extrabold tracking-[1px] text-[#5e792f] shadow-[0_10px_30px_rgba(0,0,0,.06)] backdrop-blur-[10px] sm:px-[13px] sm:py-2 ${position}`}
        >
          {name}
        </div>
      ))}
    </div>
  );
}

function Intro() {
  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div data-build className="mb-5 text-[10px] font-extrabold tracking-[2px] text-leaf">
        HELLO, I&apos;M HARSH
      </div>
      <h3
        data-build
        className="text-[32px] leading-[1.05] tracking-[-2px] xl:text-[clamp(30px,3vw,47px)]"
      >
        I build digital <span className="text-leaf">experiences</span> that
        combine logic, design and technology.
      </h3>
      <p data-build className="mt-[25px] text-sm leading-[1.8] text-[#707070]">
        I am a software developer passionate about creating modern and
        responsive web applications. I enjoy transforming ideas into real-world
        products using clean code and modern technologies.
      </p>
      <p data-build className="mt-3 text-sm leading-[1.8] text-[#707070]">
        My current focus is React development, JavaScript, Python, backend
        technologies and problem solving. I am continuously learning and
        building projects to become a stronger full stack developer.
      </p>
      <div
        data-build
        className="mt-[30px] flex items-center gap-[13px] rounded-[14px] border border-grass/17 bg-grass/6 p-[15px] transition duration-300 hover:translate-x-1.5 hover:border-grass/35"
      >
        <span className="size-2 shrink-0 animate-blink rounded-full bg-leaf shadow-[0_0_12px_var(--color-leaf)]" />
        <div>
          <strong className="block text-[10px] tracking-[1px] text-[#333]">
            AVAILABLE FOR OPPORTUNITIES
          </strong>
          <small className="mt-1 block text-[11px] leading-normal text-[#777]">
            Open to software development roles
          </small>
        </div>
        <span className="ml-auto text-xl text-leaf">↗</span>
      </div>
    </div>
  );
}

function Stats() {
  return (
    <div className={`${WRAP} mt-[55px] grid grid-cols-2 border-y border-black/10 md:mt-20 lg:grid-cols-4`}>
      {ABOUT_STATS.map(({ label, value, lines }) => (
        <div
          key={label}
          data-build
          className="border-black/8 px-2 py-5 transition duration-300 odd:border-r hover:bg-grass/5 max-lg:nth-[-n+2]:border-b sm:px-[25px] sm:py-7 lg:border-r lg:last:border-r-0"
        >
          <span className="text-[10px] tracking-[1.5px] text-[#888]">{label}</span>
          <strong className="mt-[9px] block text-lg tracking-[-1px] text-[#222] sm:text-[22px]">
            {value}
          </strong>
          <small className="mt-[5px] block text-[11px] leading-[1.9] text-[#777]">
            {lines[0]}
            <br />
            {lines[1]}
          </small>
        </div>
      ))}
    </div>
  );
}

/* A list with a line on the left on phones, a horizontal line from lg up. */
function Milestones() {
  return (
    <div className={`${WRAP} mt-[70px] md:mt-[100px]`}>
      <div
        data-build
        className="mb-[50px] items-end justify-between md:flex"
      >
        <span className="text-[27px] font-extrabold tracking-[-1px] text-[#222]">
          MY JOURNEY
        </span>
        <p className="mt-2 text-xs text-[#777] md:mt-0">
          From mathematics to software development.
        </p>
      </div>
      <div className="hidden h-px w-full bg-[linear-gradient(90deg,transparent,var(--color-leaf),rgba(0,0,0,.1),transparent)] lg:block" />
      <div className="grid gap-[30px] md:grid-cols-2 md:gap-x-5 md:gap-y-10 lg:grid-cols-4">
        {MILESTONES.map(({ year, title, text, state }) => (
          <div
            key={year}
            data-build
            className={`group relative rounded-r-[15px] border-l-2 border-grass/25 bg-white/25 p-5 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:pt-[25px] lg:pb-0 ${
              state === "future" ? "opacity-60" : ""
            }`}
          >
            <div
              className={`absolute top-5 -left-1.5 size-2.5 rounded-full border-2 transition duration-300 group-hover:border-leaf group-hover:bg-leaf group-hover:shadow-[0_0_15px_rgba(126,190,38,.5)] lg:-top-[5px] lg:left-0 ${
                state === "active"
                  ? "border-leaf bg-leaf shadow-[0_0_15px_rgba(126,190,38,.5)]"
                  : "border-[#aaa] bg-panel"
              }`}
            />
            <span className="text-[10px] font-extrabold tracking-[1px] text-leaf">
              {year}
            </span>
            <h4 className="mt-2.5 mb-[7px] text-base">{title}</h4>
            <p className="mx-auto max-w-[260px] text-xs leading-[1.6] text-[#777]">
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate min-h-screen w-full overflow-hidden px-5 pt-[100px] pb-[70px] text-[#171717] md:px-[6vw] md:pt-[130px] md:pb-[100px]"
    >
      <Background />

      <div className={`${WRAP} relative mb-[50px] md:mb-20`}>
        <div
          data-build
          className="flex items-center gap-[15px] text-[11px] font-bold tracking-[3px] text-[#777]"
        >
          <span className="font-black tracking-normal text-leaf [text-shadow:0_0_12px_rgba(67,255,145,0.6)]">
            01
          </span>
          ABOUT
        </div>
        <h2
          data-build
          className="mt-[25px] text-[clamp(38px,13.5vw,54px)] leading-[.88] font-[850] tracking-[-3px] text-white [text-shadow:0_0_30px_rgba(255,255,255,0.04)] md:text-[clamp(55px,8vw,125px)] md:tracking-[-6px]"
        >
          THE PERSON
          <br />
          <span className="text-transparent opacity-75 [-webkit-text-stroke:1.5px_#222]">
            BEHIND THE CODE.
          </span>
        </h2>
        <div className="mt-[30px] h-[3px] w-[180px] bg-leaf shadow-[0_0_18px_rgba(126,190,38,.3)]" />
      </div>

      <div
        className={`${WRAP} grid items-center gap-10 lg:grid-cols-2 xl:grid-cols-[.75fr_1.3fr_1fr]`}
      >
        <div
          data-build
          aria-hidden="true"
          className="relative hidden min-h-[500px] items-center xl:flex"
        >
          <div className="rotate-180 text-[clamp(55px,7vw,100px)] leading-none font-black tracking-[-5px] text-black/5 select-none [writing-mode:vertical-rl]">
            DEVELOPER
          </div>
          <div className="absolute bottom-[30px] -left-3.5 rotate-180 text-[10px] tracking-[3px] text-[#777] [writing-mode:vertical-rl]">
            SOFTWARE • TECHNOLOGY • CREATIVITY
          </div>
          <div className="absolute top-5 right-0 text-[80px] leading-none font-black text-grass/12">
            01
          </div>
        </div>
        <Visual />
        <Intro />
      </div>

      <Stats />
      <Milestones />

      <div
        data-build
        className={`${WRAP} mt-[70px] flex items-center gap-3 text-[10px] tracking-[1.5px] text-[#888] sm:gap-5`}
      >
        <span className="whitespace-nowrap">01 / ABOUT</span>
        <div className="h-px flex-1 bg-black/10" />
        <span className="leading-normal text-leaf">ALWAYS LEARNING • ALWAYS BUILDING</span>
      </div>
    </section>
  );
}
