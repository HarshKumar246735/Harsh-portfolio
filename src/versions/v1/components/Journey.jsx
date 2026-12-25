import SectionHeading from "@/versions/v1/components/SectionHeading";
import { EDUCATION, JOB } from "@/shared/data/portfolio";

const LABEL = "mb-[35px] text-xs font-extrabold tracking-[2px] text-moss";

export default function Journey() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden px-5 py-[90px] sm:px-[7%] md:min-h-screen md:py-[130px]"
    >
      <SectionHeading number="04">Journey</SectionHeading>

      <div className="grid max-w-[1150px] gap-[50px] lg:grid-cols-2 xl:gap-20">
        <div>
          <div data-build className={LABEL}>
            EDUCATION
          </div>
          <div className="relative pl-[30px] before:absolute before:inset-y-2.5 before:left-[5px] before:w-px before:bg-linear-to-b before:from-leaf before:to-leaf/10">
            {EDUCATION.map(({ year, title, subtitle, text }) => (
              <div key={year} data-build className="relative mb-[30px]">
                <div className="absolute top-[25px] -left-[30px] size-[11px] rounded-full border-3 border-leaf bg-lime shadow-[0_0_0_6px_rgba(136,184,61,0.08),0_0_20px_rgba(136,184,61,0.35)]" />
                <div className="rounded-[25px] border border-black/12 bg-white/28 p-[25px] shadow-[15px_20px_50px_rgba(0,0,0,0.05)] transition duration-400 hover:translate-x-2 hover:bg-white/45 hover:shadow-[20px_25px_60px_rgba(0,0,0,0.09)] sm:p-[30px]">
                  <span className="mb-[18px] inline-block text-[13px] font-extrabold text-moss">
                    {year}
                  </span>
                  <h3 className="mb-2 text-[23px] leading-tight tracking-[-0.5px]">
                    {title}
                  </h3>
                  <h4 className="mb-[18px] text-sm text-moss">{subtitle}</h4>
                  <p className="text-sm leading-[1.7] text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div data-build className={LABEL}>
            EXPERIENCE
          </div>
          <div
            data-build
            className="relative overflow-hidden rounded-[30px] border border-black/12 bg-[linear-gradient(145deg,rgba(255,255,255,0.55),rgba(255,255,255,0.20))] p-[25px] shadow-[20px_30px_70px_rgba(0,0,0,0.07)] transition duration-450 before:absolute before:-top-[100px] before:-right-[100px] before:size-[280px] before:rounded-full before:bg-lime before:opacity-28 before:blur-[50px] hover:-translate-y-2.5 hover:shadow-[25px_40px_85px_rgba(0,0,0,0.12)] sm:p-10 lg:min-h-[420px]"
          >
            <div className="relative mb-[30px] flex size-[65px] items-center justify-center rounded-[20px] bg-lime text-[22px] font-extrabold text-[#34451d] shadow-[0_15px_30px_rgba(100,140,40,0.15)]">
              {"</>"}
            </div>
            <span className="relative mb-[18px] block text-[11px] font-extrabold tracking-[2px] text-moss">
              {JOB.period.toUpperCase()}
            </span>
            <h3 className="relative mx-auto mb-[22px] max-w-[450px] text-[30px] leading-[1.05] tracking-[-1.5px] sm:text-4xl">
              {JOB.role} at <span className="text-leaf">{JOB.company}</span>
            </h3>
            <p className="relative mx-auto mb-7 max-w-[500px] text-[15px] leading-[1.8] text-muted">
              {JOB.text}
            </p>
            <div className="relative flex flex-wrap gap-2">
              {JOB.tech.map((name) => (
                <span
                  key={name}
                  className="rounded-[20px] bg-leaf/12 px-[13px] py-1.5 text-[11px] font-bold text-[#668d2b]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
