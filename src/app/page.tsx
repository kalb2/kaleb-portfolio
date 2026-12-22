import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LinedHeading } from "@/components/LinedHeading";
import { MetricsStrip } from "@/components/MetricsStrip";
import { ProjectRail } from "@/components/ProjectRail";
import { SectionBreak } from "@/components/SectionBreak";
import { TitleBar } from "@/components/TitleBar";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  description: site.description,
  path: "/",
});

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  name: site.title,
  description: site.description,
  mainEntity: {
    "@type": "Person",
    name: site.name,
    jobTitle: "Enterprise Customer Success Manager",
    homeLocation: {
      "@type": "Place",
      name: "Utah County, Utah",
    },
    knowsAbout: [
      "Enterprise customer success",
      "Strategic CSM",
      "SaaS renewals and expansion",
      "Net revenue retention (NRR)",
      "HubSpot",
      "Customer onboarding",
      "CS operations",
      "AI workflows",
      "Local AI consulting",
      "Workflow automation",
      "iOS apps",
    ],
    worksFor: {
      "@type": "Organization",
      name: site.company,
    },
    url: site.url,
    sameAs: [site.linkedin, site.github],
  },
};

const consultingHighlights = [
  {
    number: "01",
    title: "Lead & intake automation",
    detail: "Turn web inquiries, calls, and emails into clean records and fast follow-up drafts.",
  },
  {
    number: "02",
    title: "Internal AI workflows",
    detail: "Connect Sheets, email, and CRMs into practical daily briefings without extra headcount.",
  },
  {
    number: "03",
    title: "Local visibility & ops sprints",
    detail: "Focused builds for Utah County and Silicon Slopes small businesses ready to cut manual work.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageJsonLd).replace(/</g, "\u003c"),
        }}
      />
      <TitleBar text="Welcome" as="p" />
      <section className="grid min-h-[calc(100svh-6.5rem)] grid-cols-[1fr_3fr_2fr] grid-rows-[1fr_auto] md:min-h-[calc(100vh-8.25rem)]">
        <div className="row-span-1 border-b border-r border-black sm:row-span-2" />
        <div className="flex flex-col justify-between border-b border-r border-black p-4 md:p-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em]">
            {site.location} / Silicon Slopes
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed md:text-base">
            Enterprise Customer Success Manager at {site.company}. Outside the day job, I help Utah County businesses ship practical AI workflows and build native iOS apps like The Workbench and Ball Knowledge.
          </p>
        </div>
        <div className="flex flex-col justify-end border-b border-black">
          <Link
            href="/hire"
            className="flex items-center justify-between gap-2 border-t border-black px-3 py-3 font-mono text-xs uppercase tracking-widest hover:bg-black hover:text-white sm:px-4"
          >
            <span>Local AI Consulting</span>
            <span aria-hidden="true" className="shrink-0">↗</span>
          </Link>
          <Link
            href="/case-studies"
            className="flex items-center justify-between gap-2 border-t border-black px-3 py-3 font-mono text-xs uppercase tracking-widest hover:bg-black hover:text-white sm:px-4"
          >
            <span>Case Studies</span>
            <span aria-hidden="true" className="shrink-0">↗</span>
          </Link>
        </div>
        <div className="col-span-2 flex flex-col justify-end border-b border-r border-black sm:col-span-1">
          <h1 className="lined px-1 text-[2.25rem] uppercase leading-[1.25] tracking-tight md:text-[2.3125rem] lg:text-6xl xl:text-7xl">
            Enterprise
            <br />
            CSM Who
            <br />
            Builds
          </h1>
          <p className="border-t border-black px-3 py-3 font-mono text-xs uppercase tracking-[0.18em] sm:text-sm">
            {site.role} · {site.company} · Local AI Consulting · iOS Apps
          </p>
        </div>
        <div className="flex items-center justify-center border-b border-black p-5">
          <Image
            src="/kj-mark.svg"
            alt="KJ monogram"
            width={180}
            height={120}
            className="w-3/4 max-w-[180px]"
          />
        </div>
      </section>
      <MetricsStrip />
      <SectionBreak />
      <TitleBar text="Recent Projects" as="h2" />
      <ProjectRail />
      <SectionBreak />
      <TitleBar text="Local AI Consulting" as="h2" />
      <section
        aria-label="Utah County Local AI Consulting"
        className="grid border-b border-black md:grid-cols-[1fr_3fr_2fr]"
      >
        <div className="border-b border-black p-4 md:border-b-0 md:border-r">
          <p className="font-mono text-xs uppercase tracking-widest">
            Utah County
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest">
            Silicon Slopes
          </p>
        </div>
        <div className="flex flex-col justify-between border-b border-black md:border-b-0 md:border-r">
          <LinedHeading as="h3" className="px-3">
            Practical AI workflows for local businesses.
          </LinedHeading>
          <div className="p-5 md:p-8">
            <p className="max-w-xl leading-relaxed">
              Small and mid-sized teams across Utah County do not need AI hype.
              They need working automations for lead intake, customer follow-up,
              CRM hygiene, and repeatable internal operations.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/hire"
                className="border border-black bg-black px-5 py-3 font-mono text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black"
              >
                See consulting scope
              </Link>
              <Link
                href="/projects"
                className="border border-black px-5 py-3 font-mono text-xs uppercase tracking-widest hover:bg-black hover:text-white"
              >
                Browse all builds
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          {consultingHighlights.map((item) => (
            <div
              key={item.number}
              className="border-b border-black p-5 last:border-b-0"
            >
              <p className="font-mono text-xs uppercase tracking-widest">
                {item.number} / {item.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
