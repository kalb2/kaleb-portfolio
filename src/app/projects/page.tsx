import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ProjectRail } from "@/components/ProjectRail";
import { SectionBreak } from "@/components/SectionBreak";
import { TitleBar } from "@/components/TitleBar";
import { projects } from "@/data/projects";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "AI workflows, CS operations tools, HubSpot automations, and native iOS apps (The Workbench and Ball Knowledge) built by Kaleb Jensen.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <TitleBar text="Projects" />
      <ProjectRail priority />
      <SectionBreak />
      <div className="grid border-b border-black md:grid-cols-[1fr_3fr_2fr]">
        <div className="hidden border-r border-black p-4 md:block">
          <h2 className="text-2xl uppercase">Index</h2>
        </div>
        <div className="border-black md:border-r">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="flex items-baseline justify-between gap-4 border-b border-black px-4 py-5 last:border-b-0 hover:bg-black hover:text-white"
            >
              <span className="font-mono text-sm">{project.number}</span>
              <span className="flex-1 text-2xl uppercase tracking-tighter">
                {project.title}
              </span>
              <span className="hidden font-mono text-xs uppercase sm:inline">
                {project.caseStudy ? "Case study" : "Project"}
              </span>
            </Link>
          ))}
        </div>
        <div className="hidden p-6 md:block">
          <p className="max-w-sm text-sm leading-relaxed">
            {projects.length} projects spanning AI workflows, HubSpot CS ops,
            native iOS apps (The Workbench and Ball Knowledge), and local
            community builds. Need a workflow built?{" "}
            <Link href="/hire" className="underline underline-offset-4">
              See Hire Me
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
