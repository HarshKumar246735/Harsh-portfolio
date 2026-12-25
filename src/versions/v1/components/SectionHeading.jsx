export default function SectionHeading({ number, children }) {
  return (
    <div
      data-build
      className="relative mb-10 flex items-center gap-3.5 after:h-0.5 after:w-7.5 after:flex-none after:origin-left after:scale-x-150 after:bg-leaf after:transition-transform after:duration-800 data-[agent=active]:after:scale-x-100 data-[agent=pending]:after:scale-x-100 md:mb-[70px] md:gap-5 md:after:ml-2.5 md:after:w-[70px]"
    >
      <span className="text-[15px] font-bold text-leaf">{number}</span>
      <h2 className="min-w-0 text-[clamp(30px,9vw,42px)] leading-[1.15] font-medium tracking-[-2px] md:text-[55px] md:tracking-[-3px]">
        {children}
      </h2>
    </div>
  );
}
