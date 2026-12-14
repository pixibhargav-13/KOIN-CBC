"use client";

import { useState, type FormEvent } from "react";
import { Card } from "@/components/ui";
import { audiences, channelNames, leader, pastAnnouncements, type Announcement } from "../_data";

export function Composer() {
  const [list, setList] = useState<Announcement[]>(pastAnnouncements);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState(audiences[0]);
  const [channels, setChannels] = useState<string[]>(["WhatsApp"]);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState("");

  const toggle = (c: string) => setChannels((list) => (list.includes(c) ? list.filter((x) => x !== c) : [...list, c]));

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return setError("Add a title and a message before sending.");
    if (channels.length === 0) return setError("Choose at least one channel.");
    const ordered = channelNames.filter((c) => channels.includes(c));
    setList((l) => [{ id: `new-${l.length}`, title: title.trim(), message: message.trim(), audience, channels: ordered, when: "Just now", by: leader.name }, ...l]);
    setConfirm(`Sent to ${audience.toLowerCase()} by ${ordered.join(", ")}.`);
    setError("");
    setTitle("");
    setMessage("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
      <Card title="New announcement">
        <form onSubmit={send} className="flex flex-col gap-4" noValidate>
          <div className="field">
            <label htmlFor="ann-title">Title</label>
            <input id="ann-title" type="text" value={title} maxLength={80} placeholder="Feature presentation this Thursday" onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="ann-message">Message</label>
            <textarea id="ann-message" rows={5} value={message} maxLength={600} placeholder="Keep it short. WhatsApp shows the first two lines." onChange={(e) => setMessage(e.target.value)} />
            <span className="text-xs font-normal text-mute tabular-nums">{message.length} / 600</span>
          </div>
          <div className="field">
            <label htmlFor="ann-audience">Audience</label>
            <select id="ann-audience" value={audience} onChange={(e) => setAudience(e.target.value)}>
              {audiences.map((a) => <option key={a}>{a}</option>)}
            </select>
          </div>
          <fieldset className="flex flex-col gap-1.5">
            <legend className="mb-1.5 text-[13px] font-medium text-ink-2">Channels</legend>
            <div className="flex flex-wrap gap-2.5">
              {channelNames.map((c) => (
                <label key={c} htmlFor={`ann-ch-${c}`} className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-hairline-input bg-white px-3.5 text-sm font-medium">
                  <input id={`ann-ch-${c}`} type="checkbox" className="size-4 accent-navy" checked={channels.includes(c)} onChange={() => toggle(c)} />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>
          {error && <p role="alert" className="rounded-lg bg-danger-bg px-3.5 py-2.5 text-[13px] font-medium text-danger">{error}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary">Send</button>
            {confirm && (
              <span role="status" className="flex items-center gap-2 text-[13px] text-ink-2">
                <span className="chip chip-success">Sent</span>
                {confirm}
              </span>
            )}
          </div>
        </form>
      </Card>

      <Card title="Sent announcements" action={<span className="text-[13px] text-mute tabular-nums">{list.length} sent</span>}>
        <ul className="flex flex-col gap-5">
          {list.map((a) => (
            <li key={a.id} className="flex flex-col gap-2 border-b border-hairline pb-5 last:border-b-0 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="text-[15px] font-bold">{a.title}</h3>
                <span className="text-[13px] text-mute">{a.when}</span>
              </div>
              <p className="text-sm whitespace-pre-line text-ink-2">{a.message}</p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-neutral">{a.audience}</span>
                {a.channels.map((c) => <span key={c} className="chip chip-info">{c}</span>)}
                <span className="text-[13px] text-mute">by {a.by}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
