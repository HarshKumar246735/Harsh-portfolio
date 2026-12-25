import { Fragment } from "react";
import SectionHeading from "@/versions/v1/components/SectionHeading";
import { FULL_STACK, STACK_FLOW } from "@/shared/data/portfolio";

export default function FullStack() {
  return (
    <section
      id="fullstack"
      className="relative overflow-hidden px-5 py-[90px] sm:px-[7%] md:min-h-screen md:py-[130px]"
    >
      <SectionHeading number="03">Full Stack Development</SectionHeading>

      <p
        data-build
        className="mb-[55px] max-w-[700px] text-base leading-[1.7] text-muted sm:text-lg"
      >
        I build complete web applications from responsive frontends to scalable
        backends, databases and deployment.
      </p>

      <div className="grid w-full gap-[18px] sm:gap-[25px] lg:grid-cols-2">
        {FULL_STACK.map(({ icon, title, text, tags }, index) => (
          <div
            key={title}
            data-build
            className="relative overflow-hidden rounded-3xl border border-black/10 bg-white/32 p-[25px] shadow-[0_18px_45px_rgba(0,0,0,0.05)] backdrop-blur-[10px] transition duration-350 before:pointer-events-none before:absolute before:-top-[90px] before:-right-[70px] before:size-[180px] before:rounded-full before:bg-[radial-gradient(circle,rgba(190,240,110,0.35),transparent_70%)] hover:-translate-y-2 hover:border-leaf hover:shadow-[0_28px_60px_rgba(0,0,0,0.09)] sm:p-8 lg:min-h-[300px]"
          >
            <div className="mb-[25px] flex items-center justify-between">
              <span className="text-[13px] font-extrabold text-leaf">0{index + 1}</span>
              <span className="flex size-[42px] items-center justify-center rounded-full border border-leaf/35 bg-[#dcffaa]/18 font-mono text-lg font-extrabold text-leaf">
                {icon}
              </span>
            </div>
            <h3 className="mb-3.5 text-[23px] leading-tight tracking-[-0.8px] sm:text-[27px]">
              {title}
            </h3>
            <p className="mx-auto mb-[25px] max-w-[600px] text-[15px] leading-[1.7] text-muted">
              {text}
            </p>
            <div className="flex flex-wrap gap-[9px]">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[20px] border border-black/8 bg-white/65 px-[13px] py-1 text-xs leading-[23px] font-semibold text-[#4d4d4d] transition duration-250 hover:-translate-y-0.5 hover:border-leaf hover:bg-lime hover:text-[#222] sm:py-2"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        data-build
        className="mt-[45px] flex w-full flex-col items-center justify-center gap-[18px] rounded-[25px] border border-black/10 bg-white/25 p-[25px] md:mt-[70px] md:flex-row md:gap-3 md:px-5 md:py-[30px] lg:gap-[25px] lg:px-[35px]"
      >
        {STACK_FLOW.map(({ name, detail }, index) => (
          <Fragment key={name}>
            {index > 0 && (
              <div
                aria-hidden="true"
                className="relative h-[25px] w-px shrink-0 bg-leaf/50 after:absolute after:top-3 after:-left-[7px] after:text-[15px] after:text-leaf after:content-['↓'] md:h-px md:w-[30px] md:after:-top-[13px] md:after:-right-[5px] md:after:left-auto md:after:content-['→'] lg:w-[55px]"
              />
            )}
            <div className="flex min-w-0 flex-col gap-[5px] md:flex-1 lg:min-w-[130px] lg:flex-none">
              <span className="text-xs font-extrabold text-leaf">0{index + 1}</span>
              <strong className="text-[17px]">{name}</strong>
              <small className="text-xs text-[#777]">{detail}</small>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
