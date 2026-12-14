import { PageHeader } from "@/components/ui";
import { EventList } from "./event-list";

export const metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <>
      <PageHeader title="Events" sub="Culture, business and learning events across all chapters. Members can bring family where shown." />
      <EventList />
    </>
  );
}
