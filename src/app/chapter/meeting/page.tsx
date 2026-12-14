import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { meetings, myChapter } from "@/lib/data";
import { MeetingRunner } from "./meeting-runner";

export const metadata: Metadata = { title: "Meeting runner" };

export default function MeetingPage() {
  const next = meetings[0];
  return (
    <>
      <PageHeader
        title="Meeting runner"
        sub={`${next.day}, ${next.date} · ${myChapter.time} · Feature presentation: ${next.feature}`}
      />
      <MeetingRunner />
    </>
  );
}
