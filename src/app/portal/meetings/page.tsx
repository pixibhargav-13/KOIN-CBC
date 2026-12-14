import { PageHeader } from "@/components/ui";
import { myChapter } from "@/lib/data";
import { MeetingsBoard } from "./meetings-board";

export const metadata = { title: "Meetings & attendance" };

export default function MeetingsPage() {
  return (
    <>
      <PageHeader title="Meetings & attendance" sub={`${myChapter.name} meets every ${myChapter.day}, ${myChapter.time}, at ${myChapter.venue}.`} />
      <MeetingsBoard />
    </>
  );
}
