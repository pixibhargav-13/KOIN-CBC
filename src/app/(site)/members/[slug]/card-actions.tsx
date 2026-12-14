"use client";

import { useState } from "react";

/** Demo-only actions for the digital business card. */
export function CardActions({ name }: { name: string }) {
  const [note, setNote] = useState("");

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setNote("Profile link copied. Paste it into WhatsApp or email.");
    } catch {
      setNote("Copy the address of this page to share the card.");
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" className="btn btn-primary" onClick={() => setNote(`${name} has been saved to your contacts.`)}>
          Save contact
        </button>
        <button type="button" className="btn btn-secondary" onClick={share}>
          Share
        </button>
      </div>
      <p className="min-h-5 text-[13px] text-success" role="status">{note}</p>
    </div>
  );
}
