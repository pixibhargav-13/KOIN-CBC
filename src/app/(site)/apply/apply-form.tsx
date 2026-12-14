"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { categoryTree, chapterBySlug, chapters } from "@/lib/data";
import { ProfessionOptions } from "../parts";

const steps = ["You and your business", "Category and chapter", "Two references", "Review and submit"];

const empty = {
  name: "", phone: "", email: "", business: "", years: "", website: "", about: "",
  category: "", chapter: chapters[0].slug,
  ref1Name: "", ref1Business: "", ref1Phone: "",
  ref2Name: "", ref2Business: "", ref2Phone: "",
};
type Form = typeof empty;

export function ApplyForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(empty);
  const [done, setDone] = useState(false);

  const chapter = chapterBySlug(form.chapter) ?? chapters[0];
  const seatOpen = chapter.openCategories.includes(form.category);

  const bind = (key: keyof Form) => ({
    id: `apply-${key}`,
    value: form[key],
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  function next(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < steps.length - 1) setStep(step + 1);
    else setDone(true);
  }

  if (done) {
    return (
      <div className="card flex flex-col gap-4 p-6 sm:p-8" role="status">
        <span className="chip chip-success self-start">Application received</span>
        <h2 className="text-[26px] leading-tight font-bold text-navy">
          Application received — the membership committee will call you.
        </h2>
        <p className="text-[16px] leading-relaxed text-ink-2">
          Thank you, {form.name.split(" ")[0]}. The {chapter.name} membership committee will check the {form.category.toLowerCase()} seat, speak to your two references and call you on {form.phone}.
          {!seatOpen && " The seat is currently taken, so you have been added to the waitlist for it."}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href={`/visit?chapter=${chapter.slug}`} className="btn btn-primary">Book a guest visit meanwhile</Link>
          <Link href="/" className="btn btn-secondary">Back to home</Link>
        </div>
      </div>
    );
  }

  const review: { heading: string; rows: [string, string][] }[] = [
    { heading: steps[0], rows: [["Name", form.name], ["Mobile", form.phone], ["Email", form.email], ["Business", form.business], ["Years in business", form.years], ["Website", form.website || "Not given"]] },
    { heading: steps[1], rows: [["Category", form.category], ["Chapter", chapter.name], ["Seat", seatOpen ? "Open" : "Taken · waitlist"]] },
    { heading: steps[2], rows: [["Reference 1", `${form.ref1Name}, ${form.ref1Business} · ${form.ref1Phone}`], ["Reference 2", `${form.ref2Name}, ${form.ref2Business} · ${form.ref2Phone}`]] },
  ];

  return (
    <div className="flex flex-col gap-6">
      <ol className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Application steps">
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className="flex flex-col gap-2">
            <span className={`h-1.5 rounded-full ${i <= step ? "bg-navy" : "bg-neutral-bg"}`} />
            <span className="flex items-center gap-2">
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold ${i <= step ? "bg-navy text-white" : "bg-neutral-bg text-ink-2"}`}>
                {i + 1}
              </span>
              <span className={`hidden text-[13px] sm:inline ${i === step ? "font-semibold text-ink" : "text-mute"}`}>{s}</span>
            </span>
          </li>
        ))}
      </ol>

      <form onSubmit={next} className="card flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex flex-col gap-1">
          <span className="eyebrow">Step {step + 1} of {steps.length}</span>
          <h2 className="text-[24px] font-bold text-navy">{steps[step]}</h2>
        </div>

        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="field" htmlFor="apply-name">Full name<input type="text" required autoComplete="name" {...bind("name")} /></label>
            <label className="field" htmlFor="apply-phone">Mobile number<input type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91" {...bind("phone")} /></label>
            <label className="field" htmlFor="apply-email">Email<input type="email" required autoComplete="email" {...bind("email")} /></label>
            <label className="field" htmlFor="apply-business">Business name<input type="text" required autoComplete="organization" {...bind("business")} /></label>
            <label className="field" htmlFor="apply-years">Years in business<input type="number" required min={0} max={80} inputMode="numeric" {...bind("years")} /></label>
            <label className="field" htmlFor="apply-website">Website (optional)<input type="text" inputMode="url" placeholder="www.example.com" {...bind("website")} /></label>
            <label className="field sm:col-span-2" htmlFor="apply-about">What does your business do, and for whom?<textarea rows={3} required {...bind("about")} /></label>
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field" htmlFor="apply-category">
                Your profession category
                <select required {...bind("category")}>
                  <option value="" disabled>Choose a category</option>
                  <ProfessionOptions tree={categoryTree} />
                </select>
              </label>
              <label className="field" htmlFor="apply-chapter">
                Chapter you want to join
                <select required {...bind("chapter")}>
                  {chapters.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name} · {c.day}s, {c.area}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="flex flex-col gap-2 rounded-[10px] bg-soft p-4" aria-live="polite">
              <span className="text-[13px] font-medium text-ink-2">Seat check</span>
              {!form.category ? (
                <span className="text-sm text-mute">Choose a category to see whether the seat is open in {chapter.name}.</span>
              ) : seatOpen ? (
                <>
                  <span className="chip chip-success self-start">Open</span>
                  <span className="text-sm text-ink-2">The {form.category.toLowerCase()} seat is open in {chapter.name}. You can apply for it now.</span>
                </>
              ) : (
                <>
                  <span className="chip chip-warning self-start">Taken</span>
                  <span className="text-sm text-ink-2">
                    The {form.category.toLowerCase()} seat is taken in {chapter.name}. Try another chapter, or continue and we will place you on the waitlist.
                  </span>
                </>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-6">
            <p className="text-[15px] leading-relaxed text-ink-2">
              Give two people who have done business with you, such as a client or a supplier. The membership committee will call them.
            </p>
            {([1, 2] as const).map((n) => (
              <fieldset key={n} className="flex flex-col gap-4">
                <legend className="pb-3 text-[15px] font-semibold">Reference {n}</legend>
                <div className="grid gap-5 sm:grid-cols-3">
                  <label className="field" htmlFor={`apply-ref${n}Name`}>Name<input type="text" required {...bind(`ref${n}Name`)} /></label>
                  <label className="field" htmlFor={`apply-ref${n}Business`}>Business<input type="text" required {...bind(`ref${n}Business`)} /></label>
                  <label className="field" htmlFor={`apply-ref${n}Phone`}>Mobile number<input type="tel" required inputMode="tel" {...bind(`ref${n}Phone`)} /></label>
                </div>
              </fieldset>
            ))}
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6">
            {review.map((block, i) => (
              <div key={block.heading} className="flex flex-col gap-3 rounded-[10px] border border-hairline p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[15px] font-bold">{block.heading}</h3>
                  <button type="button" className="link inline-flex min-h-11 items-center text-sm" onClick={() => setStep(i)}>
                    Edit<span className="sr-only"> {block.heading}</span>
                  </button>
                </div>
                <dl className="grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
                  {block.rows.map(([k, v]) => (
                    <div key={k} className="flex min-w-0 flex-col gap-0.5">
                      <dt className="text-[13px] text-mute">{k}</dt>
                      <dd className="font-medium break-words">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            <label htmlFor="apply-confirm" className="flex min-h-11 items-start gap-3 text-sm text-ink-2">
              <input id="apply-confirm" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-navy" />
              I confirm these details are correct and I agree that the membership committee may contact my references.
            </label>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
          {step > 0 ? (
            <button type="button" className="btn btn-secondary" onClick={() => setStep(step - 1)}>Back</button>
          ) : (
            <span />
          )}
          <button type="submit" className="btn btn-primary">
            {step === steps.length - 1 ? "Submit application" : "Next"}
          </button>
        </div>
      </form>
    </div>
  );
}
