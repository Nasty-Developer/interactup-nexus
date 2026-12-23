import { initiatives, type Initiative } from "@/content/initiatives";
import { site, partnerMessages } from "@/content/site";

/**
 * InteractUp Guide — local, knowledge-based assistant.
 *
 * There is no model and no network call. Every answer below is assembled from
 * the same verified content the pages render, so the Guide cannot invent a
 * programme, a price or a partnership. Matching is deterministic keyword
 * scoring, which means an unknown question gets an honest fallback instead of
 * a confident guess.
 */

export type GuideLink = { label: string; href: string; external?: boolean };

export type GuideAnswer = {
  text: string;
  links: GuideLink[];
  followUps?: string[];
};

export type GuideIntent = {
  id: string;
  /** Phrases are matched against the normalised question. Longer wins. */
  keywords: string[];
  answer: () => GuideAnswer;
};

const wa = (message?: string) => (message ? `${site.whatsapp}?text=${encodeURIComponent(message)}` : site.whatsapp);

const find = (slug: string): Initiative | undefined => initiatives.find((i) => i.slug === slug);

const programmeLink = (slug: string): GuideLink => {
  const p = find(slug);
  return { label: p ? `${p.name} — details` : "Programme", href: `/initiatives/${slug}` };
};

const freeOnes = () => initiatives.filter((i) => i.costType === "free");

export const guideIntents: GuideIntent[] = [
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "namaste", "good morning", "good evening", "start"],
    answer: () => ({
      text: "Hello. I am the InteractUp Guide, a local assistant built from InteractUp's published programme pages. I can point you to the right programme, explain how joining works, or help you start a college or brand conversation. What are you trying to do?",
      links: [{ label: "Browse all programmes", href: "/initiatives" }],
      followUps: ["How do I join?", "Which programme suits me?", "Are there free programmes?"],
    }),
  },
  {
    id: "join",
    keywords: ["join", "sign up", "signup", "register", "membership", "member", "become a member", "enrol", "enroll", "how do i get in"],
    answer: () => ({
      text: "There is no paid membership and no account to create. InteractUp runs each programme through its own Google Form or WhatsApp group, and the community group is the front door for debates and weekend rounds. Open the portal to see every destination before you click it.",
      links: [
        { label: "Application portal", href: "/portal" },
        { label: "Official WhatsApp community", href: site.community, external: true },
      ],
      followUps: ["Are there free programmes?", "What happens in a fluency batch?"],
    }),
  },
  {
    id: "free",
    keywords: ["free", "cost", "price", "paid", "money", "fees", "how much", "charges", "expensive"],
    answer: () => ({
      text: `${freeOnes().length} of the ${initiatives.length} programme pages are free to join. The only paid programme is LinkedIn personal branding at ₹2,500 for lifetime access, and Mind Nutrients is invite-only rather than purchasable. Institutional immersion is priced separately, from ₹3,000 per student per day.`,
      links: [
        { label: "All programmes, filtered by cost", href: "/initiatives" },
        programmeLink("linkedin-branding"),
      ],
      followUps: ["What is invite-only?", "Which programme suits me?"],
    }),
  },
  {
    id: "speaking",
    keywords: ["public speaking", "stage fear", "stage fright", "speak", "speaking", "confidence", "fluency", "impromptu", "stammer", "nervous", "communication"],
    answer: () => ({
      text: "Two routes work best together. Fluency Sessions are weekly small-group batches with a certified trainer, capped at four people so everyone speaks. Weekend showcases and speaking battles give you a low-stakes room to use it. If you want a diagnostic first, the Speak Booth gives you a 30-second topic and a read on pace, filler words and topic relevance without signing up for anything.",
      links: [
        { label: "Speak booth", href: "/experience/speak" },
        programmeLink("fluency-sessions"),
        programmeLink("weekend-active-showcases"),
      ],
      followUps: ["Build me a seven-day plan", "Are there free programmes?"],
    }),
  },
  {
    id: "recommend",
    keywords: ["which programme", "suitable", "recommend", "best for me", "suggest", "what should i", "fit", "match", "confused", "help me choose"],
    answer: () => ({
      text: "Three questions is faster than a list. Find Your Circle asks where you are now, what you most want to fix and how much time you have, then shortlists three programmes with the reason each one matched. It also hands you the official application link for every result.",
      links: [
        { label: "Find your circle", href: "/community/circles" },
        { label: "Or browse everything", href: "/initiatives" },
      ],
      followUps: ["Build me a seven-day plan", "Are there free programmes?"],
    }),
  },
  {
    id: "roadmap",
    keywords: ["seven day", "7 day", "roadmap", "plan", "schedule", "routine", "practice plan", "improve over"],
    answer: () => ({
      text: "The Growth Roadmap turns one goal into seven days of small tasks, each tied to a real InteractUp programme, sized to the time you actually have. Progress is saved in your browser only. It is a practice plan, not a certification.",
      links: [{ label: "Open the growth roadmap", href: "/roadmap" }],
      followUps: ["How do I improve my public speaking?", "Which programme suits me?"],
    }),
  },
  {
    id: "college",
    keywords: ["college", "campus", "university", "institution", "chapter", "students at our", "our college", "dean", "placement cell", "iqac", "campus chapter"],
    answer: () => ({
      text: "InteractUp works with colleges through campus chapters and structured immersion programmes in New Delhi. Its published reach is 45+ campus chapters and 45+ cities. Campus collaborations cover competitions, research, live projects, internships and international delegation exposure. Enquiries go to InteractUp's official WhatsApp line with a college-specific message, which is exactly what InteractUp's own campus button sends.",
      links: [
        { label: "Partnerships for institutions", href: "/partnerships" },
        { label: "University immersion", href: "/programmes/immersion" },
        { label: "WhatsApp a college enquiry", href: wa(partnerMessages.campus), external: true },
      ],
      followUps: ["How can my company partner?", "What is the immersion programme?"],
    }),
  },
  {
    id: "brand",
    keywords: ["company", "brand", "corporate", "sponsor", "sponsorship", "csr", "partner", "partnership", "collaborate", "collaboration", "hire", "recruit", "talent", "organisation", "organization"],
    answer: () => ({
      text: "Brands and companies work with InteractUp on managed competitions, youth awareness campaigns and pan-India field projects such as mystery audits, fixed asset audits and stock audits. The reach InteractUp publishes is 6,000+ members across 45+ campuses. Partnership enquiries use InteractUp's official WhatsApp line with a prefilled brief.",
      links: [
        { label: "Partnership overview", href: "/partnerships" },
        { label: "WhatsApp a brand enquiry", href: wa(partnerMessages.brand), external: true },
        { label: "Live project tracks", href: "/initiatives/live-projects" },
      ],
      followUps: ["What live projects exist?", "How can my college collaborate?"],
    }),
  },
  {
    id: "startup",
    keywords: ["startup", "start up", "founder", "co-founder", "cofounder", "idea", "mvp", "entrepreneur", "business", "pitch"],
    answer: () => ({
      text: "Two programmes cover this. The Start-Up Group is the open room for founders and want-to-be founders, run through InteractUp's WhatsApp line. Blueprint Syndicate is the deeper track: co-creating business ideas and co-leading startup projects, by application. Mind Nutrients adds hard skills such as valuations and AI, but it is invite-only.",
      links: [
        programmeLink("startup-group"),
        programmeLink("blueprint-syndicate"),
        programmeLink("mind-nutrients"),
      ],
      followUps: ["Is Blueprint Syndicate free?", "Where do I apply?"],
    }),
  },
  {
    id: "events",
    keywords: ["event", "competition", "contest", "battle", "tournament", "debate", "jam", "mock press", "gallery", "upcoming", "when is"],
    answer: () => ({
      text: "The Opportunity Hub lists everything with a verified status: open, rolling, or archived. Nineteen past sessions are documented in the gallery with their original posters, including leader talks, speaking battles, mock presses and city meetups. InteractUp announces new dates through its community group, so anything not listed here should be treated as unconfirmed.",
      links: [
        { label: "Opportunity hub", href: "/opportunities" },
        { label: "Event gallery", href: "/experience/gallery" },
      ],
      followUps: ["Are there free programmes?", "How do I join?"],
    }),
  },
  {
    id: "career",
    keywords: ["internship", "intern", "job", "career", "placement", "resume", "cv", "linkedin", "freelance", "work experience", "portfolio"],
    answer: () => ({
      text: "Career work runs on two tracks. Live Projects put trained student teams on real pan-India assignments: mystery audits, fixed asset audits, stock audits and market research. LinkedIn Personal Branding is the paid programme for profile, CV and reach. InteractUp Professionals adds cross-industry city meetups and referrals.",
      links: [
        programmeLink("live-projects"),
        programmeLink("linkedin-branding"),
        programmeLink("interactup-professionals"),
      ],
      followUps: ["What live projects exist?", "Are there free programmes?"],
    }),
  },
  {
    id: "live",
    keywords: ["live project", "audit", "research", "field", "corporate project", "real project", "market research"],
    answer: () => ({
      text: "Six live project tracks are documented: mystery audit, fixed asset audit, stock audit, pan-India market and youth research, campus activation, and managed corporate competitions. Three are marked past on InteractUp's own site and three as ongoing tracks. Enquiries go through InteractUp's official WhatsApp line.",
      links: [
        { label: "Live project tracks", href: "/initiatives/live-projects" },
        { label: "WhatsApp a project enquiry", href: wa(partnerMessages.liveProject), external: true },
      ],
      followUps: ["How can my company partner?", "What about internships?"],
    }),
  },
  {
    id: "international",
    keywords: ["international", "global", "abroad", "delegate", "delegation", "summit", "worldwide", "foreign"],
    answer: () => ({
      text: "InteractUp International is the global track: monthly international youth meets and delegation exposure, listed on InteractUp's homepage as part of its global and pan-India ecosystem. Specific dates are announced through the community group rather than published in advance, so I will not guess at them.",
      links: [programmeLink("interactup-international"), { label: "Official site", href: site.official, external: true }],
      followUps: ["How do I join?", "What events are archived?"],
    }),
  },
  {
    id: "wellbeing",
    keywords: ["mental", "wellbeing", "wellness", "anxiety", "lonely", "burnout", "friends", "support", "circle"],
    answer: () => ({
      text: "Connect Circle is the peer-support programme: curated batches of ten to twelve people, bi-weekly, free, built for emotional support and honest conversation rather than networking. InteractUp Social runs the wider social side. Neither is a clinical service, and I would not present it as one.",
      links: [programmeLink("connect-circle"), programmeLink("interactup-social")],
      followUps: ["Which programme suits me?", "Are there free programmes?"],
    }),
  },
  {
    id: "apply",
    keywords: ["apply", "application", "form", "link", "register for", "where do i apply", "portal", "google form"],
    answer: () => ({
      text: "Every route lives in one directory, with the destination named before you click. Most are Google Forms, two are WhatsApp groups, and the LinkedIn branding programme uses a short link. One form, Blueprint Syndicate's, currently redirects to a Google sign-in.",
      links: [
        { label: "Application portal", href: "/portal" },
        { label: "Programme list", href: "/initiatives" },
      ],
      followUps: ["Are there free programmes?", "How do I join?"],
    }),
  },
  {
    id: "contact",
    keywords: ["contact", "whatsapp", "phone", "number", "email", "reach you", "linkedin", "instagram", "social"],
    answer: () => ({
      text: "InteractUp's published channels are its official WhatsApp line, the community group, LinkedIn and Instagram. There is no public email address on the site, so I will not invent one.",
      links: [
        { label: "WhatsApp InteractUp", href: wa(), external: true },
        { label: "Community group", href: site.community, external: true },
        { label: "LinkedIn", href: site.linkedin, external: true },
        { label: "Instagram", href: site.instagram, external: true },
      ],
      followUps: ["How do I join?", "How can my college collaborate?"],
    }),
  },
  {
    id: "committee",
    keywords: ["committee", "team", "who runs", "leadership", "founder", "organiser", "organizer", "core team", "login"],
    answer: () => ({
      text: "The national core committee for the 2026–27 tenure is listed with roles and campuses. The member portal on InteractUp's own site is a separate login; this redesign does not have accounts and does not pretend to.",
      links: [
        { label: "National core committee", href: "/community/committee" },
        { label: "Member portal (official)", href: "/community/team" },
      ],
      followUps: ["How do I join?", "What is this website?"],
    }),
  },
  {
    id: "certificate",
    keywords: ["certificate", "certified", "certification", "credential", "proof"],
    answer: () => ({
      text: "I cannot promise that. InteractUp describes its fluency batches as certified, and that claim is InteractUp's, not this redesign's. Nothing in this site, including the Growth Roadmap, issues a certificate, and completing a roadmap proves nothing to anyone but you.",
      links: [programmeLink("fluency-sessions"), { label: "Official site", href: site.official, external: true }],
      followUps: ["What happens in a fluency batch?", "Are there free programmes?"],
    }),
  },
  {
    id: "about",
    keywords: ["what is this website", "who made", "hackathon", "official website", "redesign", "is this real", "voidarc", "nexus", "about this site", "disclaimer"],
    answer: () => ({
      text: "This is an independent redesign built for the InteractUp Nexus National Hackathon 2026 by Team VOIDARC. It is not InteractUp's official website. Every programme detail, price, statistic and image comes from InteractUp's own published pages, and each figure on the impact page names its source.",
      links: [
        { label: "Impact and provenance", href: "/impact" },
        { label: "InteractUp's real site", href: site.official, external: true },
      ],
      followUps: ["Are there free programmes?", "How do I join?"],
    }),
  },
  {
    id: "immersion",
    keywords: ["immersion", "delhi", "workshop for college", "cohort", "field trip", "bootcamp"],
    answer: () => ({
      text: "The University Immersion programme is a customisable two to seven day cohort in New Delhi for partner institutions, with cohorts of 20 or more students. It combines live market challenges, facilitated debriefs and behavioural observation, and starts from ₹3,000 per student per day.",
      links: [
        { label: "Immersion programme", href: "/programmes/immersion" },
        { label: "WhatsApp a college enquiry", href: wa(partnerMessages.campus), external: true },
      ],
      followUps: ["How can my college collaborate?", "How can my company partner?"],
    }),
  },
  {
    id: "thanks",
    keywords: ["thank", "thanks", "great", "nice", "cool", "helpful", "bye", "goodbye"],
    answer: () => ({
      text: "Glad it helped. If you want a next step, the three-question matcher is the fastest route to a real programme.",
      links: [{ label: "Find your circle", href: "/community/circles" }],
      followUps: ["Which programme suits me?", "Are there free programmes?"],
    }),
  },
];

export const defaultFollowUps = [
  "How do I join?",
  "Which programme suits me?",
  "Are there free programmes?",
  "How can my college collaborate?",
];

/** Honest fallback: names what it does know and where the real answer lives. */
export const fallbackAnswer: GuideAnswer = {
  text: "I do not have a verified answer for that, and I would rather say so than invent one. I can help with programmes, joining, costs, public speaking, events, live projects, college collaboration, brand partnerships, startups and contact details. For anything else, InteractUp's own site or WhatsApp line is the reliable route.",
  links: [
    { label: "All programmes", href: "/initiatives" },
    { label: "InteractUp's official site", href: site.official, external: true },
    { label: "WhatsApp InteractUp", href: wa(), external: true },
  ],
  followUps: defaultFollowUps.slice(0, 3),
};

export function normalise(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s₹]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Deterministic scoring. A phrase hit scores its word count, so "live project"
 * beats a stray "project", and ties fall back to intent order.
 */
export function matchIntent(question: string): { intent: GuideIntent | null; score: number } {
  const q = normalise(question);
  if (!q) return { intent: null, score: 0 };

  // Pad so single words match on word boundaries: "which" must not match "hi".
  const padded = ` ${q} `;

  let best: GuideIntent | null = null;
  let bestScore = 0;

  for (const intent of guideIntents) {
    let score = 0;
    for (const keyword of intent.keywords) {
      const phrase = ` ${keyword} `;
      if (!padded.includes(phrase)) continue;
      score += keyword.split(" ").length * 2;
      if (q === keyword) score += 6;
      else if (q.startsWith(`${keyword} `)) score += 3;
    }
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }

  return { intent: bestScore >= 2 ? best : null, score: bestScore };
}

export function answerFor(question: string): GuideAnswer {
  const { intent } = matchIntent(question);
  return intent ? intent.answer() : fallbackAnswer;
}
