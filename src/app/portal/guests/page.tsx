import { PageHeader } from "@/components/ui";
import { MyGuests } from "./my-guests";

export const metadata = { title: "Guests" };

export default function GuestsPage() {
  return (
    <>
      <PageHeader title="Guests" sub="A guest may visit twice before applying. Invite people whose profession has an open seat." />
      <MyGuests />
    </>
  );
}
