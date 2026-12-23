export type Member = {
  id: string;
  name: string;
  role: string;
  trait: string[];
  tenure: string;
  photo: string | null;
};

export const tenure = "Tenure 2026 – 2027";

export const committee: Member[] = [
  { id: "megha", name: "Megha", role: "President", trait: ["Compassionate guide", "Turning ideas into actions"], tenure, photo: "/images/committee/megha.webp" },
  { id: "nayna", name: "Nayna", role: "General Secretary", trait: ["Stoic", "Levelheaded optimistic voice", "Resolute leader"], tenure, photo: "/images/committee/nayna.webp" },
  { id: "farahan", name: "Farahan", role: "Core member", trait: ["Curious initiator", "Vocal visionary"], tenure, photo: "/images/committee/farahan.webp" },
  { id: "nishita", name: "Nishita", role: "Core member", trait: ["Driven dreamer", "Articulate organiser"], tenure, photo: "/images/committee/nishita.webp" },
  { id: "indhuja", name: "Indhuja", role: "Core member", trait: ["Dynamic explorer", "Tech catalyst"], tenure, photo: "/images/committee/indhuja.webp" },
  { id: "deven", name: "Deven", role: "Core member", trait: ["Resourceful strategist", "Inspiring collaborator"], tenure, photo: "/images/committee/deven.webp" },
  { id: "sai", name: "Sai", role: "Core member", trait: ["Meticulous planner", "Operational anchor"], tenure, photo: "/images/committee/sai.webp" },
  { id: "ananya", name: "Ananya", role: "Core member", trait: ["Eloquent communicator", "Community builder"], tenure, photo: "/images/committee/ananya.webp" },
  { id: "somyaditya", name: "Somyaditya", role: "Core member", trait: ["Proactive networker", "Growth catalyst"], tenure, photo: "/images/committee/somyaditya.webp" },
  { id: "vedika", name: "Vedika", role: "Core member", trait: ["Empathetic mentor", "Creative thinker"], tenure, photo: "/images/committee/vedika.webp" },
  { id: "nikhil", name: "Nikhil", role: "Core member", trait: ["Energetic", "People-oriented", "Cultivated mind"], tenure, photo: "/images/committee/nikhil.webp" },
  { id: "ankur", name: "Ankur", role: "Core member", trait: ["Dedicated student leader", "Empowering peers"], tenure, photo: null },
  { id: "tauheed", name: "Tauheed", role: "Core member", trait: ["Active contributor", "Youth engagement catalyst"], tenure, photo: null },
  { id: "dhruv", name: "Dhruv", role: "Core member", trait: ["Strategic thinker", "Initiative driver"], tenure, photo: null },
];

export const charter = [
  {
    title: "Executive offer letter",
    body: "Authenticated appointment letter on InteractUp stationery certifying tenure, executive role and community credentials.",
    timing: "On onboarding",
  },
  {
    title: "Certificate of tenure completion",
    body: "Institutional accreditation awarded at the successful conclusion of an executive tenure, with a verifiable code.",
    timing: "End of tenure",
  },
  {
    title: "Letter of recommendation",
    body: "Executive reference signed by founders and the board, authored strictly on performance and initiative standing.",
    timing: "Performance based",
  },
  {
    title: "Executive alum guild",
    body: "Lifetime access to the closed executive alumni directory, senior corporate mentors and private alumni mixers.",
    timing: "Post-tenure",
  },
];
