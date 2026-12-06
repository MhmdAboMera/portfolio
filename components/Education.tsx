import { education } from "@/data";
import { FaCertificate, FaGraduationCap } from "react-icons/fa";
import { GradualSpacing } from "./ui/GradualSpacing";

function Education() {
  return (
    <section id="education">
      <div className="container py-6 sm:py-10 font-cairo">
        <GradualSpacing text="Education" className="py-6 sm:py-10" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((item) => (
            <div
              key={item.id}
              className="bg-[#0E162B] border border-[#1F2937] hover:border-[#A07CFE] transition-colors duration-200 rounded-lg p-5 sm:p-6"
            >
              <div className="flex items-center gap-3 text-[#A07CFE] text-2xl">
                {item.kind === "degree" ? (
                  <FaGraduationCap />
                ) : (
                  <FaCertificate />
                )}
                <span className="text-xs uppercase tracking-widest text-gray-400">
                  {item.kind === "degree" ? "Degree" : "Certification"}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold mt-3">
                {item.title}
              </h3>
              <p className="text-gray-300 mt-1">{item.place}</p>
              <p className="text-sm text-gray-400 mt-1">{item.period}</p>
              {item.des && (
                <p className="text-sm sm:text-base text-gray-300 mt-3">
                  {item.des}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Education;
