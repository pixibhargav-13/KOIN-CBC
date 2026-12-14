"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Avatar, Status } from "@/components/ui";
import { toast } from "@/components/toaster";
import { asks as seed, me } from "@/lib/data";

type Post = (typeof seed)[number] & { id: string };
const kinds = ["Ask", "Offer"] as const;

/** Asks and offers board. Posting and replying work on this screen only. */
export function AsksBoard() {
  const [list, setList] = useState<Post[]>(seed.map((a, i) => ({ ...a, id: `seed-${i}` })));
  const [kind, setKind] = useState<(typeof kinds)[number]>("Ask");
  const [text, setText] = useState("");
  const [scope, setScope] = useState("My chapter");
  const [error, setError] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [reply, setReply] = useState("");
  const [replyError, setReplyError] = useState("");

  const post = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10) return setError("Write a line or two about who you want to meet or what you can offer.");
    setList((l) => [{ id: `new-${l.length}`, by: me.name, chapter: "Pinnacle", type: kind, text: text.trim(), when: "Just now", replies: 0 }, ...l]);
    setText("");
    setError("");
    toast(`${kind} posted to ${scope === "My chapter" ? "your chapter" : "all chapters"}`);
  };

  const sendReply = (p: Post) => {
    if (!reply.trim()) return setReplyError("Write a short reply first.");
    setList((l) => l.map((x) => (x.id === p.id ? { ...x, replies: x.replies + 1 } : x)));
    setReplyTo(null);
    setReply("");
    setReplyError("");
    toast(`Reply sent privately to ${p.by}`);
  };

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[1fr_360px]">
      <div className="flex min-w-0 flex-col gap-4">
        {list.length === 0 && <p className="card p-8 text-center text-sm text-mute">Nothing on the board yet. Post the first ask.</p>}
        {list.map((a) => (
          <article key={a.id} className="card card-hover flex flex-col gap-3.5 p-5">
            <div className="flex items-center gap-3">
              <Avatar name={a.by} gold={a.type === "Offer"} />
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-semibold">{a.by}{a.by === me.name && <span className="font-normal text-mute"> (you)</span>}</span>
                <span className="text-[13px] text-mute">Chapter {a.chapter} · {a.when}</span>
              </div>
              <Status>{a.type}</Status>
            </div>
            <p className="text-[15px] leading-relaxed">{a.text}</p>
            <div className="flex flex-wrap items-center gap-2.5">
              {a.by === me.name ? (
                <button type="button" className="btn btn-secondary min-h-10 px-4" onClick={() => { setList((l) => l.filter((x) => x.id !== a.id)); toast("Post removed from the board"); }}>Remove my post</button>
              ) : (
                <>
                  <button
                    type="button" className="btn btn-secondary min-h-10 px-4" aria-expanded={replyTo === a.id}
                    onClick={() => { setReplyTo(replyTo === a.id ? null : a.id); setReply(""); setReplyError(""); }}
                  >
                    Reply privately
                  </button>
                  <Link href="/portal/referrals" className="btn btn-secondary min-h-10 px-4">I know someone, give referral</Link>
                </>
              )}
              <span className="text-[13px] text-mute">{a.replies} {a.replies === 1 ? "reply" : "replies"}</span>
            </div>
            {replyTo === a.id && (
              <div className="flex flex-col gap-2.5 rounded-[10px] bg-soft p-4">
                <label className="field" htmlFor={`reply-${a.id}`}>Your reply (only {a.by} sees it)
                  <textarea id={`reply-${a.id}`} rows={2} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="I can introduce you to someone. Call me after Thursday's meeting." />
                </label>
                {replyError && <p className="text-[13px] font-medium text-danger" role="alert">{replyError}</p>}
                <div className="flex flex-wrap gap-2.5">
                  <button type="button" className="btn btn-primary min-h-10 px-4" onClick={() => sendReply(a)}>Send reply</button>
                  <button type="button" className="btn btn-secondary min-h-10 px-4" onClick={() => setReplyTo(null)}>Cancel</button>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      <form onSubmit={post} noValidate className="card flex flex-col gap-4 p-6">
        <h2 className="text-lg font-bold">Post to the board</h2>
        <fieldset className="grid grid-cols-2 gap-2">
          <legend className="sr-only">Type</legend>
          {kinds.map((k) => (
            <label key={k} htmlFor={`a-${k}`} className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm ${kind === k ? "border-2 border-navy font-semibold" : "border border-hairline-input"}`}>
              <input id={`a-${k}`} type="radio" name="type" checked={kind === k} onChange={() => setKind(k)} />{k}
            </label>
          ))}
        </fieldset>
        <label className="field" htmlFor="a-text">Be specific: name the role, company type or area
          <textarea
            id="a-text" rows={4} value={text} onChange={(e) => { setText(e.target.value); setError(""); }}
            placeholder={kind === "Ask" ? "I want an introduction to the facilities head of a hospital that is adding a new wing." : "I can offer a free site visit and estimate to any member opening a new office."}
          />
        </label>
        <label className="field" htmlFor="a-scope">Who sees it
          <select id="a-scope" value={scope} onChange={(e) => setScope(e.target.value)}><option>My chapter</option><option>All chapters</option></select>
        </label>
        {error && <p className="rounded-lg bg-danger-bg px-3.5 py-2.5 text-[13px] font-medium text-danger" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary">Post</button>
      </form>
    </div>
  );
}
