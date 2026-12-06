import Image from "next/image";
import { GradualSpacing } from "./ui/GradualSpacing";
import { ShineBorder } from "./ui/ShineBorder";
import { aboutData } from "@/data";

function About() {
  return (
    <section id="about">
      <div className="flex flex-col items-center justify-center w-full sm:py-20 container">
        <GradualSpacing text="About Me" />
        <ShineBorder
          className="relative w-full flex-col overflow-hidden rounded-lg border !bg-[#020617] md:shadow-xl p-5 sm:p-10"
          color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
        >
          <div className="flex gap-x-10 gap-y-5 flex-col items-center md:items-start text-center md:text-start md:flex-row w-full font-cairo">
            <div className="overflow-hidden w-[7rem] md:w-[14rem] h-full ">
              <Image
                src="/mhmd.jpeg"
                alt="Mohamed Abo Mera"
                width={400}
                height={400}
                className="w-full object-cover"
                priority
              />
            </div>
            <div className="!leading-relaxed text-sm md:text-lg flex-1 text-start">
              <p>
                I&apos;m a Front-End Developer with 3+ years of experience. I build fast, responsive and
                user-focused websites and dashboards for brands in Egypt,
                Turkey and Saudi Arabia. I work daily with React, Next.js and
                TypeScript, and I also deliver full corporate and e-commerce
                websites with admin dashboards using PHP and MySQL, experience on a large-scale enterprise ERP system, as well as custom stores and themes on the Salla and Zid e-commerce platforms.
              </p>
              <p className="mt-4">
                I care about clean code, performance, SEO and pixel-accurate
                UI, and I build multi-language (Arabic / RTL) experiences that
                turn visitors into customers. I&apos;m open to new
                opportunities, so let&apos;s build something great together.
              </p>
              <div className="grid grid-cols-3 gap-3 md:flex md:flex-row md:flex-wrap md:gap-10 mt-6 w-full justify-between">
                {aboutData.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center flex-1 justify-start"
                  >
                    <span className="text-3xl font-bold text-black dark:text-white">
                      +{item.number}
                    </span>
                    <span className="text-xs sm:text-sm md:text-md text-center text-gray-600 dark:text-gray-400">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ShineBorder>
      </div>
    </section>
  );
}
export default About;
