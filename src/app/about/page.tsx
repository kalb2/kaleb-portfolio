import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SectionBreak } from "@/components/SectionBreak";
import { SplitGrid } from "@/components/SplitGrid";
import { TitleBar } from "@/components/TitleBar";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Meet Kaleb Jensen, Enterprise Customer Success Manager at CoderPad, Utah County AI consultant, and builder of native iOS apps like The Workbench and Ball Knowledge.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <TitleBar text="About Me" />
      <SplitGrid
        leftTitle="Bio"
        rightTitle={site.name}
        imageSrc="/about.jpg"
        priority
        imageAlt="Kaleb Jensen traveling, standing outdoors near palm trees and water"
        subtitle="Husband. Dad. Enterprise CSM. Woodworker. Builder."
        links={[
          { href: "/hire", label: "Local AI Consulting" },
          { href: "/projects", label: "Projects" },
          { href: site.linkedin, label: "LinkedIn", external: true },
          { href: site.github, label: "GitHub", external: true },
        ]}
      >
        <p className="mb-5 leading-relaxed">
          By day I am an Enterprise Customer Success Manager at CoderPad,
          focused on onboarding, retention, and long-term customer value.
          Outside the day job, I help Utah County businesses build practical AI
          workflows and ship native iOS apps including The Workbench (a 3D
          woodworking planner) and Ball Knowledge (group chat sports trivia for
          iMessage).
        </p>
        <p className="mb-5 leading-relaxed">
          Off the clock: family, the woodshop, and the next trip. I would not
          call myself an expert in any of those, which is why this is still one
          of my favorite lines:
        </p>
        <p className="mb-5 text-xl uppercase">
          &ldquo;All I know is that I know nothing.&rdquo; (Socrates)
        </p>
        <p className="mb-5 leading-relaxed">
          No matter how much I learn, there is just as much I still do not. I
          try to keep that in view and keep building anyway.
        </p>
      </SplitGrid>
      <SectionBreak />
    </>
  );
}
