import { site, partnerMessages } from "@/content/site";

export type OpportunityType =
  | "competition"
  | "live-project"
  | "internship"
  | "volunteering"
  | "event"
  | "global"
  | "institutional";

export type OpportunityStatus = "open" | "rolling" | "archived";

export type Opportunity = {
  id: string;
  title: string;
  type: OpportunityType;
  status: OpportunityStatus;
  /** One line a judge or a student can act on. */
  summary: string;
  detail: string;
  /** Where the claim comes from. */
  source: string;
  /** InteractUp's own route for this item. */
  href: string;
  hrefLabel: string;
  commitment: string;
  cost: string;
  tags: string[];
  /** Only set where InteractUp publishes it. */
  cohort?: string;
};

export const opportunityTypes: {
  key: OpportunityType | "all";
  label: string;
  blurb: string;
}[] = [
  { key: "all", label: "Everything", blurb: "Every verified route in" },
  { key: "competition", label: "Competitions", blurb: "Speak, debate, case" },
  { key: "live-project", label: "Live projects", blurb: "Audits, research, drives" },
  { key: "internship", label: "Internships", blurb: "Pathways and freelancing" },
  { key: "volunteering", label: "Volunteering", blurb: "Impact and core teams" },
  { key: "event", label: "Events", blurb: "Talks, battles, meetups" },
  { key: "global", label: "Global", blurb: "International meets" },
  { key: "institutional", label: "For institutions", blurb: "Colleges and companies" },
];

export const opportunityStatuses: {
  key: OpportunityStatus | "all";
  label: string;
}[] = [
  { key: "all", label: "Any status" },
  { key: "open", label: "Open now" },
  { key: "rolling", label: "Always open" },
  { key: "archived", label: "Archived" },
];

const SRC_SITE = "interactup.in homepage, 17 Dec 2026";
const SRC_PORTAL = "interactup.in application portal, 17 Dec 2026";
const SRC_GALLERY = "interactup.in event gallery, 17 Dec 2026";
const SRC_LP = "interactup.in live projects panel, 17 Dec 2026";
const SRC_FAQ = "interactup.in public speaking FAQ, 17 Dec 2026";

/**
 * Every entry below is taken from InteractUp's own published material. Nothing is
 * invented, and nothing is presented as "open now" unless InteractUp says so.
 * Live project status is copied from the status label InteractUp puts on each
 * track: "✓ Past Live Project" becomes archived, "★ Live Project Track" becomes open.
 */
export const opportunities: Opportunity[] = [
  // ---------- live projects ----------
  {
    id: "market-research",
    title: "Pan-India Market & Youth Research",
    type: "live-project",
    status: "open",
    cohort: "45+ Campus Research Network",
    summary:
      "Primary field surveys, retail shelf-checks, competitor benchmarking and Gen-Z consumer insights across Tier-1, 2 and 3 cities.",
    detail:
      "Structured primary field surveys, retail shelf checks, competitor benchmarking and authentic Gen-Z and campus consumer insights gathered across Tier-1, Tier-2 and Tier-3 cities.",
    source: SRC_LP,
    href: `${site.whatsapp}?text=${encodeURIComponent(partnerMessages.liveProject)}`,
    hrefLabel: "Enquire on WhatsApp",
    commitment: "Project based",
    cost: "Commissioned by the partner",
    tags: ["research", "field", "pan-india"],
  },
  {
    id: "campus-activation",
    title: "Campus Activation & Youth Awareness",
    type: "live-project",
    status: "open",
    cohort: "National Corporate & Skill Teams",
    summary:
      "Youth awareness campaigns, campus ambassador sprints, product sampling and interactive workshops across premier colleges.",
    detail:
      "High-trust youth awareness campaigns, campus ambassador sprints, product sampling and interactive workshops reaching 6,000+ community members across premier Indian colleges.",
    source: SRC_LP,
    href: `${site.whatsapp}?text=${encodeURIComponent(partnerMessages.brand)}`,
    hrefLabel: "Enquire on WhatsApp",
    commitment: "Campaign based",
    cost: "Commissioned by the partner",
    tags: ["campus", "awareness", "activation"],
  },
  {
    id: "managed-competitions",
    title: "Managed Corporate Competitions",
    type: "live-project",
    status: "open",
    cohort: "Turnkey Competition Operations",
    summary:
      "End-to-end national case challenges, pitch battles and talent scouting contests, from problem design to industry jury panels.",
    detail:
      "End-to-end execution of flagship national case challenges, pitch battles and talent scouting contests: problem design, campus outreach, operations and industry jury panels.",
    source: SRC_LP,
    href: `${site.whatsapp}?text=${encodeURIComponent(partnerMessages.brand)}`,
    hrefLabel: "Enquire on WhatsApp",
    commitment: "Event based",
    cost: "Commissioned by the partner",
    tags: ["competition", "operations", "corporate"],
  },
  {
    id: "mystery-audit",
    title: "Mystery Audit",
    type: "live-project",
    status: "archived",
    cohort: "Pan-India Multidisciplinary Cohort",
    summary:
      "On-ground customer experience evaluations, branch service-quality checks and compliance reporting across Indian cities.",
    detail:
      "On-ground customer experience evaluations, branch service-quality checks and compliance reporting executed across multiple Indian cities by trained student and campus observers. InteractUp labels this track as a past live project.",
    source: SRC_LP,
    href: `${site.whatsapp}?text=${encodeURIComponent(partnerMessages.liveProject)}`,
    hrefLabel: "Commission a similar project",
    commitment: "Completed track",
    cost: "Completed",
    tags: ["audit", "mystery shopping", "compliance"],
  },
  {
    id: "fixed-asset-audit",
    title: "Fixed Asset Audit",
    type: "live-project",
    status: "archived",
    cohort: "Pan-India Audit & Operations Taskforce",
    summary:
      "Physical asset verification, asset tagging, serial reconciliation and branch condition reporting.",
    detail:
      "Physical asset verification, asset tagging, serial reconciliation and branch condition reporting across distributed corporate offices, clinics and retail locations. InteractUp labels this track as a past live project.",
    source: SRC_LP,
    href: `${site.whatsapp}?text=${encodeURIComponent(partnerMessages.liveProject)}`,
    hrefLabel: "Commission a similar project",
    commitment: "Completed track",
    cost: "Completed",
    tags: ["audit", "assets", "operations"],
  },
  {
    id: "stock-audit",
    title: "Stock Audit",
    type: "live-project",
    status: "archived",
    cohort: "Trained Pan-India Field Audit Teams",
    summary:
      "Physical inventory counting, SKU-level reconciliation, expiry and damage checks, warehouse verification.",
    detail:
      "Physical inventory counting, SKU-level reconciliation, expiry and damage checks, and warehouse verification across regional hubs with disciplined reporting. InteractUp labels this track as a past live project.",
    source: SRC_LP,
    href: `${site.whatsapp}?text=${encodeURIComponent(partnerMessages.liveProject)}`,
    hrefLabel: "Commission a similar project",
    commitment: "Completed track",
    cost: "Completed",
    tags: ["audit", "inventory", "warehouse"],
  },

  // ---------- competitions ----------
  {
    id: "impromptu-debates",
    title: "Impromptu debates & stage presence",
    type: "competition",
    status: "rolling",
    summary:
      "A surprise topic, two minutes on the clock, a certified winner badge. InteractUp lists this as an active competition.",
    detail:
      "Register for a quick, friendly impromptu speaking challenge. Get a surprise topic, share your ideas in two minutes and claim your certified winner badge.",
    source: "interactup.in competition panel, 17 Dec 2026",
    href: site.community,
    hrefLabel: "Join the community group",
    commitment: "Weekly rounds",
    cost: "Free",
    tags: ["impromptu", "speaking", "badges"],
  },
  {
    id: "casing-challenge",
    title: "Collaborative soft-skills casing challenge",
    type: "competition",
    status: "rolling",
    summary:
      "Solve practical business and social problems in friendly groups of three, listed as an ongoing challenge.",
    detail:
      "Practical business and social problems solved in friendly groups of three. Built for team leadership, active communication and confident collaboration.",
    source: "interactup.in competition panel, 17 Dec 2026",
    href: site.community,
    hrefLabel: "Join the community group",
    commitment: "Ongoing",
    cost: "Free",
    tags: ["casing", "teamwork", "case"],
  },
  {
    id: "weekly-speaking-battle",
    title: "Weekly Speaking Battle",
    type: "competition",
    status: "archived",
    summary:
      "Weekend active showcases where builders practise impromptu debates under Mrs. Shweta Shukla's coaching.",
    detail:
      "A weekend battle format archived in InteractUp's event gallery. Winners receive verified certificates, and consistent attendance unlocks Inner Circle status.",
    source: SRC_GALLERY,
    href: "/experience/gallery",
    hrefLabel: "See it in the archive",
    commitment: "Weekend",
    cost: "Free",
    tags: ["debate", "weekend", "archive"],
  },
  {
    id: "orators-arena",
    title: "The Orator's Arena Tournament",
    type: "competition",
    status: "archived",
    summary: "A tournament format archived in the event gallery.",
    detail:
      "A tournament round archived in InteractUp's event gallery alongside the intense speaking battle and turncoat formats.",
    source: SRC_GALLERY,
    href: "/experience/gallery",
    hrefLabel: "See it in the archive",
    commitment: "Tournament",
    cost: "Free",
    tags: ["oratory", "tournament", "archive"],
  },

  // ---------- internships ----------
  {
    id: "internship-pathways",
    title: "Internships & freelancing pathways",
    type: "internship",
    status: "rolling",
    summary:
      "Curated internship pathways aligned to campus schedules and student specialisations across every stream.",
    detail:
      "InteractUp publishes internship and freelancing pathways as part of its student track, aligned to campus schedules and specialisations across engineering, medical, law, management, commerce and arts. Individual roles are announced to members rather than listed publicly, so this page links to the official community instead of inventing a listing.",
    source: SRC_SITE,
    href: site.community,
    hrefLabel: "Ask in the community",
    commitment: "Varies by role",
    cost: "Free to access",
    tags: ["internship", "freelancing", "careers"],
  },

  // ---------- volunteering ----------
  {
    id: "blueprint-partners",
    title: "Blueprint Syndicate partners",
    type: "volunteering",
    status: "open",
    summary:
      "Join the core team to co-create, structure and launch new community projects.",
    detail:
      "Hands-on team ownership across project management, team leading, visual marketing and operations design. Applications go through InteractUp's partner form.",
    source: SRC_SITE,
    href: "https://forms.gle/HYiU5XBBmQqhFTzx6",
    hrefLabel: "Apply as a partner",
    commitment: "Weekly",
    cost: "Free",
    tags: ["core team", "operations", "projects"],
  },
  {
    id: "theatre-volunteering",
    title: "Theatre collective volunteering",
    type: "volunteering",
    status: "open",
    summary:
      "Write, read scripts and act in live meetups with the theatre collective.",
    detail:
      "InteractUp's portal describes this route as volunteering for writing, script-reading and live acting meetups. Open to absolute beginners.",
    source: SRC_PORTAL,
    href: "https://forms.gle/PW6s6u4vn4RMKpxs8",
    hrefLabel: "Volunteer for theatre",
    commitment: "Weekend",
    cost: "Free",
    tags: ["theatre", "writing", "performance"],
  },
  {
    id: "ngo-volunteer",
    title: "Volunteer with the NGO",
    type: "volunteering",
    status: "rolling",
    summary:
      "Community welfare and social impact work. InteractUp runs a Round 1 selection process.",
    detail:
      "InteractUp Social is the grassroots welfare arm: donation drives, youth mental health support and community service. Volunteering enquiries go to the official WhatsApp line and include a Round 1 selection step.",
    source: SRC_SITE,
    href: `${site.whatsapp}?text=${encodeURIComponent(site.volunteerMessage)}`,
    hrefLabel: "Message the team",
    commitment: "Tenure based",
    cost: "Unpaid role",
    tags: ["social impact", "ngo", "welfare"],
  },

  // ---------- events ----------
  {
    id: "inspire-talk-series",
    title: "InspireTalk leadership series",
    type: "event",
    status: "rolling",
    summary:
      "Speaker sessions with industry leaders, VPs and founders. The archive already holds seven leader talks.",
    detail:
      "Past speakers in the archive include a VP at Bain & Company, a VP at Paytm, an HR lead at Volvo India, and a CA and CFA masterclass. New sessions are announced in the official community group.",
    source: SRC_GALLERY,
    href: site.community,
    hrefLabel: "Get session announcements",
    commitment: "Monthly",
    cost: "Free",
    tags: ["talks", "leadership", "careers"],
  },
  {
    id: "bangalore-meetup",
    title: "Professional meetup, Bangalore",
    type: "event",
    status: "archived",
    summary:
      "A city meetup for working professionals, archived in the event gallery.",
    detail:
      "An offline city meetup for working professionals, archived in InteractUp's event gallery. New city meetups are coordinated through the professionals network form.",
    source: SRC_GALLERY,
    href: "https://forms.gle/VrsZXdP883nYTSEh6",
    hrefLabel: "Join the city meetup list",
    commitment: "One session",
    cost: "Free",
    tags: ["meetup", "professionals", "bangalore"],
  },

  // ---------- global ----------
  {
    id: "international-meets",
    title: "InteractUp International monthly meets",
    type: "global",
    status: "rolling",
    summary:
      "Online monthly global meets and open speaking cohorts so participants worldwide can speak and collaborate across time zones.",
    detail:
      "InteractUp International hosts monthly international youth conferences uniting delegates across countries for global dialogue, summits and cross-border exchanges. Selected campus students also receive delegation opportunities through partner colleges.",
    source: SRC_FAQ,
    href: site.community,
    hrefLabel: "Ask about global meets",
    commitment: "Monthly",
    cost: "Free",
    tags: ["global", "delegates", "summits"],
  },

  // ---------- institutional ----------
  {
    id: "college-chapter",
    title: "Launch an official college chapter",
    type: "institutional",
    status: "open",
    summary:
      "Campus competitions, skill research, internships and international delegation pathways for partner colleges.",
    detail:
      "Partner with InteractUp's national committees to bring verified campus visibility, student-support R&D, live industry projects, curated internships and international delegation pathways to students on your campus. InteractUp routes chapter enquiries through its official WhatsApp line.",
    source: SRC_SITE,
    href: `${site.whatsapp}?text=${encodeURIComponent(partnerMessages.campus)}`,
    hrefLabel: "Request chapter details",
    commitment: "Academic year",
    cost: "Discussed per campus",
    tags: ["campus", "partnership", "institutions"],
  },
  {
    id: "university-immersion",
    title: "University Immersion Programme, New Delhi",
    type: "institutional",
    status: "open",
    summary:
      "Two to seven day experiential programmes in New Delhi for cohorts of 20 or more, from ₹3,000 per student per day.",
    detail:
      "Applied simulations, facilitated debriefs, 360-degree observation and faculty insights, plus the flagship Real Delhi Market Challenge and curated city exposure. Customisable per department for deans, IQAC and placement cells.",
    source: "interactup.in/immersion, 17 Dec 2026",
    href: "/programmes/immersion",
    hrefLabel: "Read the immersion page",
    commitment: "2–7 days",
    cost: "From ₹3,000 / student / day",
    tags: ["immersion", "delhi", "institutions"],
  },
];
