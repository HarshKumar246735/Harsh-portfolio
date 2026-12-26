"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

/* Helpers only appear while they have something to write, so the page is not
   covered in idle cursors. */
const AGENTS = [
  { name: "Layout", color: "#f5c542" },
  { name: "Typeset", color: "#4fd18b" },
  { name: "Copy", color: "#4cc9d8" },
  { name: "Motion", color: "#f27fa5" },
  { name: "QA", color: "#a99bf5" },
  { name: "Scout", color: "#6fb1ff" },
  { name: "Palette", color: "#ff9d5c" },
  { name: "Lint", color: "#f4f4f0" },
  { name: "Pixel", color: "#9be36b", helper: true },
  { name: "Review", color: "#ff8f8f", helper: true },
  { name: "Spacing", color: "#7fe0c3", helper: true },
  { name: "Deploy", color: "#ffd98a", helper: true },
  { name: "Polish", color: "#d6a5ff", helper: true },
  { name: "Access", color: "#9cc8ff", helper: true },
];

/* Every block the cursors build. All text inside a block is written. */
const BLOCKS = "[data-build]";

/* Timing of one block, in milliseconds. Slow enough to watch: the box opens,
   then the text is typed in behind the cursor. */
const DRAW = 380;
const WRITE_AT = 260;
const FADE = 320;
const PER_LETTER = 16;
const SHORTEST = 500;
const LONGEST = 2400;
const MAX_WAIT = 3000; /* with no cursor free by then, a block just fades in */
/* A block is built once this much of the screen is above its top, so the
   building is seen rather than done below the screen. */
const IN_VIEW = "0px 0px -12% 0px";
const AHEAD = 100; /* px around the screen where sections keep animating */

const clamp = (min, max, value) => Math.min(max, Math.max(min, value));
const easeOut = (t) => 1 - (1 - t) ** 3;

/* The server cannot know the preference, so it renders without agents. */
const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
const subscribeMotion = (onChange) => {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const motionAllowed = () => window.matchMedia(MOTION_QUERY).matches;
const motionOnServer = () => false;

/* Text is hidden with the CSS Custom Highlight API: unwritten letters are
   painted transparent. The page's HTML is never touched, so nothing shifts
   while writing. Browsers without it simply fade the block in. */
const canWrite =
  typeof Highlight !== "undefined" &&
  typeof CSS !== "undefined" &&
  Boolean(CSS.highlights);
const EDGE = 5; /* half-faded letters just behind the cursor */

function createWriter(block) {
  /* The photo is never hidden, so its labels are not rewritten either. */
  if (!canWrite || block.dataset.build === "photo") return null;

  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let length = 0;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.data.trim()) continue;
    nodes.push({ node, start: length });
    length += node.data.length;
  }
  if (!length) return null;

  const last = nodes[nodes.length - 1].node;
  const hidden = new Range();
  const edge = new Range();
  const point = new Range();
  let current = -1;

  const locate = (index) => {
    let i = nodes.length - 1;
    while (i > 0 && nodes[i].start > index) i -= 1;
    const { node, start } = nodes[i];
    return [node, Math.min(index - start, node.data.length)];
  };

  const write = (index) => {
    if (index === current) return;
    current = index;
    const at = locate(index);
    hidden.setStart(...at);
    hidden.setEnd(last, last.data.length);
    edge.setStart(...locate(Math.max(0, index - EDGE)));
    edge.setEnd(...at);
  };

  write(0);
  CSS.highlights.get("agent-hidden").add(hidden);
  CSS.highlights.get("agent-edge").add(edge);

  return {
    length,
    write,
    /* Screen position of a letter. Only reads, so it can run before write. */
    position(index) {
      const [node, offset] = locate(Math.min(index, length - 1));
      const from = Math.min(offset, node.data.length - 1);
      point.setStart(node, from);
      point.setEnd(node, from + 1);
      const rect = point.getBoundingClientRect();
      return rect.height ? { x: rect.right, y: rect.bottom - 4 } : null;
    },
    end() {
      CSS.highlights.get("agent-hidden")?.delete(hidden);
      CSS.highlights.get("agent-edge")?.delete(edge);
    },
  };
}

/* Sections below the hero are skipped until they come near the screen (see
   globals.css), so the first paint does not wait for them. Each one is laid
   out once, a section at a time, so the browser knows its real height and
   links such as #contact land in the right place. Animations are paused in
   sections that are off screen. */
function manageSections() {
  const root = document.documentElement;
  const sections = [...document.querySelectorAll("[data-agent-root] section")];
  let waiting = [];
  let current = null;
  let timer = 0;
  let hurry = false;

  const step = () => {
    /* Laying out a section takes a moment, so let the cursors finish. */
    if (!hurry && document.querySelector('[data-agent="active"]')) {
      timer = setTimeout(step, 100);
      return;
    }
    delete current?.dataset.measure;
    current = waiting.shift();
    if (!current) {
      root.classList.remove("hero-first", "full-layout");
      return;
    }
    current.dataset.ready = "";
    current.dataset.measure = "";
    timer = setTimeout(() => requestAnimationFrame(step), 60);
  };
  const start = (delay) => {
    clearTimeout(timer);
    waiting = sections.filter(({ id }) => id !== "home");
    timer = setTimeout(step, delay);
  };
  /* Navigation needs the real positions straight away. Laying out every
     section is slow, so only a jump does it: a #link, or a key that scrolls
     far. Any other click or key is left alone. */
  const JUMP_KEYS = ["End", "PageDown", "Tab"];
  const measureNow = (event) => {
    const jump =
      event.type === "keydown"
        ? JUMP_KEYS.includes(event.key)
        : event.target.closest?.('a[href^="#"]');
    if (!jump) return;
    root.classList.remove("hero-first");
    if (waiting.length) root.classList.add("full-layout");
  };
  /* Scrolling already: whatever is closest to the screen goes first. */
  const onFirstScroll = () => {
    if (!waiting.length) return;
    const distance = new Map(
      waiting.map((el) => [el, Math.abs(el.getBoundingClientRect().top)])
    );
    waiting.sort((a, b) => distance.get(a) - distance.get(b));
    hurry = true;
    clearTimeout(timer);
    step();
  };
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) =>
        target.toggleAttribute("data-away", !isIntersecting)
      ),
    { rootMargin: `${AHEAD}px 0px` }
  );
  sections.forEach((section) => observer.observe(section));
  const onResize = () => start(300);

  start(900);
  window.addEventListener("pointerdown", measureNow, true);
  window.addEventListener("keydown", measureNow, true);
  window.addEventListener("resize", onResize);
  window.addEventListener("scroll", onFirstScroll, { once: true, passive: true });

  return () => {
    clearTimeout(timer);
    observer.disconnect();
    waiting = [];
    delete current?.dataset.measure;
    window.removeEventListener("pointerdown", measureNow, true);
    window.removeEventListener("keydown", measureNow, true);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("scroll", onFirstScroll);
  };
}

function startAgents(layer) {
  const root = document.querySelector("[data-agent-root]");
  const blocks = [...root.querySelectorAll(BLOCKS)];
  const small = window.innerWidth < 768;
  let regulars = small ? 4 : 8;
  let helpers = small ? 3 : 6;
  let queue = [];

  if (canWrite) {
    CSS.highlights.set("agent-hidden", new Highlight());
    CSS.highlights.set("agent-edge", new Highlight());
  }

  const agents = [...layer.children]
    .filter((el) => ("helper" in el.dataset ? helpers-- : regulars--) > 0)
    .map((el) => ({
      cursor: el.querySelector("[data-part=cursor]"),
      box: el.querySelector("[data-part=box]"),
      tag: el.querySelector("[data-part=tag]"),
      name: el.dataset.name,
      helper: "helper" in el.dataset,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      wandering: false,
      job: null,
    }));

  const moveCursor = ({ cursor, x, y }) => {
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  /* Idle cursors drift with a CSS transition, which costs the page nothing. */
  const wander = (agent) => {
    agent.wandering = true;
    agent.x = (0.05 + Math.random() * 0.8) * window.innerWidth;
    agent.y = (0.15 + Math.random() * 0.7) * window.innerHeight;
    agent.cursor.style.transition = `transform ${3 + Math.random() * 3}s ease-in-out`;
    moveCursor(agent);
  };
  const wanderOn = ({ target }) => {
    const agent = agents.find((item) => item.cursor === target);
    if (agent?.wandering) wander(agent);
  };
  /* Where a wandering cursor is right now, not where it is heading. */
  const locate = (agent) => {
    if (!agent.wandering) return;
    const { e, f } = new DOMMatrix(getComputedStyle(agent.cursor).transform);
    agent.x = e;
    agent.y = f;
  };

  const begin = (agent, block, rect) => {
    const writer = createWriter(block);
    const length = writer?.length ?? 0;
    if (agent.helper) {
      agent.x = rect.left;
      agent.y = rect.top;
    }
    agent.wandering = false;
    agent.cursor.style.transition = "none";
    moveCursor(agent);
    agent.job = {
      block,
      writer,
      length,
      clock: 0,
      time: clamp(SHORTEST, LONGEST, length * PER_LETTER),
    };
    agent.tag.textContent = `${agent.name} · ${length ? "writing" : "placing"}`;
    agent.cursor.dataset.working = "";
    block.dataset.agent = "active";
  };

  const release = (agent) => {
    agent.job.writer?.end();
    agent.job.block.dataset.agent = "done";
    agent.job = null;
    agent.box.style.visibility = "hidden";
    delete agent.cursor.dataset.working;
  };

  /* Hands waiting blocks to the nearest free cursors. */
  const assign = (rects, now) => {
    const free = agents.filter((agent) => !agent.job);
    queue = queue.filter(({ block, since }, i) => {
      const rect = rects[i];
      /* Anything already scrolled past is simply shown. */
      if (rect.bottom <= 0) {
        block.dataset.agent = "done";
        return false;
      }
      if (!free.length) {
        if (now - since < MAX_WAIT) return true;
        block.dataset.agent = "shown";
        return false;
      }
      const distance = (agent) =>
        agent.helper ? Infinity : Math.hypot(agent.x - rect.left, agent.y - rect.top);
      const nearest = free.reduce((a, b) => (distance(b) < distance(a) ? b : a));
      free.splice(free.indexOf(nearest), 1);
      begin(nearest, block, rect);
      return false;
    });
  };

  /* One loop for everything: measure first, then draw, so the browser lays
     the page out at most once per frame. It follows real time, so a slow
     computer drops frames but does not write more slowly, and it stops when
     there is nothing left to write. */
  let last = 0;
  let frame = 0;
  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const tick = (now) => {
    const delta = clamp(0, 100, now - last);
    last = now;

    const { innerWidth, innerHeight } = window;
    const waiting = queue.map(({ block }) => block.getBoundingClientRect());
    if (waiting.length) agents.forEach(locate);
    const views = agents.map(({ job }) => {
      if (!job) return null;
      const rect = job.block.getBoundingClientRect();
      /* Scrolled back above it: the work waits until it is seen again.
         Scrolled past it: it is finished at once. */
      if (rect.top < innerHeight) job.clock += delta;
      const gone = rect.bottom < 0;
      const written = clamp(0, 1, (job.clock - WRITE_AT) / job.time);
      const fade = clamp(0, 1, (job.clock - WRITE_AT - job.time) / FADE);
      /* Typed at an even pace, like someone at a keyboard. */
      const index = Math.round(job.length * written);
      return {
        rect,
        index,
        fade,
        over: gone || fade === 1,
        letter: index > 0 ? job.writer.position(index) : null,
      };
    });

    agents.forEach((agent, i) => {
      const view = views[i];
      if (view?.over) release(agent);
      if (!agent.job) return;

      const { rect, index, fade, letter } = view;
      const draw = easeOut(clamp(0, 1, agent.job.clock / DRAW));
      const width = rect.width * draw;
      const height = rect.height * draw;
      const { style } = agent.box;
      agent.job.writer?.write(index);
      style.visibility = "visible";
      style.opacity = 1 - fade;
      style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
      style.width = `${width}px`;
      style.height = `${height}px`;
      agent.tag.toggleAttribute("data-inside", rect.top < 24);

      const goalX = letter ? letter.x : rect.left + width;
      const goalY = letter ? letter.y : rect.top + height;
      const follow = 1 - Math.exp(-delta / 45);
      agent.x += (Math.min(goalX, innerWidth - 90) - agent.x) * follow;
      agent.y += (Math.min(goalY, innerHeight - 40) - agent.y) * follow;
      moveCursor(agent);
    });

    if (waiting.length) assign(waiting, now);
    agents.forEach((agent) => {
      if (!agent.job && !agent.helper && !agent.wandering) wander(agent);
    });

    const busy = queue.length > 0 || agents.some((agent) => agent.job);
    frame = busy ? requestAnimationFrame(tick) : 0;
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const since = performance.now();
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (target.dataset.agent === "pending") queue.push({ block: target, since });
      });
      if (queue.length) wake();
    },
    { rootMargin: IN_VIEW }
  );

  /* Keyboard users must never land on something that is still hidden. */
  const showFocused = (event) => {
    const block = event.target.closest("[data-agent]");
    if (!block || block.dataset.agent === "done") return;
    const agent = agents.find((item) => item.job?.block === block);
    queue = queue.filter((item) => item.block !== block);
    if (agent) release(agent);
    else block.dataset.agent = "done";
  };

  blocks.forEach((block) => {
    block.dataset.agent = "pending";
    observer.observe(block);
  });
  document.documentElement.classList.remove("agents-boot");
  agents.forEach((agent) => {
    agent.cursor.style.visibility = "visible";
    agent.cursor.style.transition = "none";
    moveCursor(agent);
  });
  layer.addEventListener("transitionend", wanderOn);
  wake();
  root.addEventListener("focusin", showFocused);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    layer.removeEventListener("transitionend", wanderOn);
    root.removeEventListener("focusin", showFocused);
    agents.forEach((agent) => {
      if (agent.job) release(agent);
      agent.cursor.style.visibility = "hidden";
    });
    blocks.forEach((block) => {
      block.dataset.agent = "done";
    });
    if (canWrite) {
      CSS.highlights.delete("agent-hidden");
      CSS.highlights.delete("agent-edge");
    }
  };
}

const HANDLES = [
  "-top-1 -left-1",
  "-top-1 -right-1",
  "-bottom-1 -left-1",
  "-bottom-1 -right-1",
];

export default function AgentLayer() {
  const layerRef = useRef(null);
  const enabled = useSyncExternalStore(
    subscribeMotion,
    motionAllowed,
    motionOnServer
  );
  const [running, setRunning] = useState(true);

  /* Layout effect: blocks are marked as pending before the next paint. */
  useLayoutEffect(() => {
    if (!enabled || !running) return;
    return startAgents(layerRef.current);
  }, [enabled, running]);

  useEffect(() => manageSections(), []);

  if (!enabled) return null;

  const label = running ? "Stop agents" : "Replay build";

  return (
    <>
      {/* Below the navbar and mobile menu. */}
      <div
        ref={layerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-80 overflow-hidden text-left font-mono text-[11px] leading-[1.4] font-semibold contain-strict print:hidden"
      >
        {AGENTS.map(({ name, color, helper }) => (
          <div
            key={name}
            data-name={name}
            data-helper={helper ? "" : undefined}
            style={{ "--agent": color, "--idle": helper ? 0 : 0.4 }}
          >
            <div
              data-part="box"
              className="invisible absolute top-0 left-0 border border-[#2f7df6] bg-[#2f7df6]/8 will-change-transform"
            >
              {/* With no room above the box, the label goes inside it. */}
              <span
                data-part="tag"
                className="absolute bottom-full -left-px bg-[#2f7df6] px-[7px] py-0.5 whitespace-nowrap text-white data-inside:top-0 data-inside:bottom-auto"
              />
              {HANDLES.map((position) => (
                <i
                  key={position}
                  className={`absolute size-[7px] border border-[#2f7df6] bg-white ${position}`}
                />
              ))}
            </div>
            {/* Idle cursors step back so they do not compete with the text. */}
            <div
              data-part="cursor"
              className="group invisible absolute top-0 left-0 will-change-transform"
            >
              <svg
                width="16"
                height="18"
                viewBox="0 0 16 18"
                className="block fill-(--agent) stroke-[#1d1d1d] opacity-(--idle) transition-opacity duration-250 group-data-working:opacity-100"
              >
                <path d="M1 1l13 7-6 1.6L5 16z" />
              </svg>
              <span className="-mt-[3px] ml-[13px] block w-max rounded-md bg-(--agent) px-[9px] py-[3px] text-[#1d1d1d] opacity-(--idle) transition-opacity duration-250 group-data-working:opacity-100">
                {name}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Phones get just the dot, so it does not cover the buttons. On larger
          screens it sits clear of the "Back to top" link. */}
      <button
        type="button"
        aria-label={label}
        onClick={() => setRunning(!running)}
        className="fixed right-2 bottom-3 z-85 flex size-10 items-center justify-center gap-2 rounded-full bg-[#1d1d1d] text-xs leading-[1.4] font-semibold text-white md:right-[18px] md:bottom-[100px] md:h-auto md:w-auto md:px-[15px] md:py-[9px] print:hidden"
      >
        <span
          className={`size-2.5 rounded-full md:size-[7px] ${running ? "bg-leaf" : "bg-[#888]"}`}
        />
        <span className="hidden md:inline">{label}</span>
      </button>
    </>
  );
}
