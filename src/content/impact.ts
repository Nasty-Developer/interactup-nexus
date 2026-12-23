export type Stat = {
  value: string;
  label: string;
  source: string;
  verified: boolean;
};

/**
 * Current figures, quoted from InteractUp's own published material and read off
 * interactup.in on 17 December 2026. Nothing here is estimated by this project.
 */
export const reported: Stat[] = [
  {
    value: "6,000+",
    label: "Community members",
    source: "interactup.in homepage, Dec 2026",
    verified: true,
  },
  {
    value: "45+",
    label: "Campus chapters & reach",
    source: "interactup.in homepage, Dec 2026",
    verified: true,
  },
  {
    value: "13",
    label: "Ecosystems listed under All Initiatives",
    source: "interactup.in homepage, Dec 2026",
    verified: true,
  },
  {
    value: "850+",
    label: "Students in the Tier-2/3 Equal Expression Fellowship",
    source: "interactup.in impact panel, Dec 2026",
    verified: true,
  },
];

/**
 * Counted directly by opening the public site and counting. These are
 * reproducible: anyone can check them in a minute.
 */
export const counted: Stat[] = [
  {
    value: "14",
    label: "Programme pages in this redesign with a live application route",
    source: "Counted in /initiatives",
    verified: true,
  },
  {
    value: "9",
    label: "Application destinations in InteractUp's own portal",
    source: "Counted on interactup.in",
    verified: true,
  },
  {
    value: "19",
    label: "Archived sessions in the event gallery",
    source: "Counted on interactup.in",
    verified: true,
  },
  {
    value: "6",
    label: "Live project tracks published (3 past, 3 open)",
    source: "Counted on interactup.in",
    verified: true,
  },
  {
    value: "14",
    label: "National core committee members listed",
    source: "Counted on interactup.in",
    verified: true,
  },
  {
    value: "₹3,000",
    label: "Immersion rate per student per day",
    source: "interactup.in/immersion",
    verified: true,
  },
];

/**
 * Archived milestones. These were true when published and are kept with their
 * date so the site never presents a past number as the current one.
 */
export const archived: Stat[] = [
  {
    value: "5,000+",
    label: "Members at the May 2026 milestone",
    source: "InteractUp announcement, May 2026 · superseded by 6,000+",
    verified: true,
  },
  {
    value: "400+",
    label: "Business casing outlines worked through",
    source: "InteractUp announcement, May 2026",
    verified: true,
  },
  {
    value: "300+",
    label: "Students who worked on stage anxiety",
    source: "InteractUp announcement, May 2026",
    verified: true,
  },
];

export const pillars = [
  {
    title: "Supportive peer network",
    body: "No card-swapping ego. Students, MBAs, CAs and creatives connect as genuine, supportive peers.",
  },
  {
    title: "Fearless impromptu expression",
    body: "Working on stage anxiety and public speaking fear in weekly certified fluency batches.",
  },
  {
    title: "Wellness & authentic bonds",
    body: "Curated wellness circles that provide real life support. Strangers become deep family.",
  },
];

/** Audience tracks InteractUp publishes on its homepage, in its own words. */
export const audiences = [
  {
    key: "students",
    title: "Students",
    kicker: "Leadership, careers & real execution",
    body: "Leadership skills, future-ready skills, CV building and interview prep, live projects, internships, freelancing, volunteering and resource material with the latest AI updates.",
  },
  {
    key: "professionals",
    title: "Working professionals",
    kicker: "Domain circles, wealth & meetups",
    body: "Online and offline professional networking meetups, domain communities across engineering, medical, law, management, finance and tech, a saving and investment community, plus project and freelancing opportunities.",
  },
  {
    key: "founders",
    title: "Startups & builders",
    kicker: "Funding, summits & a global testing ground",
    body: "Funding opportunities, ecosystem exposure, startup summits, business exposure and meetups, pitching competitions, and a testing ground where new ideas are tried internationally.",
  },
];
