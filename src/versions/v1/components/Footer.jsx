export default function Footer() {
  return (
    <footer className="flex min-h-[100px] flex-col items-center justify-between gap-5 border-t border-black/12 px-5 py-[30px] text-xs text-muted md:flex-row md:gap-[30px] md:px-[7%] md:py-[25px]">
      <div data-build className="flex items-center gap-[13px]">
        <div className="flex size-[43px] items-center justify-center rounded-full border border-leaf text-xs font-extrabold text-[#222]">
          HK
        </div>
        <div className="flex flex-col gap-1 leading-normal">
          <strong className="text-[13px] text-[#222]">HARSH KUMAR</strong>
          <span className="text-[11px] text-[#777]">React · Full Stack Developer</span>
        </div>
      </div>
      <div data-build>© 2026 Harsh Kumar. All rights reserved.</div>
      <a
        data-build
        href="#home"
        className="py-1 font-bold text-[#668d2b] transition duration-300 hover:-translate-y-[3px]"
      >
        Back to top ↑
      </a>
    </footer>
  );
}
