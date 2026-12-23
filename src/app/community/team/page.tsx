import type { Metadata } from "next";
import { ArrowUpRight, Lock, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Team login",
  description:
    "InteractUp committee members sign in through the official member portal. This redesign links to it rather than reimplementing authentication.",
  alternates: { canonical: "/community/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team access"
        title={
          <>
            The member portal lives
            <br />
            <span className="italic-serif text-violet">where it belongs.</span>
          </>
        }
        lede="Committee members sign in with their InteractUp email and password on the official site. This redesign deliberately does not host a second login, a second admin console or a second copy of member data."
        aside={
          <div className="rounded-[16px] border border-line bg-raised p-6">
            <Lock size={18} className="text-violet" />
            <p className="mt-4 text-[0.9rem] leading-relaxed text-soft">
              One login, one source of truth. The official portal holds points, citations, tasks and
              offer-letter requests.
            </p>
            <a href={site.official} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-5 w-full">
              Open the official portal
              <ArrowUpRight size={15} className="btn-arrow" />
            </a>
            <p className="mt-3 text-[0.7rem] text-muted">Opens interactup.in in a new tab.</p>
          </div>
        }
      />

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow mb-4">What is behind that login</p>
            <h2 className="h2 text-ink">Member portal and master admin console.</h2>
            <p className="mt-4 max-w-[52ch] text-[0.95rem] leading-relaxed text-soft">
              The official site signs members in with Firebase Authentication. Members see a leaderboard,
              appreciation citations, tasks, peer reviews and career-vault documents. Admins manage
              committee tenures, competitions, points and passcodes.
            </p>
            <ul className="mt-6 space-y-2.5 text-[0.92rem] text-soft">
              {[
                "Leaderboard and appreciation citations",
                "Claimable tasks with partner requests",
                "Confidential peer reviews",
                "Offer letter and tenure certificate requests",
              ].map((x) => (
                <li key={x} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet" />
                  {x}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[16px] border border-line bg-deep p-7">
            <ShieldCheck size={20} className="text-emerald" />
            <h3 className="h3 mt-4 text-ink">Why this page is not a login form</h3>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-soft">
              Rebuilding authentication would mean duplicating identities, permissions and member records.
              It would also mean asking committee members to trust a hackathon build with credentials.
              Linking to the real portal keeps one source of truth and removes an entire class of security
              risk from this project.
            </p>
            <p className="mt-4 border-t border-line pt-4 text-[0.8rem] leading-relaxed text-muted">
              The original site exposes an admin console inside its public JavaScript bundle behind a
              passcode prompt. This project did not access, probe or reproduce that system.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
