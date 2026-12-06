import { skillCategories } from "@/data";
import { GradualSpacing } from "./ui/GradualSpacing";

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <GradualSpacing text="My Skills" className="py-6 sm:py-10" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-5">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="font-cairo bg-[#0E162B] rounded-lg p-6 border border-[#1F2937] hover:border-[#A07CFE] transition-colors duration-200"
            >
              <h3 className="text-lg sm:text-xl font-bold text-[#A07CFE] mb-4">
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill.text}
                    className="flex items-center gap-2 bg-black-100 border border-[#1F2937] rounded-full px-4 py-2 text-sm sm:text-base"
                  >
                    <span className="text-xl sm:text-2xl">{skill.icon}</span>
                    {skill.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Skills;
