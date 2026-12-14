import type { Metadata } from "next";
import { Card, DemoNote, PageHeader } from "@/components/ui";
import { chapters } from "@/lib/data";
import { chapterHealth } from "../_data";
import { ChaptersBoard } from "./launch";

export const metadata: Metadata = { title: "Chapters" };

export default function AdminChapters() {
  const watch = chapters.filter((c) => chapterHealth(c).label !== "Healthy");

  return (
    <>
      <PageHeader title="Chapters" sub="Seat fill, meeting details and health for every chapter, and the launch checklist for the next one." />

      {watch.length > 0 && (
        <Card title="Needs attention">
          <ul className="flex flex-col gap-3">
            {watch.map((c) => {
              const h = chapterHealth(c);
              return (
                <li key={c.slug} className="flex flex-wrap items-center gap-2.5 text-sm">
                  <span className={`chip ${h.tone}`}>{h.label}</span>
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-mute">{h.why}. {c.openCategories.length} categories open.</span>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      <ChaptersBoard />

      <DemoNote>Demo data. The checklist and new chapters stay on this screen and reset when the page reloads.</DemoNote>
    </>
  );
}
