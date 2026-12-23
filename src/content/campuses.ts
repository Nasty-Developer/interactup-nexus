import { partnerMessages, site } from "@/content/site";

/**
 * Every value below is quoted from interactup.in on 17 December 2026.
 * InteractUp publishes a national chapter count and a list of cities where its
 * live projects run. It does NOT publish a chapter count per city, so this
 * project never shows one. The visualisation is schematic, not geographic.
 */
export const nationalReach = {
  chapters: "45+",
  cities: "45+",
  members: "6,000+",
  fellowshipStudents: "850+",
  verifiedOn: "interactup.in, 17 December 2026",
  caveat:
    "InteractUp publishes one national figure (45+ campus chapters) and a separate list of cities where live projects run. Per-city chapter counts are not published, so none are shown here.",
} as const;

export type CampusNode = {
  id: string;
  label: string;
  kind: "metro" | "cluster";
  /** The exact claim this node rests on. */
  evidence: string;
  /** Programmes InteractUp says run through campuses. */
  programmes: string[];
  detail: string;
};

export const campusNodes: CampusNode[] = [
  {
    id: "delhi-ncr",
    label: "Delhi NCR",
    kind: "metro",
    evidence: "Named in InteractUp's live project reach",
    programmes: ["Live projects", "University immersion"],
    detail:
      "Home of the flagship University Immersion Programme, the Real Delhi Market Challenge and curated heritage and governance exposure for visiting cohorts.",
  },
  {
    id: "mumbai",
    label: "Mumbai",
    kind: "metro",
    evidence: "Named in InteractUp's live project reach",
    programmes: ["Live projects", "Campus activation"],
    detail:
      "Listed among the cities where InteractUp's multidisciplinary cohorts run field audits and market research.",
  },
  {
    id: "bengaluru",
    label: "Bengaluru",
    kind: "metro",
    evidence: "Named in InteractUp's live project reach and event gallery",
    programmes: ["Live projects", "Professionals meetups"],
    detail:
      "Appears both in the live project city list and in the event archive as the host city of a working-professionals meetup.",
  },
  {
    id: "pune",
    label: "Pune",
    kind: "metro",
    evidence: "Named in InteractUp's live project reach",
    programmes: ["Live projects", "Campus activation"],
    detail:
      "Listed among the cities where InteractUp's field audit and campus activation work has run.",
  },
  {
    id: "kolkata",
    label: "Kolkata",
    kind: "metro",
    evidence: "Named in InteractUp's live project reach",
    programmes: ["Live projects", "Campus activation"],
    detail:
      "Listed among the cities where InteractUp's field audit and campus activation work has run.",
  },
  {
    id: "tier-2-3",
    label: "Tier-2 & Tier-3 hubs",
    kind: "cluster",
    evidence: "InteractUp publishes a Tier-2/3 hub group and an 850+ student fellowship",
    programmes: ["Equal Expression Fellowship", "Market research"],
    detail:
      "InteractUp runs a Tier-2 and Tier-3 Equal Expression Fellowship: sponsored, fully free speech coaching and English fluency cohorts for over 850 students from small-town colleges. Individual hub cities are not published, so this node stays a group rather than naming places InteractUp has not named.",
  },
];

/** The seven campus benefits InteractUp publishes for partner colleges. */
export const campusBenefits = [
  {
    title: "Skill & leadership competitions",
    body: "Structured campus competitions built to cultivate soft skills, leadership and future-leader readiness across every academic discipline.",
  },
  {
    title: "Campus R&D",
    body: "Campus management can collaborate with InteractUp's research on new skill workflows and deploy proven student-support techniques.",
  },
  {
    title: "Campus live projects",
    body: "Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact.",
  },
  {
    title: "Campus internships",
    body: "Curated internship pathways aligned to campus schedules and student specialisations across every stream.",
  },
  {
    title: "International delegation exposure",
    body: "Selected campus students receive exclusive international delegation opportunities through InteractUp International's monthly meets.",
  },
  {
    title: "Campus immersion programmes",
    body: "Structured immersion programmes, including flagship cohorts like the New Delhi edition, hosted for partner campuses and student delegates.",
  },
  {
    title: "Evolving benefits",
    body: "InteractUp discloses additional benefits to official partner colleges directly as new national initiatives and summits roll out.",
  },
];

export const chapterEnquiry = `${site.whatsapp}?text=${encodeURIComponent(partnerMessages.campus)}`;
