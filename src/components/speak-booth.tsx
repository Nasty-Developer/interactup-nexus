"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { saveGoal } from "@/lib/goal";
import {
  ArrowUpRight,
  Info,
  Keyboard,
  Mic,
  MicOff,
  RotateCcw,
  ShieldCheck,
  Square,
  Trash2,
} from "lucide-react";
import { getInitiative } from "@/content/initiatives";

type Phase = "idle" | "live" | "done";

const TOPICS = [
  { id: "ai-assignments", prompt: "Should students be allowed to use AI for every assignment?", keywords: ["ai", "student", "assignment", "learning", "cheat", "teacher"] },
  { id: "four-day-week", prompt: "Is a four-day work week realistic in India?", keywords: ["work", "week", "productivity", "office", "company", "four"] },
  { id: "respected-or-liked", prompt: "Would you rather be respected or liked? Pick one.", keywords: ["respect", "like", "people", "choose", "honest"] },
  { id: "societies", prompt: "Do college societies teach more than classrooms do?", keywords: ["college", "society", "classroom", "learn", "practical", "team"] },
  { id: "ambition", prompt: "Is ambition overrated?", keywords: ["ambition", "life", "balance", "success", "overrated", "peace"] },
  { id: "cars-ban", prompt: "Should cities ban cars from their centres?", keywords: ["city", "car", "ban", "traffic", "pollution", "transport"] },
  { id: "generation", prompt: "What is one thing your generation gets wrong?", keywords: ["generation", "wrong", "phone", "attention", "compare", "change"] },
  { id: "failure", prompt: "Does failure teach more than success?", keywords: ["failure", "success", "learn", "mistake", "lesson", "try"] },
] as const;

type Topic = (typeof TOPICS)[number];

const FILLERS = ["um", "uh", "like", "you know", "basically", "actually", "literally", "so yeah", "kind of", "sort of"];
const CONNECTORS = ["because", "but", "however", "so", "therefore", "although", "while", "instead"];

export type Result = {
  words: number;
  wpm: number;
  fillers: number;
  fillerList: string[];
  relevance: number;
  matched: string[];
  score: number;
  pace: "slow" | "good" | "fast";
  seconds: number;
  feedback: string[];
};

function analyse(text: string, topic: Topic, seconds: number): Result {
  const clean = text.toLowerCase().replace(/[^\w\s']/g, " ");
  const words = clean.split(/\s+/).filter(Boolean);
  const minutes = Math.max(seconds, 1) / 60;
  const wpm = Math.round(words.length / minutes);

  const fillerList: string[] = [];
  let fillers = 0;
  FILLERS.forEach((f) => {
    const matches = clean.match(new RegExp(`\\b${f.replace(" ", "\\s+")}\\b`, "g"));
    if (matches) {
      fillers += matches.length;
      fillerList.push(`${f} ×${matches.length}`);
    }
  });

  const matched = topic.keywords.filter((k) => clean.includes(k));
  const relevance = Math.min(100, Math.round((matched.length / Math.min(topic.keywords.length, 5)) * 100));
  const pace: Result["pace"] = wpm < 105 ? "slow" : wpm > 165 ? "fast" : "good";
  const paceScore = pace === "good" ? 100 : Math.max(40, 100 - Math.abs(wpm - 135) * 0.6);
  const fillerScore = Math.max(0, 100 - (fillers / Math.max(words.length, 1)) * 900);
  const score = Math.round(paceScore * 0.4 + relevance * 0.35 + fillerScore * 0.25);

  // Actionable, specific feedback. No generic praise.
  const feedback: string[] = [];
  const perSecond = words.length / Math.max(seconds, 1);

  if (words.length < 8) {
    feedback.push(
      "Almost nothing was captured. If you spoke, the microphone probably did not pick it up. Try again, or type what you said.",
    );
  } else {
    if (pace === "fast") {
      feedback.push(
        `You ran at ${wpm} words per minute. Slow to roughly 130 by putting a full stop at the end of each sentence instead of running them together.`,
      );
    } else if (pace === "slow") {
      feedback.push(
        `You ran at ${wpm} words per minute, which leaves long gaps. Say your next sentence while you are still finishing the current one.`,
      );
    } else {
      feedback.push(`Your pace held at ${wpm} words per minute, which reads as composed. Keep that tempo.`);
    }

    if (fillers === 0) {
      feedback.push("No filler words detected. That is the hardest part to fix, so protect it.");
    } else if (fillers <= 2) {
      feedback.push(`${fillers} filler${fillers > 1 ? "s" : ""} in ${seconds} seconds (${fillerList.join(", ")}). Close to clean.`);
    } else {
      feedback.push(
        `${fillers} fillers (${fillerList.join(", ")}). Replace each one with a half-second silence. Silence reads as confidence, fillers read as searching.`,
      );
    }

    if (relevance < 40) {
      feedback.push(
        "You barely used the topic's own language. Open by naming the subject in your first sentence, then take a side.",
      );
    } else if (relevance < 80) {
      feedback.push("You touched the topic but drifted. Return to its words once more before you close.");
    } else {
      feedback.push("You stayed on the topic throughout, which is the point of an impromptu round.");
    }

    if (!CONNECTORS.some((c) => clean.includes(c))) {
      feedback.push(
        "There was no because, but or therefore. One reason word turns an opinion into an argument.",
      );
    }

    if (perSecond < 1.4) {
      feedback.push(
        `You used about ${words.length} words in ${seconds} seconds. Aim for 60 to 80 to fill the round without rushing.`,
      );
    }
  }

  return {
    words: words.length,
    wpm,
    fillers,
    fillerList,
    relevance,
    matched,
    score,
    pace,
    seconds,
    feedback: feedback.slice(0, 4),
  };
}

/* ---------- Web Speech API, typed ---------- */
type SRAlternative = { transcript: string; confidence: number };
type SRResult = { isFinal: boolean; length: number; 0: SRAlternative };
type SRResults = { length: number; [index: number]: SRResult };
type SREvent = { resultIndex: number; results: SRResults };
type SRError = { error: string };

interface SRInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SREvent) => void) | null;
  onerror: ((event: SRError) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SRCtor = new () => SRInstance;
type SpeechWindow = Window & {
  SpeechRecognition?: SRCtor;
  webkitSpeechRecognition?: SRCtor;
};

/* ---------- local history ---------- */
const HISTORY_KEY = "iu-speak-history-v1";
const HISTORY_MAX = 8;

type HistoryEntry = {
  at: number;
  score: number;
  wpm: number;
  fillers: number;
  relevance: number;
  words: number;
  topic: string;
};

function readHistory(): HistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((e): e is HistoryEntry => typeof e?.score === "number").slice(0, HISTORY_MAX);
  } catch {
    return [];
  }
}

export function SpeakBooth() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [topic, setTopic] = useState<Topic>(TOPICS[0]);
  const [transcript, setTranscript] = useState("");
  const [interim, setInterim] = useState("");
  const [seconds, setSeconds] = useState(30);
  const [result, setResult] = useState<Result | null>(null);
  const [supported, setSupported] = useState(true);
  const [manual, setManual] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // A finished round is a declared goal: carry it to the roadmap and the matcher.
  useEffect(() => {
    if (result) saveGoal("speak-confidently");
  }, [result]);

  const recRef = useRef<SRInstance | null>(null);
  const timerRef = useRef<number | null>(null);
  const transcriptRef = useRef("");
  const listeningRef = useRef(false);
  const endRef = useRef<number>(0);
  const startedAtRef = useRef<number>(0);

  const speak = getInitiative("fluency-sessions");

  const stopEverything = useCallback(() => {
    listeningRef.current = false;
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    try {
      recRef.current?.stop();
    } catch {
      /* already stopped */
    }
  }, []);

  const saveHistory = useCallback((entry: HistoryEntry) => {
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, HISTORY_MAX);
      try {
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch {
        /* storage blocked; the session still works */
      }
      return next;
    });
  }, []);

  const finish = useCallback(
    (text: string) => {
      stopEverything();
      // The typed route has no clock, so the metric is measured against the
      // 30-second round the topic actually describes. Anything else would report
      // typing speed as speaking pace.
      const elapsed = manual
        ? 30
        : Math.min(30, Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000)));
      const analysed = analyse(text, topic, elapsed);
      setResult(analysed);
      setPhase("done");
      setInterim("");
      if (analysed.words >= 8) {
        saveHistory({
          at: Date.now(),
          score: analysed.score,
          wpm: analysed.wpm,
          fillers: analysed.fillers,
          relevance: analysed.relevance,
          words: analysed.words,
          topic: topic.prompt,
        });
      }
    },
    [manual, saveHistory, stopEverything, topic],
  );

  useEffect(() => {
    const w = window as SpeechWindow;
    const has = Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
    const id = window.requestAnimationFrame(() => {
      setSupported(has);
      setHistory(readHistory());
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => () => stopEverything(), [stopEverything]);

  const beginTimer = () => {
    startedAtRef.current = Date.now();
    endRef.current = Date.now() + 30_000;
    timerRef.current = window.setInterval(() => {
      const left = Math.max(0, Math.round((endRef.current - Date.now()) / 1000));
      setSeconds(left);
      if (left <= 0) finish(transcriptRef.current);
    }, 250);
  };

  const startMic = () => {
    setError(null);
    setResult(null);
    setTranscript("");
    transcriptRef.current = "";
    setInterim("");
    setSeconds(30);
    setManual(false);
    setPhase("live");

    const w = window as SpeechWindow;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SR) {
      setSupported(false);
      setManual(true);
      setPhase("idle");
      return;
    }

    try {
      const rec = new SR();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-IN";
      rec.onresult = (event) => {
        let finalText = transcriptRef.current;
        let interimText = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const chunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalText += `${chunk} `;
          else interimText += chunk;
        }
        transcriptRef.current = finalText;
        setTranscript(finalText);
        setInterim(interimText);
      };
      rec.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          stopEverything();
          setError(
            "Microphone access was blocked. Allow it in your browser's site settings, or type your answer instead.",
          );
          setManual(true);
          setPhase("live");
        } else if (e.error === "audio-capture") {
          stopEverything();
          setError("No microphone was found. Plug one in, or type your answer instead.");
          setManual(true);
          setPhase("live");
        } else if (e.error === "network") {
          stopEverything();
          setError(
            "The browser's speech service could not be reached. This is usually a network issue. Type your answer instead.",
          );
          setManual(true);
          setPhase("live");
        }
      };
      rec.onend = () => {
        if (listeningRef.current && Date.now() < endRef.current) {
          try {
            rec.start();
          } catch {
            /* restart can fail if the engine is closing; the timer still ends the round */
          }
        }
      };
      listeningRef.current = true;
      rec.start();
      recRef.current = rec;
      beginTimer();
    } catch {
      setError("This browser would not start speech recognition. Type your answer instead.");
      setManual(true);
      setPhase("live");
    }
  };

  const startTyping = () => {
    setError(null);
    setResult(null);
    setTranscript("");
    transcriptRef.current = "";
    setInterim("");
    setManual(true);
    setPhase("live");
    startedAtRef.current = Date.now();
  };

  const reset = () => {
    stopEverything();
    setPhase("idle");
    setResult(null);
    setTranscript("");
    setInterim("");
    setSeconds(30);
    setError(null);
    setManual(false);
  };

  const newTopic = () => {
    const next = TOPICS[Math.floor(Math.random() * TOPICS.length)];
    setTopic(next);
    reset();
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_KEY);
    } catch {
      /* ignore */
    }
  };

  const ring = ((30 - seconds) / 30) * 100;
  const best = history.reduce((max, h) => Math.max(max, h.score), 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-[18px] border border-line bg-raised p-6 md:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="eyebrow">Impromptu topic</span>
          <button type="button" onClick={newTopic} className="link-line text-[0.74rem] text-muted">
            <RotateCcw size={12} aria-hidden="true" /> New topic
          </button>
        </div>

        <p className="h2 max-w-[24ch] text-ink">{topic.prompt}</p>

        <div className="mt-8 flex items-center gap-6">
          <div className="relative h-[92px] w-[92px] shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r="44" fill="none" stroke="var(--line)" strokeWidth="3" />
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke={phase === "live" ? "var(--violet)" : "var(--line-strong)"}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 44}
                strokeDashoffset={2 * Math.PI * 44 * (1 - ring / 100)}
                style={{ transition: "stroke-dashoffset 0.25s linear" }}
              />
            </svg>
            <span
              className="num absolute inset-0 flex items-center justify-center font-display text-[1.5rem] text-ink"
              aria-live="off"
            >
              {manual && phase === "live" ? "∞" : `${seconds}s`}
            </span>
          </div>

          <div className="flex-1">
            {phase === "idle" && (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={startMic} className="btn btn-solid btn-sm">
                  <Mic size={14} aria-hidden="true" /> Start 30s challenge
                </button>
                <button type="button" onClick={startTyping} className="btn btn-sm">
                  <Keyboard size={14} aria-hidden="true" /> Type instead
                </button>
              </div>
            )}
            {phase === "live" && !manual && (
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => finish(transcriptRef.current)} className="btn btn-solid btn-sm">
                  <Square size={12} aria-hidden="true" /> Finish early
                </button>
                <span className="flex items-center gap-1.5 text-[0.74rem] uppercase tracking-[0.12em] text-rose">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose" /> Listening
                </span>
              </div>
            )}
            {phase === "done" && (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={reset} className="btn btn-sm">
                  <RotateCcw size={13} aria-hidden="true" /> Try again
                </button>
                <button type="button" onClick={newTopic} className="btn btn-sm">
                  New topic
                </button>
              </div>
            )}
          </div>
        </div>

        {error && (
          <p role="status" className="mt-4 rounded-lg bg-rose-tint px-3 py-2 text-[0.8rem] text-rose">
            {error}
          </p>
        )}

        {!supported && phase === "idle" && (
          <p className="mt-4 flex items-start gap-2 text-[0.8rem] leading-relaxed text-muted">
            <MicOff size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            This browser has no speech recognition, so the microphone route is unavailable. Typing gives
            you exactly the same diagnostic.
          </p>
        )}

        {manual && phase === "live" && (
          <div className="mt-6">
            <label htmlFor="manual-transcript" className="eyebrow mb-2 block">
              Type what you said, or what you would have said
            </label>
            <textarea
              id="manual-transcript"
              rows={5}
              value={transcript}
              onChange={(e) => {
                setTranscript(e.target.value);
                transcriptRef.current = e.target.value;
              }}
              className="w-full rounded-[10px] border border-line bg-paper p-3 text-[0.9rem] outline-none focus:border-ink"
              placeholder="Rambling is fine. That is the point."
            />
            <button
              type="button"
              onClick={() => finish(transcript)}
              className="btn btn-solid btn-sm mt-3"
              disabled={transcript.trim().length === 0}
            >
              Score my answer
            </button>
            <p className="mt-2 text-[0.74rem] text-muted">
              Typing has no timer. Take the time you need.
            </p>
          </div>
        )}

        {(phase === "live" || phase === "done") && !manual && (
          <div className="mt-6 rounded-[12px] border border-line bg-paper p-4">
            <p className="eyebrow mb-2">Live transcript</p>
            <p className="min-h-[64px] text-[0.92rem] leading-relaxed text-soft">
              {transcript || <span className="text-muted">Waiting for you to start speaking…</span>}
              <span className="text-muted">{interim}</span>
            </p>
          </div>
        )}

        <div className="mt-6 flex items-start gap-2.5 rounded-[12px] border border-line bg-paper p-4">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
          <p className="text-[0.76rem] leading-relaxed text-muted">
            <strong className="font-medium text-ink">Where your speech goes.</strong> The microphone route
            uses your browser&apos;s built-in speech recognition. In Chrome and Edge that service is
            provided by the browser vendor, so audio leaves your device to be transcribed; it is not
            processed locally. This site itself records nothing, stores no audio and sends no transcript
            anywhere. The typing route never touches a microphone. Progress history is kept in this
            browser with localStorage and you can clear it below.
          </p>
        </div>
      </div>

      <div className="rounded-[18px] border border-line bg-deep p-6 md:p-8">
        <p className="eyebrow mb-5">Your diagnostic</p>

        {!result && (
          <div className="space-y-4">
            <p className="text-[0.92rem] leading-relaxed text-soft">
              Four readings appear here: pace in words per minute, filler words, topic relevance and a
              composite read, followed by specific things to change.
            </p>
            <ul className="space-y-2 border-t border-line pt-4 text-[0.84rem] text-soft">
              <li>· 110–165 wpm reads as composed</li>
              <li>· Under 3 fillers in 30 seconds is clean</li>
              <li>· Relevance checks whether you used the topic&apos;s language</li>
            </ul>
            <p className="text-[0.74rem] leading-relaxed text-muted">
              This is a rule-based read of your words, not an AI judgement of your speaking.
            </p>
          </div>
        )}

        {result && (
          <div>
            <div className="mb-6 flex items-end gap-3">
              <span className="num font-display text-[3.4rem] leading-none text-ink">{result.score}</span>
              <span className="pb-2 text-[0.72rem] uppercase tracking-[0.14em] text-muted">/ 100 heuristic</span>
            </div>
            <dl className="space-y-4">
              {[
                {
                  label: "Pace",
                  value: `${result.wpm} wpm`,
                  note:
                    result.pace === "good"
                      ? "Composed"
                      : result.pace === "slow"
                        ? "Slow, add momentum"
                        : "Fast, breathe",
                },
                {
                  label: "Filler words",
                  value: String(result.fillers),
                  note: result.fillerList.length ? result.fillerList.join(", ") : "None detected",
                },
                {
                  label: "Topic relevance",
                  value: `${result.relevance}%`,
                  note: result.matched.length ? `Used: ${result.matched.join(", ")}` : "No topic language used",
                },
                {
                  label: "Words",
                  value: String(result.words),
                  note: manual ? `over a 30s round, typed` : `in ${result.seconds}s`,
                },
              ].map((m) => (
                <div key={m.label} className="border-t border-line pt-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[0.82rem] text-soft">{m.label}</dt>
                    <dd className="num text-[1.05rem] text-ink">{m.value}</dd>
                  </div>
                  <p className="mt-1 text-[0.72rem] text-muted">{m.note}</p>
                </div>
              ))}
            </dl>

            <div className="mt-6 border-t border-line pt-4">
              <p className="eyebrow mb-3">What to change next time</p>
              <ul className="space-y-2.5">
                {result.feedback.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[0.84rem] leading-relaxed text-soft">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-[12px] border border-line bg-paper p-4">
              <p className="eyebrow mb-2">One observation, one next step</p>
              <p className="text-[0.86rem] leading-relaxed text-soft">
                {result.pace === "slow"
                  ? `You spoke at ${result.wpm} wpm, below the 110-165 band that reads as composed, so the room waited between ideas.`
                  : result.pace === "fast"
                    ? `At ${result.wpm} wpm you ran past the 110-165 band, which usually means ideas arrive faster than they land.`
                    : `Pace sat inside the composed band at ${result.wpm} wpm, so this round was about content rather than speed.`}
              </p>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-soft">
                {result.fillers > 3
                  ? "Next step: re-run the same topic and aim for under three fillers, swapping each one for a half-second pause."
                  : result.relevance < 40
                    ? "Next step: open with the topic's own words in your first sentence, then add one example that proves it."
                    : "Next step: keep the pace and add one concrete example in the middle third, then re-run to see if the number moves."}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link href="/roadmap?goal=stage-fear" className="btn btn-sm btn-solid">Open your seven-day plan</Link>
                <Link href="/initiatives/fluency-sessions" className="link-line self-center text-[0.8rem]">
                  Fluency Sessions <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>

            {speak && (
              <a
                href={speak.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm mt-6 w-full"
              >
                Join a fluency batch <ArrowUpRight size={13} className="btn-arrow" />
              </a>
            )}
          </div>
        )}

        <div className="mt-8 border-t border-line pt-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="eyebrow">Local progress</p>
            {history.length > 0 && (
              <button type="button" onClick={clearHistory} className="link-line text-[0.72rem] text-muted">
                <Trash2 size={11} aria-hidden="true" /> Clear
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-muted">
              <Info size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
              No attempts saved yet. Your last {HISTORY_MAX} scored attempts stay in this browser only, so
              you can see whether the number is actually moving.
            </p>
          ) : (
            <>
              <p className="mb-3 text-[0.78rem] text-muted">
                Best so far <span className="num text-ink">{best}</span> · {history.length} of {HISTORY_MAX} saved
              </p>
              <ol className="space-y-2">
                {history.map((h) => (
                  <li
                    key={h.at}
                    className="flex items-baseline justify-between gap-3 border-t border-line pt-2 text-[0.78rem]"
                  >
                    <span className="truncate text-soft" title={h.topic}>
                      {new Date(h.at).toLocaleDateString(undefined, { day: "2-digit", month: "short" })}
                      {" · "}
                      {h.wpm} wpm · {h.fillers} fillers
                    </span>
                    <span className="num shrink-0 text-ink">{h.score}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
