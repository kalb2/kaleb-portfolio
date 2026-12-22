import type { Metadata } from "next";
import Link from "next/link";
import { CardHandles } from "@/components/CardHandles";
import { InquiryForm } from "@/components/InquiryForm";
import { LinedHeading } from "@/components/LinedHeading";
import { SchedulingLink } from "@/components/SchedulingLink";
import { SectionBreak } from "@/components/SectionBreak";
import { TitleBar } from "@/components/TitleBar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Hire Me",
  description:
    "Local AI consulting and workflow automation for Utah County businesses. Lead intake, internal AI tools, HubSpot systems, and focused ops sprints by Kaleb Jensen.",
  path: "/hire",
});

const offerings = [
  {
    title: "Lead & intake automation",
    body: "Capture inbound web forms, call notes, and emails in one structured place with fast, human-reviewed follow-up drafts so local leads never sit cold.",
    href: "/projects/feature-request-matcher",
    proof: "See the Feature Request Matcher workflow",
  },
  {
    title: "Internal AI workflows",
    body: "Connect everyday tools like Gmail, Google Sheets, and your CRM into scheduled briefings, request logs, and repeatable summaries your team can trust.",
    href: "/projects/feature-request-matcher",
    proof: "See the AI workflow case study",
  },
  {
    title: "HubSpot & CRM operations",
    body: "Custom objects, pipelines, automations, health scoring, and customer onboarding portals modeled on the HubSpot systems built for a $2M ARR book.",
    href: "/projects/hubspot-mdf",
    proof: "See the HubSpot / MDF project",
  },
  {
    title: "Custom ops tools & visibility sprints",
    body: "Focused utilities such as dashboards, PDF and certificate generators, API helpers, and practical local visibility workflows tailored to how your team runs.",
    href: "/projects/connecteam-internal-tools",
    proof: "See the internal tools project",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Workflow audit",
    body: "Walk through the bottleneck, the tools you already pay for, and the manual steps eating hours every week.",
  },
  {
    step: "02",
    title: "Focused build sprint",
    body: "Ship a scoped, working automation or internal tool with human-in-the-loop review where it counts.",
  },
  {
    step: "03",
    title: "Handoff & training",
    body: "Deliver clear documentation and a quick team walkthrough so you own the system without ongoing lock-in.",
  },
];

const fitItems = [
  {
    label: "Utah County & Silicon Slopes SMBs",
    detail:
      "Home services, local clinics, agencies, and owner-operated businesses around Lehi, Saratoga Springs, American Fork, Orem, and Provo looking to cut admin busywork.",
  },
  {
    label: "Growing B2B & CS teams",
    detail:
      "Post-sales and operations teams that want cleaner HubSpot pipelines, onboarding hubs, or practical AI workflows without waiting on engineering.",
  },
  {
    label: "Scope first, no fluff",
    detail:
      "Every engagement starts with a clear problem and a defined outcome. Share your workflow below and we will agree on scope before building.",
  },
];

export default function HirePage() {
  return (
    <>
      <TitleBar text="Hire Me" />
      <section className="grid border-b border-black md:grid-cols-[1fr_3fr_2fr]">
        <div className="border-b border-black p-4 md:border-b-0 md:border-r">
          <p className="font-mono text-xs uppercase tracking-widest">
            Local AI Consulting
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest">
            Utah County, UT
          </p>
        </div>
        <div className="border-black md:col-span-2">
          <LinedHeading as="h2" className="px-3">
            Practical AI &amp; automation for Utah County businesses.
          </LinedHeading>
          <p className="max-w-3xl p-5 leading-relaxed md:p-8">
            I help local businesses and growing operations teams turn repetitive
            manual work into reliable systems. Whether you need faster lead
            intake, internal AI workflows, HubSpot cleanup, or a focused ops
            sprint, tell me what is slowing your team down and we will scope a
            practical build.
          </p>
        </div>
      </section>
      <section
        aria-label="Side project offerings"
        className="grid overflow-hidden md:grid-cols-2"
      >
        {offerings.map((offering, index) => (
          <article
            key={offering.title}
            className={`relative flex flex-col border-b border-black p-5 md:p-8 ${index % 2 === 0 ? "md:border-r" : ""}`}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <CardHandles />
            </div>
            <p className="mb-4 font-mono text-xs">
              {String(index + 1).padStart(3, "0")}
            </p>
            <LinedHeading as="h3">{offering.title}</LinedHeading>
            <p className="mb-6 mt-4 max-w-xl leading-relaxed">{offering.body}</p>
            <Link
              href={offering.href}
              className="mt-auto w-fit text-sm underline underline-offset-4"
            >
              {offering.proof}
            </Link>
          </article>
        ))}
      </section>
      <SectionBreak />
      <TitleBar text="How it works" as="h2" />
      <section
        aria-label="Consulting process"
        className="grid border-b border-black md:grid-cols-3"
      >
        {processSteps.map((item, index) => (
          <div
            key={item.step}
            className={`p-5 md:p-8 ${index < 2 ? "border-b border-black md:border-b-0 md:border-r" : ""}`}
          >
            <p className="font-mono text-xs uppercase tracking-widest">
              Step {item.step}
            </p>
            <h3 className="mt-3 text-2xl uppercase tracking-tight">
              {item.title}
            </h3>
            <p className="mt-3 leading-relaxed">{item.body}</p>
          </div>
        ))}
      </section>
      <section
        aria-label="Who this is for"
        className="grid border-b border-black md:grid-cols-[1fr_3fr_2fr]"
      >
        <div className="border-b border-black p-4 md:border-b-0 md:border-r">
          <p className="font-mono text-xs uppercase tracking-widest">Good fit</p>
        </div>
        <div className="md:col-span-2">
          {fitItems.map((item) => (
            <div
              key={item.label}
              className="border-b border-black p-5 last:border-b-0 md:p-6"
            >
              <p className="font-mono text-xs uppercase tracking-widest">
                {item.label}
              </p>
              <p className="mt-2 max-w-2xl leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <SectionBreak />
      <TitleBar text="Send an inquiry" as="h2" />
      <section
        aria-label="Project inquiry"
        className="grid border-b border-black md:grid-cols-[1fr_3fr_2fr]"
      >
        <div className="hidden border-r border-black p-4 md:block">
          <p className="text-2xl uppercase">Start here</p>
        </div>
        <div className="p-5 md:col-span-2 md:p-8 lg:pr-32">
          <p className="mb-6 max-w-2xl leading-relaxed">
            What workflow is taking too much manual time? Share your business,
            the tools you currently use, and what a helpful outcome looks like.
          </p>
          <SchedulingLink />
          <InquiryForm defaultType="Local AI consulting" />
        </div>
      </section>
    </>
  );
}
