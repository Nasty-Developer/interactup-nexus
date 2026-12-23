export type GalleryCategory = "talks" | "battles" | "videos" | "workshops";

export type GalleryItem = {
  id: string;
  type: "image" | "video";
  title: string;
  description: string;
  category: GalleryCategory;
  poster: string;
  videoUrl?: string;
  aspect: "portrait" | "landscape";
};

export const galleryCategories: { key: GalleryCategory | "all"; label: string }[] = [
  { key: "all", label: "All archive" },
  { key: "talks", label: "Leader talks" },
  { key: "battles", label: "Debates & battles" },
  { key: "videos", label: "Reels & clips" },
  { key: "workshops", label: "Workshops & meetups" },
];

const official = "https://www.interactup.in/assets/gallery";

export const gallery: GalleryItem[] = [
  { id: "bain_talk", type: "image", title: "Leader Talk: VP, Bain & Company", description: "Case interview frameworks, casing essentials and operations mastery from a top-tier consulting leader.", category: "talks", poster: "/images/gallery/bain_talk.webp", aspect: "portrait" },
  { id: "paytm_talk", type: "image", title: "Leader Talk: VP, Paytm", description: "Tech operations, scaling customer products and starting up as early-stage builders.", category: "talks", poster: "/images/gallery/paytm_talk.webp", aspect: "portrait" },
  { id: "volvo_talk", type: "image", title: "Leader Talk: HR Lead, Volvo India", description: "Recruitment psychology, resume casing reviews and building corporate communication value.", category: "talks", poster: "/images/gallery/volvo_talk.webp", aspect: "portrait" },
  { id: "cfa_talk", type: "image", title: "Leader Talk: CA & CFA Elite", description: "A dedicated masterclass for CA and CFA aspirants on breaking operational and corporate casework bottlenecks.", category: "talks", poster: "/images/gallery/cfa_talk.webp", aspect: "portrait" },
  { id: "darpan_talk", type: "image", title: "Leader Talk: Darpan Vashishtha", description: "Corporate career blueprints, imposter syndrome and structured personal branding strategies.", category: "talks", poster: "/images/gallery/darpan_talk.webp", aspect: "portrait" },
  { id: "inspire_agam", type: "image", title: "Inspire Talk: Agam Agarwal", description: "Tech lead Agam Agarwal on scaling operations and cracking software mastermind frameworks.", category: "talks", poster: "/images/gallery/inspire_agam.webp", aspect: "portrait" },
  { id: "inspire_rajeev", type: "image", title: "Inspire Talk: Rajeev Tiwari", description: "VP-level insights on leading teams, driving execution and launching soft-skill growth hubs.", category: "talks", poster: "/images/gallery/inspire_rajeev.webp", aspect: "portrait" },
  { id: "speaking_battle_intense", type: "image", title: "Intense Speaking Battle", description: "A high-energy impromptu debating tournament designed to help students eliminate speaking anxiety.", category: "battles", poster: "/images/gallery/speaking_battle_intense.webp", aspect: "portrait" },
  { id: "speaking_battle", type: "image", title: "Weekly Speaking Battle", description: "Weekend active showcases where builders practise impromptu debates under Mrs. Shweta Shukla's coaching.", category: "battles", poster: "/images/gallery/speaking_battle.webp", aspect: "landscape" },
  { id: "orators_arena", type: "image", title: "The Orator's Arena Tournament", description: "Public speaking battles with dynamic topics and peer-evaluated scoring feedback.", category: "battles", poster: "/images/gallery/orators_arena.webp", aspect: "portrait" },
  { id: "turncoat", type: "image", title: "Turncoat Debate Challenge", description: "Impromptu turncoat rounds to boost mental agility and conquer stage fear.", category: "battles", poster: "/images/gallery/turncoat.webp", aspect: "portrait" },
  { id: "hustle_market", type: "image", title: "Hustle & Market Masterclass", description: "Interactive marketing strategies, brand cases and collaborative startup ideation check sheets.", category: "workshops", poster: "/images/gallery/hustle_market.webp", aspect: "portrait" },
  { id: "cv_review", type: "image", title: "CV Review & Mock Interviews", description: "One-on-one resume feedback directories and casing nutrients to unlock top-tier roles.", category: "workshops", poster: "/images/gallery/cv_review.webp", aspect: "portrait" },
  { id: "meetup_bangalore", type: "image", title: "Professional Meetup Bangalore", description: "Offline city networking mixer bringing CA, MBA and tech builders together in Bangalore.", category: "workshops", poster: "/images/gallery/meetup_bangalore.webp", aspect: "portrait" },
  { id: "startup_scaleup", type: "image", title: "StartUp to ScaleUp: Satya Mehta", description: "Founding operations checklists, minimum viable products and pitch frameworks for early-stage builders.", category: "workshops", poster: "/images/gallery/startup_scaleup.webp", aspect: "portrait" },
  { id: "jam_reel_1", type: "video", title: "Reel: JAM 2.0 Speaking Clash", description: "Visual recap of builders crushing stage anxiety in 60-second impromptu games.", category: "videos", poster: "/images/gallery/jam_reel_1.webp", videoUrl: `${official}/jam_reel_1.mp4`, aspect: "portrait" },
  { id: "jam_reel_2", type: "video", title: "Reel 2: JAM 2.0 Speaking Clash", description: "Fast-paced Just A Minute rounds showcasing rapid upskilling and stage presence.", category: "videos", poster: "/images/gallery/jam_reel_2.webp", videoUrl: `${official}/jam_reel_2.mp4`, aspect: "portrait" },
  { id: "mock_press_rahul", type: "video", title: "Mock Press: Rahul Gandhi Simulation", description: "Builders roleplay press conferences under extreme cross-examination.", category: "videos", poster: "/images/gallery/mock_press_rahul.webp", videoUrl: `${official}/mock_press_rahul.mp4`, aspect: "portrait" },
  { id: "mock_press_samay", type: "video", title: "Mock Press: Samay Raina Simulation", description: "A mock press session demonstrating confident humour, body language and spontaneous speech.", category: "videos", poster: "/images/gallery/mock_press_samay.webp", videoUrl: `${official}/mock_press_samay.mp4`, aspect: "portrait" },
];
