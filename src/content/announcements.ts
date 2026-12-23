export type Announcement = {
  id: string;
  title: string;
  body: string;
  category: "Slots" | "Meetup" | "Milestone";
  published: string;
  status: "active" | "archive";
  cta?: { label: string; href: string };
};

/**
 * Published on interactup.in in May 2026. No newer notices were public when this
 * redesign was audited (30 Nov 2026), so all three are shown as archived.
 */
export const announcements: Announcement[] = [
  {
    id: "fluency-slots",
    title: "Mrs. Shukla's Fluency chapters: Mon/Wed slots open",
    body: "Two remaining slot allocations opened for the intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at four people to maximise diagnostics.",
    category: "Slots",
    published: "May 2026",
    status: "archive",
    cta: { label: "Book a slot allocation", href: "https://forms.gle/SZy3e6jAoV2F4b1NA" },
  },
  {
    id: "bangalore-meetup",
    title: "Connect Circle: city chapter Bangalore meetup",
    body: "An offline Bangalore chapter mixer for CA, MBA and tech builders. Exchange zero-ego referrals, share CV diagnostics and build real human support chapters.",
    category: "Meetup",
    published: "May 2026",
    status: "archive",
    cta: { label: "Request an invite", href: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" },
  },
  {
    id: "five-thousand",
    title: "InteractUp crosses 5,000 confident builders",
    body: "The community celebrated reaching 5,000 active members, having worked through over 400 business casing outlines and helped 300+ students conquer stage anxiety.",
    category: "Milestone",
    published: "May 2026",
    status: "archive",
  },
];
