import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { SectionBreak } from "@/components/SectionBreak";
import { SplitGrid } from "@/components/SplitGrid";
import { TitleBar } from "@/components/TitleBar";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "Enterprise Customer Success Experience",
  description:
    "Enterprise Customer Success Manager at CoderPad. Proven track record in SaaS renewals, expansion, and NRR at Connecteam and MDF Commerce, plus HubSpot CS ops.",
  path: "/experience",
});

const timeline = [
  {
    company: "CoderPad",
    role: "Enterprise Customer Success Manager",
    dates: "Dec 2026 - Present",
    summary:
      "Partnering with enterprise technical hiring teams on onboarding, adoption, and long-term account value.",
    href: null,
  },
  {
    company: "Connecteam",
    role: "Enterprise Customer Success Manager",
    dates: "Nov 2025 - Dec 2026",
    summary:
      "Owned a $2.15M enterprise portfolio across 30 clients with 105% NRR, 96% GRR, and 99% logo retention. Drove +35% platform adoption via custom API integrations and 15% faster data-migration delivery via internal tooling.",
    href: "/case-studies/connecteam-enterprise-csm",
  },
  {
    company: "MDF Commerce",
    role: "Enterprise Customer Success Manager",
    dates: "Oct 2023 - Nov 2025",
    summary:
      "Owned $2M ARR across 50 accounts (97% GRR, 110% NRR, $150K expansion ARR). Built HubSpot custom object pipelines, health scoring, and onboarding sites, scaling mid-market onboarding +300% via monthly webinars.",
    href: "/case-studies/mdf-commerce-enterprise-csm",
  },
  {
    company: "Gresham & Myers",
    role: "Account Manager",
    dates: "Prior role",
    summary:
      "Grew $50K+ new ARR and maintained a 90%+ renewal rate through structured quarterly business reviews.",
    href: "/case-studies/gresham-myers-account-management",
  },
];

const faq = [
  {
    header: "What I do now",
    paragraph:
      "Enterprise Customer Success Manager at CoderPad (started December 2026). Previously owned a $2.15M enterprise portfolio across 30 clients at Connecteam (105% NRR, 96% GRR, 99% logo retention). Outside the day job, I help Utah County businesses ship practical AI workflows and build native iOS apps.",
  },
  {
    header: "Path",
    paragraph:
      "Marketing and sales foundation, then customer-facing roles, then Enterprise CSM. At Gresham & Myers I grew $50K+ new ARR with a 90%+ renewal rate through quarterly business reviews. At MDF Commerce I owned $2M ARR across 50 accounts (97% GRR, 110% NRR, $150K expansion ARR) and built HubSpot systems. At Connecteam I built internal tools and designed an AI feature-request matching workflow pattern before joining CoderPad.",
  },
  {
    header: "Why building matters",
    paragraph:
      "I ship dashboards, PDF and certificate flows, API helpers, AI workflows, and iOS apps so teams and customers move faster. Feature Request Matcher is the clearest workflow example: call notes and release updates become a morning list of who to notify, with a review-ready draft email. Code unblocks the work.",
  },
  {
    header: "Local AI consulting",
    paragraph:
      "Based in Utah County, I take on focused workflow automation and local AI consulting sprints for small and mid-sized businesses looking to speed up lead intake, internal reporting, and CRM operations.",
  },
  {
    header: "Let's talk",
    paragraph:
      "Start with the Case Studies page for STAR writeups of Connecteam, MDF Commerce, and Gresham & Myers, or visit Hire Me for Utah County local AI consulting scope. Resume, LinkedIn, and GitHub are linked below.",
  },
];

const mdfWork = [
  {
    header: "Custom object pipelines",
    paragraph:
      "Structured HubSpot objects so the book of business lived in the CRM, not in a side spreadsheet.",
  },
  {
    header: "Automations",
    paragraph:
      "Moved handoffs, reminders, and status changes without extra clicks from CS.",
  },
  {
    header: "Health scoring",
    paragraph:
      "Made risk visible early enough to act, before a renewal became a surprise.",
  },
  {
    header: "Client onboarding websites",
    paragraph:
      "Gave clients a place to start, instead of a pile of links and a kickoff call.",
  },
];

export default function ExperiencePage() {
  return (
    <>
      <TitleBar text="Experience" />
      <section
        aria-label="Career timeline"
        className="grid border-b border-black md:grid-cols-[1fr_5fr]"
      >
        <div className="border-b border-black p-4 md:border-b-0 md:border-r">
          <p className="font-mono text-xs uppercase tracking-widest">Timeline</p>
        </div>
        <div>
          {timeline.map((role) => (
            <div
              key={role.company}
              className="grid gap-3 border-b border-black p-5 last:border-b-0 md:grid-cols-[1fr_2fr] md:p-6"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-widest">
                  {role.dates}
                </p>
                <h2 className="mt-1 text-2xl uppercase tracking-tight">
                  {role.company}
                </h2>
                <p className="text-sm">{role.role}</p>
              </div>
              <div className="flex flex-col justify-between gap-3">
                <p className="leading-relaxed">{role.summary}</p>
                {role.href ? (
                  <Link
                    href={role.href}
                    className="w-fit font-mono text-xs uppercase tracking-widest underline underline-offset-4"
                  >
                    Read STAR case study
                  </Link>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>
      <SectionBreak />
      <SplitGrid
        leftTitle="FAQ"
        rightTitle="Enterprise customer success"
        imageSrc="/profile.jpg"
        priority
        imageAlt="Black and white portrait of Kaleb Jensen"
        subtitle="Enterprise CSM at CoderPad. Builder of the tools around the book."
        links={[
          { href: "/case-studies", label: "Case Studies" },
          { href: "/hire", label: "Hire Me" },
          { href: site.resume, label: "Resume", external: true },
          { href: site.linkedin, label: "LinkedIn", external: true },
        ]}
      >
        {faq.map((item) => (
          <div key={item.header} className="mb-5 break-inside-avoid">
            <p className="text-xl font-extrabold uppercase">{item.header}</p>
            <p className="leading-relaxed">{item.paragraph}</p>
          </div>
        ))}
      </SplitGrid>
      <SectionBreak />
      <TitleBar text="MDF / HubSpot" as="h2" />
      <SplitGrid
        leftTitle="Systems"
        rightTitle="What I built there"
        imageSrc="/about.jpg"
        imageAlt="Kaleb Jensen traveling, standing outdoors near palm trees and water"
        subtitle="Pipelines. Automations. Health. Onboarding sites."
        links={[
          { href: "/case-studies/mdf-commerce-enterprise-csm", label: "MDF case study" },
          { href: "/projects/hubspot-mdf", label: "HubSpot systems" },
          { href: "/hire", label: "Hire Me" },
        ]}
      >
        {mdfWork.map((item) => (
          <div key={item.header} className="mb-5 break-inside-avoid">
            <p className="text-xl font-extrabold uppercase">{item.header}</p>
            <p className="leading-relaxed">{item.paragraph}</p>
          </div>
        ))}
      </SplitGrid>
    </>
  );
}
