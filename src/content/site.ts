export const site = {
  name: "InteractUp",
  tagline: "Accelerating Potential",
  quote:
    "You don't have to be great to start, but you have to start to be great.",
  official: "https://www.interactup.in/",
  whatsapp: "https://wa.me/918383848516",
  community: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  communityAlt: "https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU",
  linkedin: "https://www.linkedin.com/company/interactup/",
  instagram: "https://www.instagram.com/interactup/",
  volunteerMessage:
    "I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.",
  provenance: "Verified on interactup.in, 17 December 2026",
  disclaimer:
    "An independent redesign built for the InteractUp Nexus National Hackathon 2026. Not the official website. All programme details, links and images belong to InteractUp.",
} as const;

/**
 * The exact prefilled messages InteractUp's own partner buttons send to its
 * official WhatsApp line. Reused verbatim so institutional enquiries land in the
 * same inbox with the same context.
 */
export const partnerMessages = {
  campus:
    "Hi InteractUp team, we are from a college and want to explore opening an InteractUp College Collaboration / Campus Chapter & skill development sessions for our students.",
  liveProject:
    "Hi InteractUp team, we want to partner on a Pan-India Live Project (Mystery Audit / Fixed Asset Audit / Stock Audit / Field Research) with your pan-India student & campus network.",
  brand:
    "Hi InteractUp team, we are a brand/company interested in hosting a premium managed competition or youth awareness campaign with InteractUp.",
} as const;

export type NavLink = { label: string; href: string; note?: string };
export type NavGroup = { label: string; href?: string; items?: NavLink[] };

export const navigation: NavGroup[] = [
  {
    label: "Initiatives",
    items: [
      { label: "All initiatives", href: "/initiatives", note: "13 ecosystems, 14 pages" },
      { label: "Application portal", href: "/portal", note: "Every form in one place" },
      { label: "Live projects", href: "/initiatives/live-projects", note: "Pan-India industry work" },
      { label: "University immersion", href: "/programmes/immersion", note: "New Delhi, for institutions" },
      { label: "Startup launchpad", href: "/programmes/startup", note: "Build with co-founders" },
      { label: "Mind nutrients", href: "/programmes/nutrients", note: "Invite-only peer teaching" },
    ],
  },
  {
    label: "Experience",
    items: [
      { label: "Growth roadmap", href: "/roadmap", note: "Your next seven days" },
      { label: "Speak booth", href: "/experience/speak", note: "30-second diagnostic" },
      { label: "Opportunity hub", href: "/opportunities", note: "Verified ways in" },
      { label: "Event gallery", href: "/experience/gallery", note: "19 archived sessions" },
      { label: "Streak arena", href: "/experience/streak", note: "The rewards ladder" },
    ],
  },
  {
    label: "Community",
    items: [
      { label: "Find your circle", href: "/community/circles", note: "Three questions" },
      { label: "Campus network", href: "/community/campuses", note: "45+ chapters, mapped" },
      { label: "National core committee", href: "/community/committee", note: "Tenure 2026–27" },
      { label: "Announcements", href: "/community/announcements", note: "Live and archived" },
      { label: "Team login", href: "/community/team", note: "Official member portal" },
    ],
  },
  { label: "Partner with us", href: "/partnerships" },
  { label: "Impact", href: "/impact" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Programmes",
    links: [
      { label: "All initiatives", href: "/initiatives" },
      { label: "Application portal", href: "/portal" },
      { label: "Live projects", href: "/initiatives/live-projects" },
      { label: "University immersion", href: "/programmes/immersion" },
      { label: "Startup launchpad", href: "/programmes/startup" },
      { label: "Mind nutrients", href: "/programmes/nutrients" },
    ],
  },
  {
    title: "Experience",
    links: [
      { label: "Growth roadmap", href: "/roadmap" },
      { label: "Speak booth", href: "/experience/speak" },
      { label: "Opportunity hub", href: "/opportunities" },
      { label: "Event gallery", href: "/experience/gallery" },
      { label: "Streak arena", href: "/experience/streak" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Find your circle", href: "/community/circles" },
      { label: "Campus network", href: "/community/campuses" },
      { label: "National core committee", href: "/community/committee" },
      { label: "Announcements", href: "/community/announcements" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Impact & brand", href: "/impact" },
    ],
  },
];
