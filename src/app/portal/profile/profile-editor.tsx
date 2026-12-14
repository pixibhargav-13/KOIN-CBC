"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Avatar, Card, PageHeader, TierChip } from "@/components/ui";
import { Qr } from "@/components/member-qr";
import { toast } from "@/components/toaster";
import { me, myChapter, testimonials } from "@/lib/data";

const cardLink = `https://koin.example/members/${me.slug}`;
/** Profile form and digital card. Saved values stay on this screen only. */
export function ProfileEditor() {
  const [form, setForm] = useState({
    business: me.business, phone: me.phone, web: "", about: me.about, ideal: me.idealReferral, services: me.services.join(", "),
  });
  const [shown, setShown] = useState({ "Phone number": false, Testimonials: true, "Photo gallery": true });
  const [card, setCard] = useState({ business: me.business, phone: me.phone });
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof typeof form, v: string) => { setForm((f) => ({ ...f, [k]: v })); setDirty(true); setError(""); };

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!form.business.trim()) return setError("Business name cannot be empty.");
    if (!form.phone.trim()) return setError("Add a phone number so members can reach you.");
    if (form.about.trim().length < 20) return setError("Write at least a sentence about what you do.");
    if (form.web.trim() && !/^https?:\/\/\S+\.\S+/.test(form.web.trim())) return setError("Website should start with https:// and be a full address.");
    setCard({ business: form.business.trim(), phone: form.phone.trim() });
    setDirty(false);
    setError("");
    toast("Profile saved. Your digital card is updated");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(cardLink);
      toast("Card link copied");
    } catch {
      toast(`Copy did not work here. Your link: ${cardLink}`);
    }
  };

  const share = () => {
    const text = `${me.name}, ${card.business} (${me.category}, ${myChapter.name}). My KOIN card: ${cardLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    toast("Opening WhatsApp with your card");
  };

  return (
    <>
      <PageHeader title="My profile & card" sub="What members and the public see about you. A complete profile gets more referrals.">
        <Link href={`/members/${me.slug}`} className="btn btn-secondary">View public profile</Link>
        <button type="submit" form="profile-form" className="btn btn-primary">Save changes</button>
      </PageHeader>

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_360px]">
        <form id="profile-form" onSubmit={save} noValidate className="card grid gap-4 p-6 md:grid-cols-2">
          <div className="flex items-center gap-4 md:col-span-2">
            <Avatar name={me.name} size={64} gold />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="text-lg font-bold">{me.name}</span>
              <span className="flex flex-wrap items-center gap-2 text-sm text-mute">{me.category} · {myChapter.name} <TierChip score={me.score} /></span>
            </div>
            <button type="button" className="btn btn-secondary min-h-10 px-4" data-toast="Photo upload opens here in the live product">Change photo</button>
          </div>
          <label className="field" htmlFor="p-biz">Business name<input id="p-biz" type="text" value={form.business} onChange={(e) => set("business", e.target.value)} /></label>
          <label className="field" htmlFor="p-cat">Category (set by the membership committee)<input id="p-cat" type="text" defaultValue={me.category} disabled className="bg-soft!" /></label>
          <label className="field" htmlFor="p-phone">Phone<input id="p-phone" type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} /></label>
          <label className="field" htmlFor="p-web">Website<input id="p-web" type="url" placeholder="https://" value={form.web} onChange={(e) => set("web", e.target.value)} /></label>
          <label className="field md:col-span-2" htmlFor="p-about">About<textarea id="p-about" rows={3} value={form.about} onChange={(e) => set("about", e.target.value)} /></label>
          <label className="field md:col-span-2" htmlFor="p-ideal">My ideal referral<textarea id="p-ideal" rows={2} value={form.ideal} onChange={(e) => set("ideal", e.target.value)} /></label>
          <label className="field md:col-span-2" htmlFor="p-services">Services (comma separated)<input id="p-services" type="text" value={form.services} onChange={(e) => set("services", e.target.value)} /></label>
          <fieldset className="flex flex-col gap-2.5 md:col-span-2">
            <legend className="mb-2 text-[13px] font-medium text-ink-2">Show on my public profile</legend>
            {(Object.keys(shown) as (keyof typeof shown)[]).map((x, i) => (
              <label key={x} htmlFor={`pub-${i}`} className="flex min-h-8 cursor-pointer items-center gap-2.5 text-sm">
                <input id={`pub-${i}`} type="checkbox" checked={shown[x]} onChange={(e) => { setShown({ ...shown, [x]: e.target.checked }); setDirty(true); }} className="size-4" />{x}
              </label>
            ))}
          </fieldset>
          {error && <p className="rounded-lg bg-danger-bg px-3.5 py-2.5 text-[13px] font-medium text-danger md:col-span-2" role="alert">{error}</p>}
          <div className="flex flex-wrap items-center gap-3 md:col-span-2">
            <button type="submit" className="btn btn-primary">Save changes</button>
            <span className={`chip ${dirty ? "chip-warning" : "chip-success"}`} role="status">{dirty ? "Unsaved changes" : "All changes saved"}</span>
          </div>
        </form>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-5 rounded-[14px] bg-navy p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-xs tracking-[1.2px] text-on-navy uppercase">Digital card</span>
                <span className="font-[family-name:var(--font-display)] text-xl font-bold text-white">{me.name}</span>
                <span className="text-sm text-[#c9d5e8]">{card.business}</span>
                <span className="text-sm text-[#c9d5e8]">{me.category} · {myChapter.name}</span>
                <span className="mt-2 text-sm text-white">{card.phone}</span>
              </div>
              <Qr value={cardLink} size={132} label="QR code for my digital card" />
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button type="button" className="btn btn-gold" onClick={share}>Share on WhatsApp</button>
              <button type="button" className="btn btn-ghost-navy" onClick={copyLink}>Copy link</button>
            </div>
          </div>

          <Card title="Testimonials">
            {shown.Testimonials ? (
              <div className="flex flex-col gap-4">
                {testimonials.map((t) => (
                  <figure key={t.from} className="flex flex-col gap-2">
                    <blockquote className="text-sm leading-relaxed text-ink-2">&ldquo;{t.text}&rdquo;</blockquote>
                    <figcaption className="text-[13px] font-semibold">{t.from}</figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <p className="text-sm text-mute">Testimonials are hidden from your public profile. Tick the box to show them again.</p>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
