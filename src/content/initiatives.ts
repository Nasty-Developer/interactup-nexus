import { site, partnerMessages } from "@/content/site";

export type CostType = "free" | "paid" | "invite";
export type CategoryKey =
  | "speaking"
  | "wellness"
  | "network"
  | "startup"
  | "theatre"
  | "career"
  | "industry";
export type ApplyType = "form" | "whatsapp" | "linkedin" | "community";
export type Commitment = "weekly" | "biweekly" | "weekend" | "monthly" | "lifetime" | "project";

export type Initiative = {
  slug: string;
  name: string;
  categories: CategoryKey[];
  cost: string;
  costType: CostType;
  cadence: string;
  commitment: Commitment;
  summary: string;
  detail: string;
  benefits: string[];
  applyUrl: string;
  applyLabel: string;
  applyType: ApplyType;
  trainers?: string[];
  /** Which InteractUp ecosystem card this programme sits under, as published. */
  ecosystem: string;
  /** Where the description came from. Every programme below is current. */
  source: string;
  /** A known quirk of InteractUp's own application route, verified on the link. */
  caveat?: string;
  status: "current";
};

export const categories: { key: CategoryKey; label: string; blurb: string }[] = [
  { key: "speaking", label: "Public speaking", blurb: "Stage fear, impromptu rounds, fluency" },
  { key: "wellness", label: "Wellness", blurb: "Peer support and mental wellbeing" },
  { key: "network", label: "Networking", blurb: "Zero-ego peer circles" },
  { key: "startup", label: "Entrepreneurship", blurb: "Founders, MVPs, co-founders" },
  { key: "theatre", label: "Theatre", blurb: "Scripts, voice, creative expression" },
  { key: "career", label: "Professional development", blurb: "Brand, casing, peer teaching" },
  { key: "industry", label: "Live industry projects", blurb: "Audits, research, campus drives" },
];

const SRC_SITE = "interactup.in homepage, 17 Dec 2026";
const SRC_PORTAL = "interactup.in application portal, 17 Dec 2026";

/**
 * Fourteen programme pages mapping to the thirteen ecosystems InteractUp lists on
 * its homepage. Fluency Sessions and Weekend Active Showcases share one ecosystem
 * card upstream but run on different schedules, so they keep separate pages here.
 */
export const initiatives: Initiative[] = [
  {
    slug: "connect-circle",
    name: "Connect Circle",
    ecosystem: "Friendships & Wellbeing",
    categories: ["wellness", "network"],
    cost: "Free",
    costType: "free",
    cadence: "Bi-weekly",
    commitment: "biweekly",
    summary:
      "Warm, supportive peer circles where strangers become real friends, helping members beat stress, isolation and loneliness.",
    detail:
      "Curated batches of 10–12 peers share university experiences, life bottlenecks and weekly wins in a safe, judgement-free virtual circle. Designed for mental wellness.",
    benefits: [
      "Curated peer connects",
      "Bi-weekly online wellness catch-ups",
      "Offline social meetups",
      "Lifetime supportive friendships",
    ],
    applyUrl: "https://forms.gle/EJ5njy2RpcLyCZdo7",
    applyLabel: "Apply to Connect Circle",
    applyType: "form",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "fluency-sessions",
    name: "Fluency Sessions",
    ecosystem: "Fluency & Weekend Sessions",
    categories: ["speaking"],
    cost: "Free coaching",
    costType: "free",
    cadence: "Weekly batches",
    commitment: "weekly",
    summary:
      "Interactive small-group sessions led by certified trainer Mrs. Shweta Shukla to eliminate public speaking anxiety and stage fear.",
    detail:
      "Conquer speaking anxiety in structured impromptu debates. Batch size is strictly limited to four participants to ensure highly personalised diagnostic feedback.",
    benefits: [
      "Three intensive slots (Mon, Wed, Fri)",
      "Impromptu speaking games",
      "Active body-language tutoring",
      "Verified winner badges",
    ],
    applyUrl: "https://forms.gle/SZy3e6jAoV2F4b1NA",
    applyLabel: "Apply to Fluency Sessions",
    applyType: "form",
    trainers: ["Mrs. Shweta Shukla"],
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "linkedin-branding",
    name: "LinkedIn Personal Branding",
    ecosystem: "Profile & Audience Growth",
    categories: ["career"],
    cost: "₹2,500",
    costType: "paid",
    cadence: "Lifetime access",
    commitment: "lifetime",
    summary:
      "Structured profile optimisation, organic LinkedIn reach growth, CV reviews and collaborative professional visibility.",
    detail:
      "Weekly content prompts, profile audit directories and organic amplification lists. Requires mutual support and zero-jealousy engagement.",
    benefits: [
      "Organic feed boosting support",
      "Detailed profile header audits",
      "Algorithm updates",
      "Joint mastermind sessions",
      "Lifetime career alliances",
    ],
    applyUrl: "https://lnkd.in/dD9iUi76",
    applyLabel: "Join the paid programme",
    applyType: "linkedin",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "mind-nutrients",
    name: "Mind Nutrients",
    ecosystem: "Valuations, AI & Strategy",
    categories: ["wellness", "career"],
    cost: "Invite only",
    costType: "invite",
    cadence: "Weekly sessions",
    commitment: "weekly",
    summary:
      "Invite-only peer sessions teaching hard skills: financial valuations, the latest AI updates, AI tools and practical business strategy.",
    detail:
      "Close-knit learning circles of six to seven members. Every week each member studies a new concept and teaches it in ten minutes, forcing rapid upskilling.",
    benefits: [
      "Six complex topics in one hour weekly",
      "Refine presentation skills",
      "Practise structuring thoughts",
      "Lifelong intellectual bonds",
    ],
    applyUrl: "https://forms.gle/HPDf9FKAobU9k91t7",
    applyLabel: "Apply for invite allocation",
    applyType: "form",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "startup-group",
    name: "Start-Up Group",
    ecosystem: "Funding Expos & Summits",
    categories: ["startup"],
    cost: "Free",
    costType: "free",
    cadence: "Weekly check-ins",
    commitment: "weekly",
    summary:
      "A founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas and business exposure.",
    detail:
      "Commit to testing your ideas in real time. Brainstorm marketing strategies, build minimum viable products and get support from fellow builders.",
    benefits: [
      "Mentorship directories",
      "Fundraising strategy worksheets",
      "Co-founder matchmaker",
      "Operational accountability partners",
    ],
    applyUrl: `${site.whatsapp}?text=${encodeURIComponent(
      "Hi! I'm interested in joining the InteractUp Start-Up Group.",
    )}`,
    applyLabel: "Message the startup team",
    applyType: "whatsapp",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "blueprint-syndicate",
    name: "Blueprint Syndicate",
    ecosystem: "Build & Test New Ideas",
    categories: ["startup", "career"],
    cost: "Free partner programme",
    costType: "free",
    cadence: "Execution-based",
    commitment: "weekly",
    summary:
      "A collaborative innovation syndicate where builders design business models, prototype concepts and test new ideas live.",
    detail:
      "Hands-on team ownership. Dive into project management, team leading, visual marketing and operations design.",
    benefits: [
      "Direct core-team operations experience",
      "Portfolio-building projects",
      "Leadership mentorship",
      "Shaping grassroots community growth",
    ],
    applyUrl: "https://forms.gle/HYiU5XBBmQqhFTzx6",
    applyLabel: "Apply as a partner",
    applyType: "form",
    caveat:
      "Tested on 17 December 2026: this form redirects to a Google sign-in, so you need to be signed in to a Google account to open it.",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "theatre-creative-arts",
    name: "Theatre & Creative Arts",
    ecosystem: "Stage Acting & Expression",
    categories: ["theatre", "speaking"],
    cost: "Free",
    costType: "free",
    cadence: "Weekend practice",
    commitment: "weekend",
    summary:
      "Expressive stage acting, storytelling and scriptwriting collectives that build vocal projection and natural stage presence.",
    detail:
      "Open to absolute beginners. Practise creative expression, verbal projection and interactive storytelling through virtual script-reading rounds.",
    benefits: [
      "Virtual script workshops",
      "Creative performance rounds",
      "Body-language exercises",
      "A welcoming community of creatives",
    ],
    applyUrl: "https://forms.gle/PW6s6u4vn4RMKpxs8",
    applyLabel: "Join the theatre collective",
    applyType: "form",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "interactup-social",
    name: "InteractUp Social",
    ecosystem: "Schools & Community Care",
    categories: ["network", "wellness"],
    cost: "Free impact group",
    costType: "free",
    cadence: "Monthly projects",
    commitment: "monthly",
    summary:
      "Grassroots social welfare drives across schools and local communities delivering education support and civic impact.",
    detail:
      "Join young changemakers to drive tangible positive impact. Address local challenges while building deep empathy and leadership values.",
    benefits: [
      "Local volunteer chapters",
      "Leadership roles",
      "Organic networking",
      "Certified community welfare badges",
    ],
    applyUrl: site.community,
    applyLabel: "Join the community",
    applyType: "community",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "weekend-active-showcases",
    name: "Weekend Active Showcases",
    ecosystem: "Fluency & Weekend Sessions",
    categories: ["speaking", "network"],
    cost: "Free community",
    costType: "free",
    cadence: "Every weekend",
    commitment: "weekend",
    summary:
      "Weekend debates, speech contests and open fluency rounds. The direct gateway to the community Inner Circle.",
    detail:
      "Fun speaking games on Saturday and Sunday. Consistent attendance secures CV review credits, senior mentorship circles and offline local meetups.",
    benefits: [
      "Weekly speech and debate challenges",
      "Guest speaker workshops",
      "Verified winner certificates",
      "Unlock Inner Circle status",
    ],
    applyUrl: site.community,
    applyLabel: "Join the community",
    applyType: "community",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "core-student-community",
    name: "Core Student Community",
    ecosystem: "Mock Interviews & Contests",
    categories: ["speaking", "career"],
    cost: "Free",
    costType: "free",
    cadence: "Ongoing competitions",
    commitment: "weekend",
    summary:
      "Mock interviews, national speaking competitions and peer learning across every academic stream to build real-world confidence.",
    detail:
      "The entry room for students across engineering, medical, law, management, commerce, arts and sciences. Impromptu rounds, mock press conferences and mock interviews run continuously, and the weekly competition announcements are posted in the official community group.",
    benefits: [
      "Impromptu debates and stage presence rounds",
      "Mock interviews and mock press formats",
      "Certified winner badges",
      "Peer learning across every stream",
    ],
    applyUrl: site.community,
    applyLabel: "Join the student community",
    applyType: "community",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "interactup-professionals",
    name: "InteractUp Professionals",
    ecosystem: "Networking & Career Moves",
    categories: ["network", "career"],
    cost: "Free",
    costType: "free",
    cadence: "City meetups",
    commitment: "monthly",
    summary:
      "Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions and insights.",
    detail:
      "Two routes into the professionals network, both published on InteractUp's portal: a city meetup list for local working-professional gatherings, and a corporate and referrals route that unlocks cross-industry chapters. Domain communities span engineering, medical, law, management, finance and tech.",
    benefits: [
      "Local city networking meetups",
      "Cross-industry corporate chapters and referrals",
      "Domain communities across every field",
      "A saving and investment community",
    ],
    applyUrl: "https://forms.gle/VrsZXdP883nYTSEh6",
    applyLabel: "Join a city meetup",
    applyType: "form",
    source: SRC_PORTAL,
    status: "current",
  },
  {
    slug: "live-projects",
    name: "Live Projects",
    ecosystem: "Audits, Research & Corporate",
    categories: ["industry", "career"],
    cost: "Free to apply",
    costType: "free",
    cadence: "Project based",
    commitment: "project",
    summary:
      "Multi-city industry assignments: stock audits, mystery and fixed asset audits, market research and direct corporate collaborations.",
    detail:
      "Vetted pan-India cohorts of multidisciplinary student leaders execute structured on-ground assignments across Indian cities: on-ground customer experience evaluations, branch service-quality checks, physical asset verification and SKU-level reconciliation. Corporate partners commission the work through InteractUp's official WhatsApp line.",
    benefits: [
      "Real client-facing field experience",
      "Trained, supervised pan-India teams",
      "Disciplined reporting and reconciliation",
      "A track record across audits and research",
    ],
    applyUrl: `${site.whatsapp}?text=${encodeURIComponent(partnerMessages.liveProject)}`,
    applyLabel: "Enquire about a live project",
    applyType: "whatsapp",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "inspire-talk",
    name: "InspireTalk (Leadership)",
    ecosystem: "Leaders & Founders",
    categories: ["speaking", "career"],
    cost: "Free",
    costType: "free",
    cadence: "Monthly sessions",
    commitment: "monthly",
    summary:
      "Exclusive speaker sessions where industry leaders, VPs and founders share candid execution playbooks and career lessons.",
    detail:
      "The archive already includes sessions with a VP at Bain & Company, a VP at Paytm, an HR lead at Volvo India, and a CA and CFA masterclass. Sessions are announced in the official community group and the recordings join the event gallery.",
    benefits: [
      "Candid execution playbooks",
      "Case interview and casing frameworks",
      "Recruitment psychology and CV reviews",
      "Access to the full talk archive",
    ],
    applyUrl: site.community,
    applyLabel: "Get talk announcements",
    applyType: "community",
    source: SRC_SITE,
    status: "current",
  },
  {
    slug: "interactup-international",
    name: "InteractUp International",
    ecosystem: "Global Delegates & Summits",
    categories: ["network", "career"],
    cost: "Free",
    costType: "free",
    cadence: "Monthly global meets",
    commitment: "monthly",
    summary:
      "Monthly international youth conferences uniting delegates across countries for global dialogue, summits and cross-border exchanges.",
    detail:
      "InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network and collaborate across time zones. Selected campus students also receive international delegation opportunities through partner colleges.",
    benefits: [
      "Monthly online global meets",
      "Open speaking cohorts across time zones",
      "Cross-border collaboration",
      "Delegation pathways via partner campuses",
    ],
    applyUrl: site.community,
    applyLabel: "Ask about global meets",
    applyType: "community",
    source: SRC_SITE,
    status: "current",
  },
];

export const getInitiative = (slug: string) => initiatives.find((i) => i.slug === slug);

export const costLabel: Record<CostType, string> = {
  free: "Free",
  paid: "Paid",
  invite: "Invite only",
};

/** InteractUp's own count of ecosystem cards on its homepage. */
export const ecosystemCount = 13;
