"use client";

import { useEffect, useState, type CSSProperties } from "react";

/**
 * Played-state lives in memory, not storage: every full load or refresh is a new
 * document, so the intro plays again, while client-side navigation keeps the same
 * module instance and therefore never replays it.
 */
let playedThisDocument = false;

/**
 * Five-phase brand intro: particles arrive, connect into a constellation, resolve
 * into the InteractUp symbol, reveal the wordmark, then dissolve.
 * Plays on every full page load and refresh, never on client-side navigation,
 * never blocks the page behind it, and can never stick.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (playedThisDocument) {
      const id = window.requestAnimationFrame(() => setPhase("done"));
      return () => window.cancelAnimationFrame(id);
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let cancelled = false;

    const started = performance.now();
    const finish = () => {
      if (cancelled) return;
      setPhase("out");
      timers.push(
        window.setTimeout(() => {
          setPhase("done");
          // Hard kill switch: even if this component never unmounts, the overlay
          // is removed from the layout by CSS.
          playedThisDocument = true;
          document.documentElement.classList.add("iu-intro-seen");
        }, 700),
      );
    };

    const arm = () => {
      if (cancelled) return;
      setReady(true);
      timers.push(window.setTimeout(finish, reduce ? 80 : 300));
    };

    const onVisible = () => {
      if (document.visibilityState === "visible" && performance.now() - started > 2200) finish();
    };
    document.addEventListener("visibilitychange", onVisible);
    timers.push(window.setTimeout(arm, reduce ? 320 : 1400));
    // Hard ceiling: the overlay can never outlive 2.4s.
    timers.push(window.setTimeout(finish, 2400));

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className="iu-intro"
      data-phase={phase}
      data-ready={ready ? "true" : "false"}
      role="status"
      aria-label="InteractUp is loading"
    >
      <div className="iu-intro-inner">
        <div className="iu-intro-stage">
          <svg className="iu-intro-svg" viewBox="0 0 200 200" aria-hidden="true">
        <line className="iu-intro-line" x1="100" y1="26" x2="150" y2="50" style={{ "animationDelay": "260ms" }} />
        <line className="iu-intro-line" x1="150" y1="50" x2="160" y2="108" style={{ "animationDelay": "305ms" }} />
        <line className="iu-intro-line" x1="160" y1="108" x2="122" y2="152" style={{ "animationDelay": "350ms" }} />
        <line className="iu-intro-line" x1="122" y1="152" x2="66" y2="158" style={{ "animationDelay": "395ms" }} />
        <line className="iu-intro-line" x1="66" y1="158" x2="28" y2="124" style={{ "animationDelay": "440ms" }} />
        <line className="iu-intro-line" x1="28" y1="124" x2="22" y2="72" style={{ "animationDelay": "485ms" }} />
        <line className="iu-intro-line" x1="22" y1="72" x2="56" y2="32" style={{ "animationDelay": "530ms" }} />
        <line className="iu-intro-line" x1="56" y1="32" x2="100" y2="26" style={{ "animationDelay": "575ms" }} />
        <line className="iu-intro-line" x1="96" y1="96" x2="150" y2="50" style={{ "animationDelay": "620ms" }} />
        <line className="iu-intro-line" x1="96" y1="96" x2="28" y2="124" style={{ "animationDelay": "665ms" }} />
        <circle className="iu-intro-dot" cx="100" cy="26" r="2.4" style={{ "--fx": "0px", "--fy": "99px", "animationDelay": "0ms" } as CSSProperties} />
        <circle className="iu-intro-dot" cx="150" cy="50" r="2.4" style={{ "--fx": "-67px", "--fy": "67px", "animationDelay": "55ms" } as CSSProperties} />
        <circle className="iu-intro-dot" cx="160" cy="108" r="2.4" style={{ "--fx": "-81px", "--fy": "-10px", "animationDelay": "110ms" } as CSSProperties} />
        <circle className="iu-intro-dot" cx="122" cy="152" r="2.4" style={{ "--fx": "-29px", "--fy": "-70px", "animationDelay": "165ms" } as CSSProperties} />
        <circle className="iu-intro-dot" cx="66" cy="158" r="2.4" style={{ "--fx": "45px", "--fy": "-78px", "animationDelay": "220ms" } as CSSProperties} />
        <circle className="iu-intro-dot" cx="28" cy="124" r="2.4" style={{ "--fx": "97px", "--fy": "-32px", "animationDelay": "275ms" } as CSSProperties} />
        <circle className="iu-intro-dot" cx="22" cy="72" r="2.4" style={{ "--fx": "105px", "--fy": "37px", "animationDelay": "330ms" } as CSSProperties} />
        <circle className="iu-intro-dot" cx="56" cy="32" r="2.4" style={{ "--fx": "59px", "--fy": "91px", "animationDelay": "385ms" } as CSSProperties} />
        <circle className="iu-intro-dot" cx="96" cy="96" r="2.4" style={{ "--fx": "5px", "--fy": "5px", "animationDelay": "440ms" } as CSSProperties} />
            <g transform="translate(50 50)">
              <path
                className="iu-intro-mark-line"
                d="M33.00,6.50 L44.50,6.50 L59.00,11.50 L66.00,16.50 L71.50,24.00 L83.50,28.50 L94.00,38.00 L98.00,45.50 L100.00,53.00 L100.00,62.00 L98.00,69.50 L94.00,76.50 L89.50,81.00 L95.00,89.00 L95.00,92.00 L89.50,93.50 L84.00,93.00 L78.00,89.00 L69.50,91.50 L54.00,91.50 L39.00,85.50 L32.50,80.00 L28.50,74.00 L22.00,72.50 L20.00,75.00 L14.50,77.00 L7.50,76.50 L4.50,74.50 L10.50,66.00 L10.50,64.00 L4.50,57.50 L0.50,47.00 L0.00,40.50 L2.00,29.50 L8.00,19.50 L14.00,14.00 L23.00,9.00 Z M35.00,9.00 L24.00,11.50 L15.00,16.50 L9.00,22.50 L4.50,30.50 L3.00,36.00 L4.00,50.00 L8.00,58.00 L14.00,64.00 L8.50,72.50 L9.00,74.00 L17.00,73.50 L21.00,69.50 L35.50,73.00 L52.50,70.50 L64.00,63.50 L72.00,52.00 L74.00,44.50 L74.00,37.50 L72.00,29.50 L67.00,21.50 L59.00,14.50 L54.00,12.00 L46.00,9.50 Z M74.50,27.50 L76.50,36.00 L76.50,45.50 L74.50,53.00 L69.00,62.00 L62.50,68.00 L53.50,73.00 L42.50,75.50 L32.50,75.00 L37.50,81.00 L42.50,84.50 L55.50,89.00 L68.00,89.00 L79.00,86.00 L83.00,90.00 L92.00,90.00 L87.00,83.00 L86.50,80.00 L91.50,75.50 L96.50,65.50 L97.50,60.50 L96.50,49.00 L92.50,40.50 L85.50,33.00 Z"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="1"
                fillRule="evenodd"
              />
              <path className="iu-intro-mark" d="M33.00,6.50 L44.50,6.50 L59.00,11.50 L66.00,16.50 L71.50,24.00 L83.50,28.50 L94.00,38.00 L98.00,45.50 L100.00,53.00 L100.00,62.00 L98.00,69.50 L94.00,76.50 L89.50,81.00 L95.00,89.00 L95.00,92.00 L89.50,93.50 L84.00,93.00 L78.00,89.00 L69.50,91.50 L54.00,91.50 L39.00,85.50 L32.50,80.00 L28.50,74.00 L22.00,72.50 L20.00,75.00 L14.50,77.00 L7.50,76.50 L4.50,74.50 L10.50,66.00 L10.50,64.00 L4.50,57.50 L0.50,47.00 L0.00,40.50 L2.00,29.50 L8.00,19.50 L14.00,14.00 L23.00,9.00 Z M35.00,9.00 L24.00,11.50 L15.00,16.50 L9.00,22.50 L4.50,30.50 L3.00,36.00 L4.00,50.00 L8.00,58.00 L14.00,64.00 L8.50,72.50 L9.00,74.00 L17.00,73.50 L21.00,69.50 L35.50,73.00 L52.50,70.50 L64.00,63.50 L72.00,52.00 L74.00,44.50 L74.00,37.50 L72.00,29.50 L67.00,21.50 L59.00,14.50 L54.00,12.00 L46.00,9.50 Z M74.50,27.50 L76.50,36.00 L76.50,45.50 L74.50,53.00 L69.00,62.00 L62.50,68.00 L53.50,73.00 L42.50,75.50 L32.50,75.00 L37.50,81.00 L42.50,84.50 L55.50,89.00 L68.00,89.00 L79.00,86.00 L83.00,90.00 L92.00,90.00 L87.00,83.00 L86.50,80.00 L91.50,75.50 L96.50,65.50 L97.50,60.50 L96.50,49.00 L92.50,40.50 L85.50,33.00 Z" fillRule="evenodd" />
            </g>
          </svg>
        </div>
        <p className="iu-intro-name">INTERACTUP</p>
        <p className="iu-intro-tag">Accelerating Potential</p>
        <div className="iu-intro-bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
