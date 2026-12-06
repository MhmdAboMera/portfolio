import { experience } from "@/data";
import { FaBriefcase } from "react-icons/fa";
import { GradualSpacing } from "./ui/GradualSpacing";

function Experience() {
  return (
    <section id="experience">
      <div className="container py-6 sm:py-10 font-cairo">
        <GradualSpacing text="Work Experience" className="py-6 sm:py-10" />

        <ol className="relative border-s-2 border-[#1F2937] ms-4 sm:ms-6 mt-5">
          {experience.map((job, index) => (
            <li key={job.id} className="mb-10 ms-8 sm:ms-10">
              <span className="absolute -start-[17px] flex size-8 items-center justify-center rounded-full bg-[#0E162B] border-2 border-[#A07CFE] text-[#A07CFE] text-sm">
                <FaBriefcase />
              </span>
              <div className="bg-[#0E162B] border border-[#1F2937] hover:border-[#A07CFE] transition-colors duration-200 rounded-lg p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-lg sm:text-2xl font-bold">
                      {job.role}
                    </h3>
                    <p className="text-[#A07CFE] text-base sm:text-lg font-medium">
                      {job.company}
                      {job.type && (
                        <span className="text-gray-400 text-sm">
                          {" "}
                          &middot; {job.type}
                        </span>
                      )}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm whitespace-nowrap rounded-full border border-[#1F2937] bg-black-100 px-3 py-1 text-gray-300 self-start">
                    {job.period}
                    {index === 0 && (
                      <span className="ms-2 inline-block size-2 rounded-full bg-green-400 animate-pulse" />
                    )}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm sm:text-base text-gray-300 list-disc ps-5">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs rounded-full bg-black-100 border border-[#1F2937] px-3 py-1 text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export default Experience;
