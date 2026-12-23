"use client";

import { useState } from "react";
import { ArrowUpRight, Calculator, Send } from "lucide-react";
import { immersion } from "@/content/immersion";
import { inr } from "@/lib/utils";

const WHATSAPP = "918433553501";

export function ImmersionEstimator() {
  const [students, setStudents] = useState(20);
  const [days, setDays] = useState(2);
  const perStudent = immersion.rate * days;
  const total = perStudent * students;

  return (
    <div className="rounded-[18px] border border-line bg-raised p-6 md:p-8">
      <div className="mb-6 flex items-center gap-2">
        <Calculator size={16} className="text-violet" />
        <p className="eyebrow">Cohort budget estimator</p>
      </div>

      <div className="space-y-6">
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label htmlFor="cohort" className="text-[0.86rem] text-soft">Cohort size</label>
            <span className="num text-[0.9rem] text-ink">{students} students</span>
          </div>
          <input
            id="cohort"
            type="range"
            min={20}
            max={200}
            step={5}
            value={students}
            onChange={(e) => setStudents(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label htmlFor="days" className="text-[0.86rem] text-soft">Immersion duration</label>
            <span className="num text-[0.9rem] text-ink">{days} days</span>
          </div>
          <input
            id="days"
            type="range"
            min={2}
            max={7}
            step={1}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full"
          />
          <div className="mt-1 flex justify-between text-[0.76rem] uppercase tracking-[0.1em] text-muted">
            <span>2 days</span>
            <span>7 days</span>
          </div>
        </div>
      </div>

      <dl className="mt-7 space-y-3 border-t border-line pt-5">
        <div className="flex items-baseline justify-between">
          <dt className="text-[0.84rem] text-soft">Starting rate per student</dt>
          <dd className="num text-[1.05rem] text-ink">{inr(perStudent)}</dd>
        </div>
        <div className="flex items-baseline justify-between">
          <dt className="text-[0.84rem] text-soft">Estimated cohort total</dt>
          <dd className="num font-display text-[2rem] leading-none text-ink">{inr(total)}</dd>
        </div>
      </dl>

      <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
        Indicative only. All-inclusive from ₹3,000 per student per day. Final quotes scale with
        accommodation tier, custom workshops and extended NCR visits.
      </p>

      <a
        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
          `Hello InteractUp, I would like a university immersion proposal for a cohort of ${students} students over ${days} days (indicative ${inr(total)}).`,
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-solid btn-sm mt-5 w-full"
      >
        Request a tailored proposal <ArrowUpRight size={13} className="btn-arrow" />
      </a>
    </div>
  );
}

export function ProposalForm() {
  const [form, setForm] = useState({ univ: "", coord: "", email: "", phone: "", cohort: "20", month: "" });
  const [sent, setSent] = useState(false);

  const message = `New InteractUp Immersion Inquiry
Institution: ${form.univ}
Coordinator: ${form.coord} (${form.phone}, ${form.email})
Cohort: ${form.cohort} students
Preferred month: ${form.month || "Upcoming term"}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const field = "w-full rounded-[10px] border border-line bg-paper px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-ink";

  return (
    <form onSubmit={submit} className="rounded-[18px] border border-line bg-deep p-6 md:p-8">
      <p className="eyebrow mb-5">Request a university proposal</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-[0.8rem] uppercase tracking-[0.12em] text-muted">University / college</span>
          <input required value={form.univ} onChange={(e) => setForm({ ...form, univ: e.target.value })} className={field} />
        </label>
        <label>
          <span className="mb-1.5 block text-[0.8rem] uppercase tracking-[0.12em] text-muted">Faculty coordinator</span>
          <input required value={form.coord} onChange={(e) => setForm({ ...form, coord: e.target.value })} className={field} />
        </label>
        <label>
          <span className="mb-1.5 block text-[0.8rem] uppercase tracking-[0.12em] text-muted">Official email</span>
          <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} />
        </label>
        <label>
          <span className="mb-1.5 block text-[0.8rem] uppercase tracking-[0.12em] text-muted">Phone / WhatsApp</span>
          <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={field} />
        </label>
        <label>
          <span className="mb-1.5 block text-[0.8rem] uppercase tracking-[0.12em] text-muted">Cohort size</span>
          <input required type="number" min={20} value={form.cohort} onChange={(e) => setForm({ ...form, cohort: e.target.value })} className={field} />
        </label>
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-[0.8rem] uppercase tracking-[0.12em] text-muted">Preferred month</span>
          <input value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} placeholder="e.g. February 2027" className={field} />
        </label>
      </div>
      <button type="submit" className="btn btn-solid btn-sm mt-5 w-full">
        <Send size={13} /> Continue to WhatsApp
      </button>
      <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">
        {sent
          ? "WhatsApp should have opened with your details. If it did not, the button below opens the chat directly."
          : "Your details are formatted into a WhatsApp message. This site does not store them."}
      </p>
      {sent && (
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="link-line mt-2 inline-flex text-[0.76rem]">
          Open WhatsApp directly <ArrowUpRight size={12} />
        </a>
      )}
    </form>
  );
}
