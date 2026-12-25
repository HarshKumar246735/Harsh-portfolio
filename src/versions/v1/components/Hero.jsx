import Image from "next/image";
import HeroOrbs from "@/versions/v1/components/HeroOrbs";
import { LINKS } from "@/shared/data/portfolio";

const BUTTON =
  "group flex w-full items-center justify-between rounded-[10px] px-[27px] py-[18px] text-base font-semibold transition duration-300 sm:w-auto sm:min-w-[210px]";
const ARROW =
  "transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1";

const SOCIALS = [
  { label: "GitHub", text: "GitHub", href: LINKS.github },
  { label: "LinkedIn", text: "in", href: LINKS.linkedin },
  { label: "Email", text: "✉", href: LINKS.email },
];

const TECH_CARDS = [
  { icon: "⚛", name: "React", position: "top-[37%] right-[2%] xl:top-1/4 xl:right-[7%]" },
  { icon: "JS", name: "JavaScript", position: "top-[53%] right-[3%] [animation-delay:1s] xl:top-[48%]" },
  { icon: "⌘", name: "Full Stack", position: "top-[70%] right-[8%] [animation-delay:2s]" },
];

export default function Hero() {
  return (
    /* Below lg the photo is a banner and the name is written over it; from lg
       up it fills the right half. */
    <section
      id="home"
      className="relative w-full overflow-hidden [--photo-height:clamp(460px,130vw,700px)] [--photo-top:75px] md:[--photo-top:118px] lg:flex lg:min-h-[calc(100vh-82px)] lg:items-center"
    >
      <div
        aria-hidden="true"
        className="absolute top-[180px] left-[5%] size-[70px] bg-[radial-gradient(#777_2px,transparent_2px)] bg-size-[20px_20px] opacity-50"
      />
      <HeroOrbs />

      <div className="relative z-10 flex flex-col px-5 pt-[calc(var(--photo-top)+var(--photo-height)*0.4)] pb-10 sm:px-[6vw] lg:min-h-[calc(100vh-118px)] lg:w-[52%] lg:justify-center lg:pt-[100px] lg:pr-0 lg:pb-10 lg:pl-[7%]">
        <div
          data-build
          className="mb-4 flex w-fit items-center gap-3 rounded-[40px] border border-black/25 bg-[#f5f3ee]/85 px-6 py-[13px] text-[17px] backdrop-blur-sm lg:mb-10 lg:bg-white/20"
        >
          <span>👋</span> Hi, I&apos;m
        </div>

        <h1
          data-build
          className="mb-[calc(var(--photo-height)*0.16)] text-[clamp(56px,15vw,120px)] leading-[0.88] font-black tracking-[-4px] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] lg:mt-8 lg:mb-[35px] lg:text-[clamp(72px,8vw,120px)] lg:tracking-[-7px] lg:text-heading lg:[text-shadow:none]"
        >
          Harsh
          <span className="block text-lime lg:text-leaf lg:[text-shadow:8px_10px_25px_rgba(60,80,20,0.13)]">
            Kumar
          </span>
        </h1>

        <div
          data-build
          className="mb-[30px] flex flex-wrap items-center gap-x-3 gap-y-1 text-[19px] lg:text-[21px] xl:gap-x-[25px] xl:text-[27px]"
        >
          <strong className="text-leaf">React Developer</strong>
          <i className="hidden h-[25px] w-0.5 bg-[#222] sm:block xl:h-[38px]" />
          <span>Full Stack Developer</span>
        </div>

        <p
          data-build
          className="mx-auto mb-[38px] max-w-[650px] text-[15px] leading-[1.8] text-[#555] md:text-[17px]"
        >
          I build modern, responsive and user-friendly web applications using
          React, JavaScript, Node.js and modern web technologies.
        </p>

        <div data-build className="flex flex-col gap-[18px] sm:flex-row lg:flex-wrap">
          <a
            href="#projects"
            className={`${BUTTON} bg-lime shadow-[0_15px_35px_rgba(100,140,40,0.2)] hover:-translate-y-1`}
          >
            View My Work
            <span className={ARROW}>↗</span>
          </a>
          <a
            href="#contact"
            className={`${BUTTON} border border-black/35 bg-white/15 hover:bg-white/50`}
          >
            Contact Me
            <span className={ARROW}>□</span>
          </a>
        </div>

        <div data-build className="mt-[45px] flex gap-[15px]">
          {SOCIALS.map(({ label, text, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              className="flex size-[52px] items-center justify-center rounded-full border border-black/22 text-[13px] font-semibold transition duration-300 hover:-translate-y-[5px] hover:bg-lime"
            >
              {text}
            </a>
          ))}
        </div>
      </div>

      <div
        data-build="photo"
        className="absolute inset-x-0 top-(--photo-top) z-1 h-(--photo-height) overflow-hidden mask-[linear-gradient(to_bottom,#000_70%,transparent_90%)] lg:top-0 lg:right-0 lg:left-auto lg:z-2 lg:h-full lg:w-[55%] lg:mask-none xl:w-1/2"
      >
        {/* 6px taller than its frame, so floating never shows an edge. */}
        <div className="relative h-full lg:h-[calc(100%+6px)] lg:animate-hero-image">
          <Image
            src="/profile.webp"
            alt="Harsh Kumar"
            fill
            preload
            fetchPriority="high"
            /* The 3:2 photo is cropped to its height, so it is drawn wider
               than the space it fills. */
            sizes="(min-width: 64rem) max(55vw, 150vh), (min-width: 34rem) 1050px, 195vw"
            className="object-cover object-[70%_top] lg:object-[60%_top] xl:object-top"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 z-3 hidden bg-linear-to-r from-paper to-transparent to-35% lg:block" />
        {TECH_CARDS.map(({ icon, name, position }) => (
          <div
            key={name}
            className={`absolute z-5 hidden animate-float-card items-center gap-[18px] rounded-2xl border border-black/15 bg-[#f5f3ee]/92 px-5 py-3.5 text-[15px] font-semibold shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-[6px] lg:flex ${position}`}
          >
            <span className="font-extrabold text-leaf">{icon}</span>
            {name}
          </div>
        ))}
      </div>

      {/* Fades the photo into the page behind the text. */}
      <div className="pointer-events-none absolute inset-0 z-2 hidden bg-[linear-gradient(to_right,rgba(235,233,225,1)_0%,rgba(235,233,225,0.95)_25%,rgba(235,233,225,0.55)_48%,rgba(235,233,225,0.05)_70%,rgba(235,233,225,0)_100%)] lg:block" />

      <div
        data-build
        className="absolute bottom-[30px] left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] tracking-[4px] text-[#777] lg:flex"
      >
        <div className="relative h-[53px] w-[35px] rounded-[20px] border border-[#777] after:absolute after:top-2.5 after:left-1/2 after:h-[9px] after:w-1 after:-translate-x-1/2 after:rounded-[5px] after:bg-leaf" />
        <span>SCROLL DOWN</span>
      </div>
    </section>
  );
}
