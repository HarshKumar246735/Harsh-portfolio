"use client";

import { useEffect, useState } from "react";
import { LINKS, NAV_ITEMS } from "@/shared/data/portfolio";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* The active section is the one crossing the middle of the screen. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) setActiveId(target.id);
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document
      .querySelectorAll("section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* While the menu is open: Escape closes it and the page does not scroll.
     It also closes when the screen grows to the size of the desktop nav. */
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onKey = (event) => event.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 48rem)");
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const bar = "h-0.5 w-5 bg-[#222] transition duration-300";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-100 flex items-center justify-between px-5 transition-[height,background-color,box-shadow] duration-300 md:px-[3.5vw] ${
          scrolled
            ? "h-[70px] bg-paper/94 shadow-[0_10px_35px_rgba(0,0,0,0.07)] md:h-[82px]"
            : "h-[75px] md:h-[118px]"
        }`}
      >
        <a
          data-build
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-3.5"
        >
          <span className="flex size-11 items-center justify-center rounded-full border border-leaf text-sm lg:size-[54px] lg:text-lg">
            HK
          </span>
          <span className="text-[17px] tracking-[-1px] lg:text-[23px]">
            <strong className="font-extrabold">HARSH</strong> KUMAR
          </span>
        </a>

        <nav
          data-build
          aria-label="Main"
          className="hidden items-center gap-5 md:flex xl:gap-[38px]"
        >
          {NAV_ITEMS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeId === id ? "true" : undefined}
              className="relative text-sm font-medium text-[#222] transition duration-300 after:absolute after:-bottom-3.5 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-lime after:opacity-0 hover:text-leaf aria-[current]:text-leaf aria-[current]:after:opacity-100 xl:text-base"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          data-build
          href={LINKS.resume}
          download
          className="hidden items-center gap-4 rounded-full border border-leaf bg-paper/75 px-5 py-2.5 text-sm transition duration-300 hover:bg-lime lg:flex xl:gap-[35px] xl:px-[25px] xl:py-3.5 xl:text-base"
        >
          Download Resume
          <span className="text-xl xl:text-[28px]">↓</span>
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex size-12 flex-col items-center justify-center gap-[5px] rounded-full border border-black/18 bg-white/25 md:hidden"
        >
          <span className={`${bar} ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`${bar} ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`${bar} ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </header>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`fixed inset-x-0 top-0 z-90 flex h-dvh flex-col gap-2 overflow-y-auto bg-paper/97 px-[22px] pt-24 pb-10 backdrop-blur-[25px] transition-[opacity,translate,visibility] duration-350 sm:px-[30px] md:hidden ${
          menuOpen ? "visible opacity-100" : "invisible -translate-y-5 opacity-0"
        }`}
      >
        {NAV_ITEMS.map(({ id, label }, index) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={closeMenu}
            className="flex items-center gap-5 border-b border-black/10 px-[5px] py-4 text-2xl font-bold tracking-[-1px] text-[#222] hover:text-leaf sm:text-[28px]"
          >
            <span className="w-[30px] text-[11px] tracking-[1px] text-leaf">
              0{index + 1}
            </span>
            {label}
          </a>
        ))}
        <a
          href={LINKS.resume}
          download
          onClick={closeMenu}
          className="mt-5 w-fit rounded-[10px] bg-lime px-[22px] py-[15px] text-[15px] font-bold text-[#222]"
        >
          Download Resume ↗
        </a>
      </nav>
    </>
  );
}
