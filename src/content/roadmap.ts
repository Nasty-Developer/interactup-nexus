export type RoadmapGoal = {
  key: string;
  label: string;
  blurb: string;
  /** Verified programme slugs this goal is built on. */
  programmes: string[];
  /** The outcome the week is aimed at. */
  outcome: string;
};

export type RoadmapDay = {
  day: number;
  title: string;
  task: string;
  minutes: number;
  kind: "diagnose" | "practice" | "join" | "apply" | "review";
  /** Optional programme slug this day points at. */
  programme?: string;
};

export const roadmapGoals: RoadmapGoal[] = [
  {
    key: "stage-fear",
    label: "Stop shaking on stage",
    blurb: "You freeze when eyes land on you. You want a voice that holds.",
    programmes: ["fluency-sessions", "weekend-active-showcases", "theatre-creative-arts"],
    outcome: "Seven days, seven recorded reps, and a booked seat in a fluency batch.",
  },
  {
    key: "impromptu",
    label: "Think on my feet",
    blurb: "Given a surprise topic, you go blank for the first ten seconds.",
    programmes: ["fluency-sessions", "core-student-community", "weekend-active-showcases"],
    outcome: "A repeatable structure you can run on any topic, under time pressure.",
  },
  {
    key: "friends",
    label: "Find people who get me",
    blurb: "You want a room that understands your ambition and your bad weeks.",
    programmes: ["connect-circle", "core-student-community", "interactup-social"],
    outcome: "One circle application sent and one real conversation started.",
  },
  {
    key: "career",
    label: "Build a profile that gets replies",
    blurb: "Your CV and LinkedIn exist. They are not working for you yet.",
    programmes: ["linkedin-branding", "inspire-talk", "mind-nutrients"],
    outcome: "A rewritten headline, three posts drafted, one leader session booked.",
  },
  {
    key: "startup",
    label: "Get my idea out of my head",
    blurb: "You have a concept and no co-founder, no feedback and no first customer.",
    programmes: ["startup-group", "blueprint-syndicate", "live-projects"],
    outcome: "A one-page test plan and a room of builders who have heard it.",
  },
  {
    key: "projects",
    label: "Get real work experience",
    blurb: "You want something on the CV that is not a course certificate.",
    programmes: ["live-projects", "interactup-professionals", "blueprint-syndicate"],
    outcome: "An audit-ready checklist, a portfolio note and an enquiry sent.",
  },
  {
    key: "wellbeing",
    label: "Look after my head",
    blurb: "Placement season is loud and you want support that is not a hotline.",
    programmes: ["connect-circle", "mind-nutrients", "interactup-social"],
    outcome: "A weekly anchor, a peer circle and one honest conversation.",
  },
];

/**
 * The seven-day arc. Day 1 diagnoses, day 3 joins something real, day 6 sends an
 * application, day 7 reviews. Tasks are goal specific so the plan never reads like
 * a generic productivity list.
 */
const arcs: Record<string, Omit<RoadmapDay, "day">[]> = {
  "stage-fear": [
    { title: "Measure the fear", task: "Take the 30-second speak booth once and keep the score. Do not retake it. The first number is your baseline, not your grade.", minutes: 10, kind: "diagnose" },
    { title: "One rep, out loud", task: "Pick a topic you already have an opinion about and speak for 60 seconds with the phone recording. Watch it once, then delete it.", minutes: 15, kind: "practice" },
    { title: "Sit in a room", task: "Join the official community group and read the pinned weekend round. Do not perform yet. Just watch how the room behaves.", minutes: 15, kind: "join", programme: "weekend-active-showcases" },
    { title: "Fix one habit", task: "Take the booth again with the same topic. This time, only chase your filler count. Ignore pace and relevance entirely.", minutes: 15, kind: "practice", programme: "fluency-sessions" },
    { title: "Say something in public", task: "Post one 30-second voice note or comment in the community. One sentence of opinion counts. The point is being heard, not being good.", minutes: 20, kind: "practice" },
    { title: "Book the batch", task: "Submit the fluency application. Batches are capped at four people, so the form is the queue. Tell them what you actually want to fix.", minutes: 10, kind: "apply", programme: "fluency-sessions" },
    { title: "Read the arc", task: "Retake the booth one final time and compare it with day one. Write down the single change you can hear.", minutes: 15, kind: "review" },
  ],
  impromptu: [
    { title: "Find your blank", task: "Take the booth once and read only the relevance line. That number tells you whether you answer the topic or a topic you prefer.", minutes: 10, kind: "diagnose" },
    { title: "Learn one structure", task: "Use claim, reason, example, point. Answer any question out loud in that order, twice, in 45 seconds each.", minutes: 15, kind: "practice" },
    { title: "Watch the format", task: "Read the weekend showcase format in the community group and note how long each speaker gets.", minutes: 15, kind: "join", programme: "weekend-active-showcases" },
    { title: "Ten topics, thirty seconds", task: "Take the booth three times on three different topics. Aim for zero filler, not for brilliance.", minutes: 20, kind: "practice", programme: "fluency-sessions" },
    { title: "Add a counter-argument", task: "Answer one topic, then answer it again from the opposite side. This is the single fastest impromptu upgrade.", minutes: 20, kind: "practice" },
    { title: "Enter a round", task: "Register for the impromptu competition route and put a real date in your calendar.", minutes: 10, kind: "apply", programme: "core-student-community" },
    { title: "Lock the habit", task: "Retake the booth and check whether your words-per-minute landed between 110 and 165.", minutes: 15, kind: "review" },
  ],
  friends: [
    { title: "Name what is missing", task: "Write three lines: what you want from a peer group, what you will not tolerate, and how often you can actually show up.", minutes: 10, kind: "diagnose" },
    { title: "Read the room", task: "Join the official community group and read a week of messages before posting anything.", minutes: 15, kind: "join", programme: "core-student-community" },
    { title: "Introduce yourself properly", task: "Post one introduction with your stream, your city and one thing you are working on. No credentials, no CV.", minutes: 15, kind: "practice" },
    { title: "Answer someone", task: "Reply to one person's question with something useful. Friendship starts as usefulness more often than as charm.", minutes: 15, kind: "practice" },
    { title: "Take the matcher", task: "Run Find Your Circle and read the reasons, not just the rankings.", minutes: 10, kind: "diagnose" },
    { title: "Apply to a circle", task: "Submit the Connect Circle form. Batches are curated to 10 to 12 peers, so say what kind of room you need.", minutes: 10, kind: "apply", programme: "connect-circle" },
    { title: "Show up twice", task: "Put the next two circle sessions in your calendar. Attendance is the whole trick.", minutes: 10, kind: "review" },
  ],
  career: [
    { title: "Audit the headline", task: "Screenshot your LinkedIn headline and read it as a stranger. If it says your degree, rewrite it around what you do.", minutes: 15, kind: "diagnose" },
    { title: "Rewrite three lines", task: "Rewrite your headline, your about line and one experience bullet. One result per line, no adjectives.", minutes: 25, kind: "practice" },
    { title: "Study a leader talk", task: "Open the event gallery and read one leader talk description. Note the exact frameworks named, then search them.", minutes: 15, kind: "join", programme: "inspire-talk" },
    { title: "Draft a post", task: "Write 150 words on something you actually built or broke this month. Do not publish yet.", minutes: 20, kind: "practice" },
    { title: "Get one audit", task: "Ask one person in the community for a two-line profile critique. Give them one back first.", minutes: 20, kind: "practice" },
    { title: "Choose the paid route or not", task: "Read the LinkedIn Personal Branding page. It is ₹2,500 and it is the only paid programme. Decide deliberately, not by default.", minutes: 10, kind: "apply", programme: "linkedin-branding" },
    { title: "Publish and schedule", task: "Publish the draft post and book two leader sessions for the month ahead.", minutes: 15, kind: "review" },
  ],
  startup: [
    { title: "Write the one-liner", task: "One sentence: who pays, for what, and why now. If you cannot write it, that is the finding.", minutes: 15, kind: "diagnose" },
    { title: "Name the riskiest assumption", task: "List three assumptions and circle the one that kills the idea if wrong.", minutes: 15, kind: "practice" },
    { title: "Find the room", task: "Join the community group and read how the startup check-ins run before you ask for anything.", minutes: 15, kind: "join", programme: "startup-group" },
    { title: "Talk to one human", task: "Send your one-liner to one potential customer or builder and ask one question. Not for validation, for information.", minutes: 20, kind: "practice" },
    { title: "Cheapest test", task: "Design the smallest test that could prove you wrong this week. A landing page, a form, ten conversations.", minutes: 20, kind: "practice" },
    { title: "Ask to join", task: "Message the startup team with your one-liner and your riskiest assumption. That is a much better opener than 'I have an idea'.", minutes: 10, kind: "apply", programme: "startup-group" },
    { title: "Report back", task: "Post what the test returned. Sharing a negative result is the fastest way to be taken seriously.", minutes: 15, kind: "review" },
  ],
  projects: [
    { title: "Read what real projects look like", task: "Open the live projects list and read the mystery audit and stock audit briefs. Note the reporting discipline they describe.", minutes: 15, kind: "diagnose", programme: "live-projects" },
    { title: "Build the checklist", task: "Write a ten-point checklist you would use to audit a retail branch. This is the actual skill being hired.", minutes: 20, kind: "practice" },
    { title: "Find the pathway", task: "Read the professionals network route and the internship pathway note. Both are announced, not listed, so being in the room matters.", minutes: 15, kind: "join", programme: "interactup-professionals" },
    { title: "Practise the report", task: "Take your checklist and write a one-page findings note on any shop you visited today. Numbers, not adjectives.", minutes: 25, kind: "practice" },
    { title: "Ask for the brief", task: "Message the team about project and campus work. Ask what evidence they need from a first-time observer.", minutes: 15, kind: "practice" },
    { title: "Send the enquiry", task: "Submit your interest through the official route with your checklist attached in the message.", minutes: 10, kind: "apply", programme: "live-projects" },
    { title: "Package it", task: "Turn the week into one portfolio paragraph: what you audited, what you measured, what you would change.", minutes: 15, kind: "review" },
  ],
  wellbeing: [
    { title: "Take stock, honestly", task: "Write what this month actually felt like in five lines. No fixing, just the record.", minutes: 10, kind: "diagnose" },
    { title: "One anchor", task: "Pick one fixed time each week that belongs to you. Put it in the calendar before anything else.", minutes: 10, kind: "practice" },
    { title: "Join a circle", task: "Read how Connect Circle runs, then join the community group. You can lurk for a week.", minutes: 15, kind: "join", programme: "connect-circle" },
    { title: "Say one true thing", task: "Share one real sentence about your week with one person. Not a broadcast, a message.", minutes: 15, kind: "practice" },
    { title: "Protect the sleep", task: "Move one recurring obligation that costs you sleep. Actually move it, do not plan to.", minutes: 15, kind: "practice" },
    { title: "Apply for a circle", task: "Submit the Connect Circle form and name the kind of support you want. Curated batches of 10 to 12.", minutes: 10, kind: "apply", programme: "connect-circle" },
    { title: "Review without judging", task: "Read your day-one lines again. Note what changed. Do not grade yourself.", minutes: 10, kind: "review" },
  ],
};

export function buildRoadmap(goalKey: string, dailyMinutes: number): RoadmapDay[] {
  const arc = arcs[goalKey] ?? arcs["stage-fear"];
  return arc.map((d, i) => ({
    ...d,
    day: i + 1,
    minutes: Math.min(d.minutes, Math.max(dailyMinutes, 10)),
  }));
}

export const timeBudgets = [
  { key: 10, label: "10 minutes", note: "Bare minimum, still moves" },
  { key: 15, label: "15 minutes", note: "The default" },
  { key: 25, label: "25 minutes", note: "Serious about this week" },
  { key: 40, label: "40 minutes", note: "Full send" },
];
