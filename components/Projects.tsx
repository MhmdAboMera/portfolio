"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { projects } from "@/data";
import { cn } from "@/lib/utils";
import { GradualSpacing } from "./ui/GradualSpacing";
import MagicButton from "./ui/MagicButton";

type Project = (typeof projects)[number];

const FILTERS = ["All", "Zid Stores with React", "React Apps", "Websites"] as const;
type Filter = (typeof FILTERS)[number];

const PAGE_SIZE = 6;

function getCategory(project: Project): Exclude<Filter, "All"> {
  const icons = project.iconsList ?? [];
  if (icons.includes("/shadcn.svg")) return "Zid Stores with React";
  if (icons.includes("/react.svg")) return "React Apps";
  return "Websites";
}

const iconName = (src: string) =>
  src
    .replace("/", "")
    .replace(/\.(svg|png)$/, "")
    .replace("-4", "")
    .replace("-svgrepo-com", "")
    .replace(/^./, (c) => c.toUpperCase());

function ProjectCard({ project }: { project: Project }) {
  const category = getCategory(project);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#1F2937] bg-[#0E162B] transition-all duration-300 hover:-translate-y-1 hover:border-[#A07CFE] hover:shadow-[0_10px_40px_-10px_rgba(160,124,254,0.35)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black-100">
        <Image
          src={project.img}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E162B] via-transparent to-transparent opacity-70" />
        <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#CBACF9] backdrop-blur">
          {category === "Zid Stores with React" ? "Zid Store" : category === "React Apps" ? "React App" : "Website"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg sm:min-h-[3.5rem] font-bold leading-snug sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-400">
          {project.des}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.iconsList?.map((icon) => (
            <li
              key={icon}
              title={iconName(icon)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1F2937] bg-black-100"
            >
              <Image src={icon} alt={iconName(icon)} width={20} height={20} className="h-5 w-5 object-contain" />
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-3 pt-5">
          <Link
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#A07CFE] to-[#da4478] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Live Demo <FaArrowUpRightFromSquare className="text-xs" />
          </Link>
          <Link
            href={project.sourceCode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2937] text-lg text-gray-300 transition-colors hover:border-[#A07CFE] hover:text-white"
          >
            <FaGithub />
          </Link>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      All: projects.length,
      "Zid Stores with React": 0,
      "React Apps": 0,
      Websites: 0,
    };
    projects.forEach((p) => (c[getCategory(p)] += 1));
    return c;
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => getCategory(p) === filter)),
    [filter]
  );
  const shown = filtered.slice(0, visible);

  return (
    <section id="projects">
      <div className="container my-10 font-cairo">
        <GradualSpacing text="Recent Projects" className="pt-8 sm:pt-14" />
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-gray-400 sm:text-base">
          A selection of storefronts, themes and websites I&apos;ve built and
          shipped for real clients.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3" role="tablist">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => {
                setFilter(f);
                setVisible(PAGE_SIZE);
              }}
              className={cn(
                "rounded-full border px-4 py-2.5 text-sm transition-colors",
                filter === f
                  ? "border-[#A07CFE] bg-[#A07CFE]/15 text-white"
                  : "border-[#1F2937] text-gray-400 hover:border-[#A07CFE] hover:text-white"
              )}
            >
              {f} <span className="ms-1 text-xs opacity-70">{counts[f]}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {visible < filtered.length && (
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-lg border border-[#A07CFE] px-6 py-3 text-sm font-medium transition-colors hover:bg-[#A07CFE]/15"
            >
              Show more ({filtered.length - visible} left)
            </button>
          )}
          <Link href="https://github.com/MhmdAboMera" target="_blank" rel="noopener noreferrer">
            <MagicButton
              title="View All Projects"
              icon={<FaArrowUpRightFromSquare />}
              position="right"
              otherClasses=""
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
export default Projects;
