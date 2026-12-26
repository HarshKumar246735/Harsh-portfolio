/* Phones: the nodes form a two-column grid with the core in the middle.
   From md up they are placed around the core and joined by lines. */

const NODES = [
  {
    title: "PROGRAMMING",
    icon: "🐍",
    lines: ["JavaScript · Python", "SQL"],
    status: "ACTIVE",
    position: "md:top-[45px] md:left-5 wide:left-[50px]",
  },
  {
    title: "FRONTEND",
    icon: "⚛",
    lines: ["HTML5 · CSS3", "React.js · Redux"],
    status: "ACTIVE",
    position: "md:top-[45px] md:right-5 wide:right-[50px]",
  },
  {
    title: "BACKEND",
    icon: "⬡",
    lines: ["Node.js · Express.js", "REST APIs · Socket.IO"],
    status: "RUNNING",
    position: "md:top-[275px] md:left-2",
  },
  {
    title: "DATABASES",
    icon: "◉",
    lines: ["MongoDB · MySQL", "PostgreSQL · Redis"],
    status: "CONNECTED",
    position: "md:top-[275px] md:right-2",
  },
  {
    title: "CORE CS",
    icon: "🧠",
    lines: ["DSA · OOPS · DBMS", "Operating Systems"],
    status: "READY",
    position: "order-2 md:bottom-[75px] md:left-10 wide:left-20",
    glow: "shadow-[0_0_20px_rgba(180,80,255,0.25)]",
  },
  {
    title: "TOOLS & IDEs",
    icon: "⌘",
    lines: ["VS Code · Git · GitHub", "Postman · Swagger UI"],
    status: "ACTIVE",
    position: "order-2 md:right-10 md:bottom-[75px] wide:right-20",
    glow: "shadow-[0_0_20px_rgba(255,130,50,0.2)]",
  },
];

const CONNECTIONS = [
  { line: "top-[200px] left-[170px] w-[170px] rotate-35", packet: "[animation-delay:-1.4s]" },
  { line: "top-[200px] right-[170px] w-[170px] -rotate-35", packet: "[animation-delay:-0.8s]" },
  { line: "top-[375px] left-[150px] w-[170px]", packet: "[animation-delay:-0.3s]" },
  { line: "top-[375px] right-[150px] w-[170px]", packet: "[animation-delay:-1.4s]" },
  { line: "bottom-[205px] left-[180px] w-[180px] -rotate-35", packet: "[animation-delay:-0.8s]" },
  { line: "right-[180px] bottom-[205px] w-[180px] rotate-35", packet: "[animation-delay:-0.3s]" },
];

const ORBIT =
  "absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-grass/20 md:block";
const PLATFORM_RING =
  "absolute left-1/2 -translate-x-1/2 rounded-[50%] border border-mint/35";

function Node({ title, icon, lines, status, position, glow }) {
  return (
    <div
      className={`group relative z-5 min-w-0 rounded-xl border border-black/10 bg-white/62 px-1.5 py-3 shadow-[0_15px_35px_rgba(0,0,0,0.07)] backdrop-blur-[12px] transition-transform duration-300 hover:scale-105 md:absolute md:w-[150px] md:px-0 md:py-1.5 ${position}`}
    >
      <div className="mb-1 text-[13px] font-bold tracking-[0.4px] text-[#222] sm:text-sm">
        {title}
      </div>
      <div
        className={`mx-auto flex size-[82px] animate-node items-center justify-center rounded-full border border-grass/30 bg-grass/8 text-[35px] text-leaf transition-shadow group-hover:shadow-[0_0_30px_rgba(67,255,145,0.6),inset_0_0_30px_rgba(67,255,145,0.2)] ${
          glow ?? "shadow-[0_0_20px_rgba(60,255,140,0.2),inset_0_0_20px_rgba(60,255,140,0.1)]"
        }`}
      >
        <span className="drop-shadow-[0_0_8px_rgba(67,255,145,0.6)]">{icon}</span>
      </div>
      <p className="mt-[9px] text-[11px] leading-[1.7] text-muted">
        {lines[0]}
        <br />
        {lines[1]}
      </p>
      <div className="mt-1 text-[10px] font-extrabold tracking-[1.5px] text-leaf opacity-80">
        <span className="mr-[5px] inline-block size-[5px] animate-blink rounded-full bg-mint align-middle shadow-[0_0_8px_var(--color-mint)]" />
        {status}
      </div>
    </div>
  );
}

function Core() {
  return (
    <div className="relative z-8 order-1 col-span-2 my-[30px] size-[220px] justify-self-center md:absolute md:top-1/2 md:left-1/2 md:my-0 md:-translate-x-1/2 md:-translate-y-1/2">
      <div className="relative flex size-full animate-float-core flex-col items-center justify-center rounded-full border border-grass/28 bg-[radial-gradient(circle,rgba(126,190,38,0.22)_0%,rgba(255,255,255,0.85)_42%,rgba(255,255,255,0.55)_70%,transparent_72%)] shadow-[0_0_30px_rgba(126,190,38,0.16),0_20px_60px_rgba(0,0,0,0.08),inset_0_0_40px_rgba(126,190,38,0.08)]">
        <div className="absolute inset-3 rounded-full border border-mint/18" />
        <div className="absolute -inset-[15px] animate-ring-out rounded-full border border-mint/15" />
        <div className="absolute inset-0 animate-scanner before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-linear-to-r before:from-transparent before:via-mint before:to-transparent before:blur-[1px]" />
        <div className="relative font-mono text-[34px] leading-[26px] font-extrabold text-leaf [text-shadow:0_0_15px_rgba(67,255,145,0.8)]">
          {"</>"}
        </div>
        <h3 className="relative mt-2 mb-[5px] text-xl leading-[1.1] tracking-[1px] text-[#171717]">
          DEVELOPER
          <br />
          CORE
        </h3>
        <p className="relative text-[11px] leading-[1.6] text-muted">
          BUILDING IDEAS
          <br />
          SOLVING PROBLEMS
        </p>
        <div className="relative mt-2 animate-glow rounded-[10px] border border-grass/25 bg-grass/8 px-2 py-1 text-[10px] leading-normal tracking-[1px] text-leaf">
          ● PROCESSING
        </div>
      </div>
    </div>
  );
}

export default function SkillCore() {
  return (
    <div
      data-build
      className="relative grid grid-cols-2 gap-3.5 overflow-hidden rounded-[30px] border border-black/5 bg-white/20 p-3.5 md:block md:min-h-[780px] md:p-0 lg:bg-white/12"
    >
      <div aria-hidden="true" className="hidden md:block">
        {CONNECTIONS.map(({ line, packet }) => (
          <div
            key={line}
            className={`absolute z-1 h-px origin-left bg-linear-to-r from-transparent via-grass/45 to-transparent ${line}`}
          >
            <span
              className={`absolute -top-[3px] left-0 h-[7px] w-full animate-packet before:absolute before:left-0 before:size-[7px] before:rounded-full before:bg-leaf before:shadow-[0_0_8px_rgba(126,190,38,0.7),0_0_18px_rgba(126,190,38,0.35)] ${packet}`}
            />
          </div>
        ))}
      </div>
      <div className={`${ORBIT} size-[430px] animate-[spin_20s_linear_infinite]`} />
      <div className={`${ORBIT} size-[300px] animate-[spin_15s_linear_infinite_reverse]`} />

      {NODES.map((node) => (
        <Node key={node.title} {...node} />
      ))}
      <Core />

      <div
        aria-hidden="true"
        className="absolute bottom-[70px] left-1/2 hidden h-[70px] w-[220px] -translate-x-1/2 rounded-[50%] border border-mint/50 shadow-[0_0_30px_rgba(67,255,145,0.18),inset_0_0_20px_rgba(67,255,145,0.12)] md:block"
      >
        <span className={`${PLATFORM_RING} top-4 h-[35px] w-[150px]`} />
        <span className={`${PLATFORM_RING} top-[23px] h-[22px] w-[90px]`} />
        <span className={`${PLATFORM_RING} top-[30px] h-2 w-[35px] bg-mint/20 shadow-[0_0_15px_var(--color-mint)]`} />
      </div>

      <div className="absolute bottom-[42px] left-1/2 hidden w-[70%] -translate-x-1/2 items-center gap-[9px] text-[10px] tracking-[1.5px] text-black/50 md:flex">
        <span className="size-[5px] shrink-0 animate-blink rounded-full bg-mint shadow-[0_0_10px_var(--color-mint)]" />
        <span>LIVE ACTIVITY</span>
        <span className="h-px flex-1 bg-linear-to-r from-grass/40 to-transparent" />
        <strong className="whitespace-nowrap text-leaf">6 MODULES ACTIVE</strong>
      </div>

      <div className="order-3 col-span-2 flex items-center justify-between bg-[#00140c]/45 px-[18px] py-2 text-[10px] tracking-[0.5px] whitespace-nowrap text-white/85 [clip-path:polygon(0_0,96%_0,100%_50%,96%_100%,0_100%,4%_50%)] sm:tracking-[2px] md:absolute md:bottom-0 md:left-1/2 md:w-[62%] md:-translate-x-1/2 lg:tracking-[3px]">
        <span>‹</span>
        ALWAYS LEARNING • ALWAYS BUILDING
        <span>›</span>
      </div>
    </div>
  );
}
