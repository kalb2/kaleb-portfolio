export type CareerCaseStudy = {
  slug: string;
  number: string;
  company: string;
  role: string;
  dates: string;
  headline: string;
  summary: string;
  situation: string;
  task: string;
  action: string;
  results: string[];
  relatedProjects: { href: string; label: string }[];
};

/**
 * Recruiter-facing STAR case studies. Numbers are only those approved from
 * the Oct 19 2026 resume. Do not invent metrics, clients, prices, or quotes.
 */
export const careerCaseStudies: CareerCaseStudy[] = [
  {
    slug: "connecteam-enterprise-csm",
    number: "001",
    company: "Connecteam",
    role: "Enterprise Customer Success Manager",
    dates: "11/2025 to 12/2026",
    headline: "Retention, expansion, and adoption across a $2.15M enterprise book",
    summary:
      "Owned a $2.15M enterprise portfolio across 30 clients. Drove renewals, expansion, and platform adoption, and built internal tools that removed delivery friction.",
    situation:
      "An enterprise book of 30 clients needed steady retention and expansion, plus faster delivery when accounts depended on custom integrations and data migrations. Feature asks from day-to-day calls were easy to lose against a stream of release notes.",
    task:
      "Own renewals, expansion, and adoption across the portfolio. Turn recurring friction into process and tools the CS team could reuse, without inventing work that lived only in a spreadsheet.",
    action:
      "Drove platform adoption with custom API integrations. Built internal tooling and process frameworks that sped up data-migration delivery. Designed a reusable feature-request matching workflow that ties call notes to morning release updates so customers hear back when their ask ships. See the Connecteam Internal Tools and Feature Request Matcher project pages for the builds.",
    results: [
      "$2.15M enterprise portfolio across 30 clients",
      "105% net revenue retention (NRR)",
      "96% gross revenue retention (GRR)",
      "99% logo retention",
      "+35% platform adoption via custom API integrations",
      "15% faster data-migration delivery via internal tooling and process frameworks",
    ],
    relatedProjects: [
      {
        href: "/projects/connecteam-internal-tools",
        label: "Connecteam Internal Tools",
      },
      {
        href: "/projects/feature-request-matcher",
        label: "Feature Request Matcher",
      },
    ],
  },
  {
    slug: "mdf-commerce-enterprise-csm",
    number: "002",
    company: "MDF Commerce",
    role: "Enterprise Customer Success Manager",
    dates: "10/2023 to 11/2025",
    headline: "Scaled onboarding and HubSpot CS ops across a $2M ARR book",
    summary:
      "Owned $2M ARR across 50 accounts. Built HubSpot pipelines, automations, health scoring, and onboarding sites, and scaled mid-market onboarding from 1:1 sessions into monthly webinars.",
    situation:
      "Customer work lived in HubSpot, but pipelines, health, and onboarding were not structured enough to scale. Mid-market onboarding still depended on 1:1 sessions that could not keep up with demand.",
    task:
      "Protect and grow a $2M ARR book across 50 accounts. Make risk visible early, move handoffs without extra clicks, and give more customers a clear place to start without adding headcount to every kickoff.",
    action:
      "Built HubSpot custom object pipelines, automations, and health scoring so the book lived in the CRM. Shipped client onboarding websites. Scaled 1:1 onboarding sessions into monthly webinars for 30+ customers. The HubSpot / MDF project page covers the systems build.",
    results: [
      "$2M ARR across 50 accounts",
      "97% gross revenue retention (GRR)",
      "110% net revenue retention (NRR)",
      "$150K expansion ARR",
      "+300% mid-market onboarding by scaling 1:1 sessions into monthly webinars for 30+ customers",
    ],
    relatedProjects: [
      { href: "/projects/hubspot-mdf", label: "HubSpot / MDF" },
    ],
  },
  {
    slug: "gresham-myers-account-management",
    number: "003",
    company: "Gresham & Myers",
    role: "Account Manager",
    dates: "Prior role",
    headline: "Grew $50K+ new ARR with a 90%+ renewal rate through structured QBRs",
    summary:
      "Built a commercial account management habit grounded in quarterly business reviews, clear renewal cadences, and expansion conversations.",
    situation:
      "Accounts needed a repeatable rhythm that tied day-to-day delivery back to measurable outcomes before renewal dates arrived.",
    task:
      "Protect renewals and uncover expansion opportunities across the book without waiting until the last month of a contract.",
    action:
      "Ran structured quarterly business reviews that aligned stakeholders on progress, surfaced upcoming needs, and kept renewal conversations grounded in delivered value.",
    results: [
      "$50K+ new ARR generated",
      "90%+ renewal rate maintained through quarterly business reviews",
    ],
    relatedProjects: [
      { href: "/projects/hubspot-mdf", label: "HubSpot / MDF" },
    ],
  },
];

export function getCareerCaseStudy(slug: string) {
  return careerCaseStudies.find((study) => study.slug === slug);
}
