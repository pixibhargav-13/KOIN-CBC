"use client";

import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

type Toast = { id: number; text: string };

/** Show a toast from any client component. */
export function toast(text: string) {
  window.dispatchEvent(new CustomEvent("koin:toast", { detail: text }));
}

/**
 * One listener for the whole app. Any element with `data-toast="message"` shows that
 * message when clicked, so server-rendered pages get working demo buttons without
 * becoming client components. `data-action="print"` opens the print dialog (Save as PDF).
 */
export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const push = (text: string) => {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t.slice(-2), { id, text }]);
      window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
    };
    const onToast = (e: Event) => push((e as CustomEvent<string>).detail);
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-toast],[data-action]");
      if (!el) return;
      if (el.dataset.action === "print") window.print();
      if (el.dataset.toast) push(el.dataset.toast);
    };
    window.addEventListener("koin:toast", onToast);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("koin:toast", onToast);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex flex-col items-center gap-2 px-4 print:hidden" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast-in pointer-events-auto flex max-w-md items-center gap-2.5 rounded-full bg-navy-deep px-5 py-3 text-sm font-medium text-white shadow-[0_12px_32px_rgba(7,27,61,0.28)]">
          <CheckCircle2 size={18} className="shrink-0 text-gold-btn" aria-hidden="true" />
          {t.text}
        </div>
      ))}
    </div>
  );
}
