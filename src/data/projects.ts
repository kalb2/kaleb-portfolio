export type CaseStudyStep = {
  title: string;
  body: string;
};

export type CaseStudyStackItem = {
  name: string;
  detail: string;
  mark: "attention" | "chatgpt" | "sheets" | "gmail";
};

export type CaseStudy = {
  pitch: string;
  context: string;
  situation: string;
  action: string;
  steps: CaseStudyStep[];
  results: string[];
  stack: CaseStudyStackItem[];
  next: string;
  screenshots: { src: string; alt: string; label: string }[];
  demo?: {
    src: string;
    poster: string;
    caption: string;
    label: string;
    lengthLabel: string;
    captions?: string;
  };
  download: { label: string; href: string };
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  angle: string;
  links: { label: string; href: string }[];
  problem: string;
  built: string;
  outcome: string;
  tools: string[];
  pattern: "grid" | "bars" | "rings" | "steps" | "columns" | "slash" | "loop";
  cardImage?: { src: string; alt: string };
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "feature-request-matcher",
    number: "001",
    title: "Feature Request Matcher",
    tagline: "Which clients asked for what just shipped.",
    angle: "AI workflow proof.",
    links: [
      {
        label: "One-pager PDF",
        href: "/Feature_Request_Matcher_OnePager.pdf",
      },
    ],
    problem:
      "Across a 30-client enterprise book, customers ask for features constantly during day-to-day calls. Those asks are easy to lose, and when a feature finally ships, it is hard to remember which account asked for it while multiple release note emails arrive every day.",
    built:
      "I spotted the gap and built an automated workflow with ChatGPT. It logs feature requests from call transcripts, tallies them in a Google Sheet, and checks daily release notes against every request on record to draft morning outreach.",
    outcome:
      "By the next morning after a release, the workflow surfaces which customers to contact, prepares review-ready draft emails, and shows which requests come up most often.",
    tools: ["Attention AI API", "ChatGPT", "Google Sheets", "Gmail"],
    pattern: "loop",
    cardImage: {
      src: "/projects/cards/feature-request-matcher.webp",
      alt: "Mockup of a morning release match: a shipped feature matched to three fictional clients who asked for it, with draft emails ready",
    },
    caseStudy: {
      pitch:
        "I turned everyday call notes and daily release updates into an automated loop that surfaces which accounts asked for what just shipped, with a draft email ready to review.",
      context:
        "Workflow architecture designed while managing a $2.15M enterprise portfolio across 30 clients. All visuals and demos use fictional data.",
      situation:
        'Across a large enterprise book, people ask for features constantly during day-to-day calls. Those asks are easy to lose, and when a feature finally ships, it is hard to remember which account asked for it. Meanwhile, multiple release note emails arrive every day. Without a system, the moment to go back and say "you asked, we delivered" slips by. My task: build a repeatable workflow so no request gets lost and customers hear back when their feature ships.',
      action:
        "I spotted the gap and built the automation with ChatGPT. It extracts feature requests from call transcripts, logs and tallies them in a Google Sheet, and each morning checks the latest release notes against every request on record. It recommends which accounts to notify and drafts a short email for human review before sending.",
      steps: [
        {
          title: "Capture from calls",
          body: "The Attention AI API pulls day-to-day call transcripts and extracts the feature requests mentioned in them.",
        },
        {
          title: "Log in one place",
          body: "Every request lands in a Google Sheet with columns for account, requester, feature, request type, and status, creating a clean tally of demand.",
        },
        {
          title: "Check daily releases",
          body: "A scheduled ChatGPT action reads incoming release note emails each morning and compares them against the request log.",
        },
        {
          title: "Recommend and draft",
          body: 'It recommends which accounts asked for features that are now released and drafts a short email explaining the release, ready for review before sending.',
        },
      ],
      results: [
        "By the next morning after a release, it is clear which accounts to tell.",
        "Closes the loop with customers who took the time to ask for something.",
        "Scales proactive, personal outreach across a large enterprise book.",
        "Draft outreach is ready to review and send, not written from scratch.",
        "The request tally shows which asks come up most across accounts.",
      ],
      stack: [
        {
          name: "Attention AI API",
          detail: "Call capture and extraction",
          mark: "attention",
        },
        {
          name: "ChatGPT",
          detail: "Built the system and analysis",
          mark: "chatgpt",
        },
        {
          name: "Google Sheets",
          detail: "Request log and tally",
          mark: "sheets",
        },
        {
          name: "Gmail + ChatGPT scheduled action",
          detail: "Daily release check and drafts",
          mark: "gmail",
        },
      ],
      next: "Harden the request matching and adapt the same human-in-the-loop pattern for local business intake and follow-up workflows.",
      screenshots: [
        {
          src: "/case-studies/feature-request-matcher/google-sheet-columns.webp",
          alt: "Mockup of a Google Sheet with columns for client, who asked, feature, request type, and status. Names are fictional.",
          label:
            "Mock: Google Sheet columns (client / who asked / feature)",
        },
        {
          src: "/case-studies/feature-request-matcher/morning-recommendation.webp",
          alt: "Mockup of a ChatGPT morning briefing that recommends which clients to contact after a release.",
          label: "Mock: Morning ChatGPT recommendation",
        },
        {
          src: "/case-studies/feature-request-matcher/draft-email.webp",
          alt: "Mockup of a draft email saying the requested feature is live. Fictional client details are blurred.",
          label: "Mock: Sample draft email (fictional client names)",
        },
      ],
      demo: {
        src: "/projects/feature-request-matcher/frm-demo-30s.mp4",
        poster: "/projects/feature-request-matcher/frm-demo-30s-poster.jpg",
        captions: "/projects/feature-request-matcher/frm-demo-30s.en.vtt",
        lengthLabel: "30 second walkthrough",
        label:
          "Walkthrough of the Feature Request Matcher: request log, morning release match, and drafted client email",
        caption:
          "Mock-up recreation with fictional data and an AI voiceover. Built as a reusable workflow pattern with no proprietary client data shown.",
      },
      download: {
        label: "One-pager PDF",
        href: "/Feature_Request_Matcher_OnePager.pdf",
      },
    },
  },
  {
    slug: "connecteam-internal-tools",
    number: "002",
    title: "Connecteam Internal Tools",
    tagline: "Dashboard builder, PDF generator, certificate generator, API tool.",
    angle: "CSM who codes for the team.",
    links: [
      { label: "GitHub", href: "https://github.com/kalb2" },
      {
        label: "PDF generator",
        href: "https://github.com/kalb2/connecteam-pdf-generator",
      },
      {
        label: "Certificate app",
        href: "https://github.com/kalb2/certificate-generator",
      },
    ],
    problem:
      "Customer Success work was slowed by the same manual jobs: pulling dashboards, turning form submissions into PDFs, issuing certificates, and poking the API by hand. Friction lived in the process, not in the product.",
    built:
      "Four focused utilities: a dashboard builder, a PDF generator for form exports, a certificate generator, and an API helper that sped up custom integrations and data migrations.",
    outcome:
      "Less repetitive busywork for CS and customers, 15% faster data-migration delivery, and reusable tools that anyone on the team could run.",
    tools: ["TypeScript", "Next.js", "REST APIs", "PDF Generation"],
    pattern: "grid",
    cardImage: {
      src: "/projects/cards/connecteam-internal-tools.webp",
      alt: "Mockup of four internal CS tools: a dashboard builder, a PDF generator, a certificate generator, and an API helper",
    },
  },
  {
    slug: "hubspot-mdf",
    number: "003",
    title: "HubSpot / MDF",
    tagline: "Custom objects, automations, health scoring, client onboarding sites.",
    angle: "HubSpot depth from building, not just clicking.",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/kalebjensen/" }],
    problem:
      "At MDF, customer work lived in HubSpot, but pipelines, health, and onboarding were not structured enough to scale. Spreadsheets and one-off sites filled the gaps.",
    built:
      "Custom object pipelines, automations that moved work without extra clicks, health scoring so risk showed up early, and onboarding websites clients could actually use.",
    outcome:
      "A cleaner view of the $2M ARR book, +300% mid-market onboarding reach via monthly webinars, and a HubSpot system that matched how CS actually works.",
    tools: ["HubSpot", "Custom objects", "Automation", "Onboarding sites"],
    pattern: "bars",
    cardImage: {
      src: "/projects/cards/hubspot-mdf.webp",
      alt: "Mockup of a CRM client record with a health score, an onboarding pipeline, and an automation, using fictional data",
    },
  },
  {
    slug: "3d-woodworking",
    number: "004",
    title: "The Workbench",
    tagline: "Native iOS 3D woodworking planner built in SwiftUI.",
    angle: "Craft and native iOS in the same vice.",
    links: [
      { label: "GitHub", href: "https://github.com/kalb2/3d-woodworking" },
    ],
    problem:
      "Woodworking plans usually live on flat 2D sketches. That is fine until you need to inspect proportions, clearances, joinery, and dimensions in three dimensions before making the first cut.",
    built:
      "A native SwiftUI and 3D woodworking project planner for iOS. Place slabs and legs, adjust floor height and exact dimensions, move and rotate parts in 3D, and visualize builds before touching lumber.",
    outcome:
      "An active iOS builder app that treats the woodshop like a real product surface, pairing native touch controls with 3D spatial planning.",
    tools: ["SwiftUI", "iOS", "3D", "TypeScript"],
    pattern: "rings",
    cardImage: {
      src: "/projects/cards/3d-woodworking.webp",
      alt: "Screenshot of The Workbench iOS 3D woodworking app showing a beveled wooden table slab with move, resize, rotate, and floor height controls",
    },
  },
  {
    slug: "ball-knowledge",
    number: "005",
    title: "Ball Knowledge",
    tagline: "Sports trivia games played directly inside iMessage group chats.",
    angle: "Native iOS & iMessage game.",
    links: [{ label: "GitHub", href: "https://github.com/kalb2" }],
    problem:
      "Sports group chats debate stats and history all week, yet trivia apps force everyone to download a separate app, create accounts, and leave the thread where the banter actually happens.",
    built:
      "An iOS and iMessage sports trivia game built for group chats. Drop a round straight into Messages, pick answers inside the thread, and track live standings with friends without switching apps.",
    outcome:
      "Fast, social sports trivia designed around where friends already talk sports: inside the group chat.",
    tools: ["SwiftUI", "iMessage", "iOS", "Game Design"],
    pattern: "grid",
    cardImage: {
      src: "/projects/cards/ball-knowledge.webp",
      alt: "Mockup of Ball Knowledge inside an iMessage group chat showing a sports trivia question card, four answer choices, and a live group scoreboard",
    },
  },
  {
    slug: "nfl-missed-kick-bot",
    number: "006",
    title: "NFL Missed Kick Bot",
    tagline: "Tweets every missed FG and PAT from ESPN play-by-play.",
    angle: "A small product that runs on Sundays.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kalb2/nfl-missed-kick-bot",
      },
    ],
    problem:
      "Missed field goals and extra points vanish into the play-by-play. There was no clean, automatic alert when a kicker missed.",
    built:
      "A TypeScript bot that polls ESPN's public NFL APIs, detects missed FGs and PATs, and posts kicker, distance, result, clock, score, and season tallies. GitHub Actions runs it on game days.",
    outcome:
      "A live side project that ships without babysitting. Repo: github.com/kalb2/nfl-missed-kick-bot.",
    tools: ["TypeScript", "ESPN API", "GitHub Actions", "X API"],
    pattern: "slash",
    cardImage: {
      src: "/projects/cards/nfl-missed-kick-bot.webp",
      alt: "Example post from the NFL Missed Kick Bot announcing a missed field goal with kicker, distance, result, and score",
    },
  },
  {
    slug: "north-shore-current",
    number: "007",
    title: "The North Shore Current",
    tagline: "A 5-minute local briefing, treated like a product.",
    angle: "Utah County community briefing.",
    links: [],
    problem:
      "Local coverage around Saratoga Springs, Lehi, and Eagle Mountain is fragmented. Neighbors still want a simple current: what happened, what is coming, and what is worth knowing.",
    built:
      "A local briefing for northern Utah County on a repeatable cadence. Editorial judgment plus the same systems thinking used on CS tools: a defined audience, a list, and a short format people actually open.",
    outcome:
      "Neighbors in Saratoga Springs, Lehi, and Eagle Mountain get a short briefing they can count on. The work is a product with a cadence, not a one-off demo.",
    tools: ["Newsletter", "Editorial", "Utah County"],
    pattern: "columns",
    cardImage: {
      src: "/projects/cards/north-shore-current.webp",
      alt: "Screenshot of The North Shore Current newsletter signup page, a free weekly local briefing for Saratoga Springs, Lehi, and Eagle Mountain",
    },
  },
  {
    slug: "this-site",
    number: "008",
    title: "This Site",
    tagline: "Circular Design inspired system, built for CSM, AI consulting, and shipped apps.",
    angle: "The portfolio, kept current.",
    links: [{ label: "GitHub", href: "https://github.com/kalb2" }],
    problem:
      "A static resume rarely shows how an Enterprise CSM thinks about systems, local AI workflows, and shipping real software.",
    built:
      "A clean Next.js App Router + TypeScript + Tailwind site built on a Nike Circular Design inspired grid (bordered cells, lined headlines, card handles, section breaks, and automated Playwright + Vitest checks).",
    outcome:
      "One fast home for Enterprise CSM experience at CoderPad, Utah County local AI consulting, and shipped iOS and web builds.",
    tools: ["Next.js", "TypeScript", "Tailwind", "Playwright"],
    pattern: "steps",
    cardImage: {
      src: "/projects/cards/this-site.webp",
      alt: "Screenshots of kalebjensen.com on desktop and mobile",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
