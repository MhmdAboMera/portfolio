import { erpHighlight } from "@/data";
import { GradualSpacing } from "./ui/GradualSpacing";
import { ShineBorder } from "./ui/ShineBorder";

function ERP() {
  return (
    <section id="erp">
      <div className="container sm:py-10 font-cairo">
        <GradualSpacing text="Enterprise ERP Development" className="py-6 sm:py-10" />
        <ShineBorder
          className="relative w-full flex-col overflow-hidden rounded-lg border !bg-[#020617] md:shadow-xl p-5 sm:p-10 items-start"
          color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
        >
          <span className="text-xs uppercase tracking-widest text-[#A07CFE]">
            {erpHighlight.label}
          </span>
          <h3 className="text-xl sm:text-3xl font-bold mt-2">
            {erpHighlight.title}
          </h3>
          <p className="mt-4 text-sm sm:text-lg text-gray-300 !leading-relaxed">
            {erpHighlight.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 w-full">
            {erpHighlight.highlights.map((item) => (
              <div
                key={item.title}
                className="bg-[#0E162B] border border-[#1F2937] hover:border-[#A07CFE] transition-colors duration-200 rounded-lg p-5"
              >
                <h4 className="font-bold text-base sm:text-lg text-[#A07CFE]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm sm:text-base text-gray-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {erpHighlight.tech.map((t) => (
              <span
                key={t}
                className="text-xs rounded-full bg-black-100 border border-[#1F2937] px-3 py-1 text-gray-300"
              >
                {t}
              </span>
            ))}
          </div>
        </ShineBorder>
      </div>
    </section>
  );
}
export default ERP;
