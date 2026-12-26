import SkillCore from "@/versions/v1/components/SkillCore";
import { SKILL_CATEGORIES, TECH_STACK } from "@/shared/data/portfolio";

const PANEL =
  "rounded-[18px] border border-black/9 shadow-[0_20px_50px_rgba(0,0,0,0.06)] backdrop-blur-[14px]";
const PARTICLES = [
  "top-[18%] left-[9%]",
  "top-[32%] left-1/4 [animation-delay:-2s]",
  "top-[67%] left-[18%] [animation-delay:-1s]",
  "top-3/4 right-[18%] [animation-delay:-3s]",
  "top-[45%] left-[48%] [animation-delay:-4s]",
  "top-[85%] left-[65%] [animation-delay:-2.5s]",
];
const LOG = [
  "Initializing developer core...",
  "Loading skill modules...",
  "Connecting technologies...",
];
const LAPTOP_TAGS = [
  { name: "C", position: "top-5 left-0" },
  { name: "JS", position: "top-[35px] right-0 [animation-delay:-1s]" },
  { name: "PY", position: "bottom-[30px] left-5 [animation-delay:-2s]" },
  { name: "SQL", position: "right-5 bottom-[45px] [animation-delay:-3s]" },
];
const METRICS = [
  ["MODULES", "06"],
  ["STATUS", "ONLINE"],
  ["LOAD", "90%"],
];
const DETAIL_LABEL =
  "mb-2.5 block text-[11px] font-bold tracking-[1px] text-black/50";

function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-1 overflow-hidden bg-panel"
    >
      {/* Soft glows. Gradients rather than blurred circles: a blur would be
          painted again on every frame of the drift. Each box is 180px larger
          on every side, the reach of the blur it replaces. */}
      <div className="absolute -top-[430px] left-[calc(35%-180px)] size-[860px] animate-drift bg-[radial-gradient(closest-side,rgb(142_198_45/0.12)_30%,transparent)]" />
      <div className="absolute top-[calc(10%-180px)] -left-[380px] size-[710px] animate-drift bg-[radial-gradient(closest-side,rgb(142_198_45/0.08)_25%,transparent)]" />
      {PARTICLES.map((position) => (
        <span
          key={position}
          className={`absolute size-1 animate-particle rounded-full bg-leaf shadow-[0_0_10px_rgba(126,190,38,0.6)] ${position}`}
        />
      ))}
    </div>
  );
}

function Sidebar() {
  return (
    <div data-build className={`${PANEL} bg-white/42 p-[18px] wide:p-[22px]`}>
      <div className="mb-[22px] flex items-center gap-2.5 text-[15px] font-bold tracking-[1px] text-[#222]">
        <span className="tracking-[3px]">•••</span>
        SKILL CATEGORIES
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
        {SKILL_CATEGORIES.map(({ icon, name }, index) => (
          <button
            key={name}
            type="button"
            className={`flex w-full items-center gap-2.5 rounded-[13px] border p-3 text-left transition duration-300 hover:translate-x-1 hover:border-grass/35 hover:bg-grass/10 wide:gap-3.5 ${
              index === 0
                ? "border-grass/35 bg-grass/10 shadow-[inset_3px_0_var(--color-mint),0_0_20px_rgba(67,255,145,0.08)]"
                : "border-black/7 bg-white/35"
            }`}
          >
            <span className="flex size-[42px] shrink-0 items-center justify-center rounded-[10px] border border-mint/25 font-mono text-[15px] font-extrabold text-[#55ff9b]">
              {icon}
            </span>
            <span className="flex flex-col gap-1 leading-normal">
              <small className="text-xs font-bold text-leaf">0{index + 1}</small>
              <strong className="text-sm font-medium text-[#222]">{name}</strong>
            </span>
            <span className="ml-auto text-lg text-leaf wide:text-[22px]">→</span>
          </button>
        ))}
      </div>

      <div className="mt-[25px] hidden border-t border-black/8 pt-[18px] lg:block">
        <div className="mb-[13px] text-[10px] tracking-[1.5px] text-black/45">
          LIVE SYSTEM LOG
        </div>
        {LOG.map((line) => (
          <div
            key={line}
            className="mb-[9px] flex items-center gap-2 text-left font-terminal text-[10px] tracking-normal text-black/60"
          >
            <span className="text-mint">✓</span>
            {line}
          </div>
        ))}
        <div className="flex animate-glow items-center gap-2 font-terminal text-[10px] text-leaf">
          <span className="text-mint">●</span>
          System running...
        </div>
      </div>
    </div>
  );
}

function Laptop() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto my-5 flex h-60 max-w-[330px] items-center justify-center"
    >
      <div className="w-[230px] drop-shadow-[0_15px_25px_rgba(0,0,0,0.5)]">
        <div className="h-[140px] w-[230px] rounded-t-[10px] rounded-b-[3px] border-4 border-b-8 border-[#777] border-b-[#444] bg-[#20231f] px-5 py-3">
          <div className="mb-2 flex gap-[5px]">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-1.5 rounded-full bg-mint opacity-70" />
            ))}
          </div>
          <div className="text-left font-terminal text-[10px] leading-[1.6] tracking-normal text-white/70 [&_b]:text-[#65d98b]">
            <div>
              <b>const</b> developer =
            </div>
            <div>
              <b>new</b> Developer();
            </div>
            <div>developer.build();</div>
            <div>developer.learn();</div>
            <div>
              developer.create();
              <span className="animate-cursor text-[#65d98b]">█</span>
            </div>
          </div>
        </div>
        <div className="-ml-5 h-[13px] w-[270px] rounded-t-sm rounded-b-[10px] bg-[linear-gradient(90deg,#444,#aaa,#444)]" />
      </div>
      {LAPTOP_TAGS.map(({ name, position }) => (
        <span
          key={name}
          className={`absolute flex size-10 animate-float-tech items-center justify-center rounded-[10px] border border-mint/50 bg-[#0a1411]/90 text-[13px] font-extrabold text-white shadow-[0_0_15px_rgba(67,255,145,0.15)] ${position}`}
        >
          {name}
        </span>
      ))}
    </div>
  );
}

function Detail() {
  return (
    <div
      data-build
      className={`${PANEL} bg-white/48 p-5 lg:col-span-2 xl:col-span-1 wide:p-6`}
    >
      <div className="flex items-center justify-between text-base font-bold text-leaf">
        <span>01. PROGRAMMING</span>
        <strong className="font-mono text-[25px] text-[#222]">{"</>"}</strong>
      </div>

      <Laptop />

      <div className="mt-[22px]">
        <span className={DETAIL_LABEL}>TECHNOLOGIES</span>
        <div className="flex flex-wrap gap-2 lg:max-xl:justify-center">
          {["C", "Python", "Java", "JavaScript", "SQL"].map((name) => (
            <span
              key={name}
              className="rounded-lg border border-grass/20 bg-grass/8 px-3 py-[7px] text-[11px] text-[#4f741c] transition duration-250 hover:-translate-y-0.5"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-[22px]">
        <span className={DETAIL_LABEL}>SYSTEM DESCRIPTION</span>
        <p className="mx-auto max-w-[600px] text-xs leading-[1.7] text-muted">
          Strong foundation in programming languages, problem solving and
          software development. Continuously building, testing and learning new
          technologies.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-[7px]">
        {METRICS.map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg border border-grass/16 bg-grass/5 px-[5px] py-2.5"
          >
            <span className="mb-[5px] block text-[10px] tracking-[1px] text-black/50">
              {label}
            </span>
            <strong className="text-[11px] text-leaf">{value}</strong>
          </div>
        ))}
      </div>

      <div className="mt-[25px]">
        <div className="mb-2.5 flex items-center justify-between text-leaf">
          <span className="text-[11px] font-bold tracking-[1px]">SYSTEM LOAD</span>
          <strong className="text-sm">90%</strong>
        </div>
        <div className="h-[7px] w-full overflow-hidden rounded-[10px] border border-mint/12 bg-black/8">
          <div className="h-full w-[90%] rounded-[inherit] bg-linear-to-r from-[#8fc63d] to-leaf shadow-[0_0_12px_rgba(126,190,38,0.35)]" />
        </div>
      </div>
    </div>
  );
}

function TechnologyStack() {
  return (
    <div
      data-build
      className="mx-auto mt-[25px] w-full max-w-[1500px] rounded-2xl border border-black/8 bg-white/38 p-[18px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] backdrop-blur-[12px] sm:px-[25px] sm:py-5"
    >
      <h3 className="mb-5 text-sm tracking-[2px] text-[#222]">
        LIVE TECHNOLOGY STACK
      </h3>
      <div className="grid grid-cols-3 gap-x-2.5 gap-y-[18px] sm:grid-cols-4 md:grid-cols-6 md:gap-[15px] xl:grid-cols-12">
        {TECH_STACK.map(([icon, name]) => (
          <div
            key={name}
            className="group flex flex-col items-center gap-1 rounded-lg border border-black/8 bg-white/55 py-2 text-[11px] text-[#444] transition duration-300 hover:-translate-y-[5px] hover:border-grass/30 hover:bg-grass/9"
          >
            <div className="flex size-[42px] items-center justify-center rounded-full border border-leaf/35 bg-[#dcffaa]/18 font-mono text-lg font-extrabold text-leaf transition duration-300 group-hover:border-mint group-hover:shadow-[0_0_18px_rgba(67,255,145,0.2)]">
              {icon}
            </div>
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative isolate min-h-screen w-full overflow-hidden px-3 pt-[90px] pb-[50px] text-[#171717] sm:px-[25px] lg:pt-[120px] lg:pb-[70px]"
    >
      <Background />

      <div className="relative mx-auto mb-[55px] max-w-[900px]">
        <div
          data-build
          className="mb-2.5 text-base font-extrabold tracking-[3px] text-leaf [text-shadow:0_0_15px_rgba(67,255,145,0.5)]"
        >
          02
        </div>
        <h2
          data-build
          className="text-[38px] leading-none font-extrabold tracking-[2px] text-[#171717] sm:text-[clamp(48px,6vw,78px)] sm:tracking-[5px]"
        >
          MY SKILLS
        </h2>
        <div className="mx-auto my-5 h-0.5 w-[110px] bg-leaf shadow-[0_0_15px_rgba(67,255,145,0.8)]" />
        <p
          data-build
          className="mx-auto max-w-[650px] text-sm leading-[1.7] text-muted sm:text-[17px]"
        >
          My technical skills, development technologies and computer science
          fundamentals.
        </p>
        <div
          data-build
          className="mx-auto mt-[22px] flex w-fit items-center gap-2 rounded-[30px] border border-grass/25 bg-grass/7 px-3.5 py-[7px] text-[10px] font-extrabold tracking-[1.5px] text-leaf shadow-[0_5px_25px_rgba(0,0,0,0.04)]"
        >
          <span className="size-2.5 animate-blink rounded-full bg-leaf shadow-[0_0_20px_var(--color-leaf)]" />
          <span>SYSTEM ONLINE</span>
          <small className="border-l border-black/12 pl-[7px] text-[10px] text-black/45">
            LIVE
          </small>
        </div>
      </div>

      {/* One column, then sidebar + core, then all three side by side. */}
      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-[minmax(0,1fr)] gap-7 lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_320px] wide:grid-cols-[280px_minmax(0,1fr)_360px]">
        <Sidebar />
        <SkillCore />
        <Detail />
      </div>

      <TechnologyStack />
    </section>
  );
}
