/**
 * One small, shared "what do you want to work on" value.
 *
 * It travels between /community/circles, /experience/speak and /roadmap so a
 * visitor never answers the same question twice. Stored in this browser only,
 * never sent anywhere, and always resettable from the interface.
 */

export type GoalKey =
  | "speak-confidently"
  | "find-circle"
  | "career-brand"
  | "build-startup"
  | "wellbeing"
  | "live-project";

export type Goal = {
  key: GoalKey;
  /** Plain language, first person, as the visitor chose it. */
  label: string;
  /** Matching track key in src/content/roadmap.ts */
  roadmap: string;
  /** Where the visitor should go first. */
  href: string;
  /** Optional programme page that answers the goal directly. */
  initiative?: string;
  savedAt: number;
};

const STORAGE_KEY = "iu-goal-v1";
const EVENT = "iu:goal-change";

export const goals: Omit<Goal, "savedAt">[] = [
  {
    key: "speak-confidently",
    label: "I want to speak confidently",
    roadmap: "stage-fear",
    href: "/experience/speak",
    initiative: "fluency-sessions",
  },
  {
    key: "find-circle",
    label: "I want to find my circle",
    roadmap: "friends",
    href: "/community/circles",
    initiative: "connect-circle",
  },
  {
    key: "career-brand",
    label: "I want a stronger personal brand",
    roadmap: "career",
    href: "/initiatives/linkedin-branding",
    initiative: "linkedin-branding",
  },
  {
    key: "build-startup",
    label: "I want to build something",
    roadmap: "startup",
    href: "/programmes/startup",
  },
  {
    key: "live-project",
    label: "I want real project experience",
    roadmap: "projects",
    href: "/initiatives/live-projects",
  },
  {
    key: "wellbeing",
    label: "I want support and real friends",
    roadmap: "wellbeing",
    href: "/programmes/nutrients",
  },
];

export function findGoal(key: string | null | undefined) {
  return goals.find((g) => g.key === key) ?? null;
}

export function readGoal(): Goal | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Goal>;
    const base = findGoal(parsed?.key);
    if (!base) return null;
    return { ...base, savedAt: typeof parsed.savedAt === "number" ? parsed.savedAt : Date.now() };
  } catch {
    return null;
  }
}

export function saveGoal(key: GoalKey): Goal | null {
  const base = findGoal(key);
  if (!base || typeof window === "undefined") return null;
  const value: Goal = { ...base, savedAt: Date.now() };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* storage can be blocked; the visitor still gets the page they asked for */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
  return value;
}

export function clearGoal() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: null }));
}

/** Subscribe to changes from other components on the same page. */
export function onGoalChange(handler: (goal: Goal | null) => void) {
  if (typeof window === "undefined") return () => {};
  const listener = (event: Event) => {
    const detail = (event as CustomEvent<Goal | null>).detail;
    handler(detail ?? readGoal());
  };
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
