import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { Composer } from "./composer";

export const metadata: Metadata = { title: "Announcements" };

export default function AnnouncementsPage() {
  return (
    <>
      <PageHeader title="Announcements" sub="Send a message to the chapter by WhatsApp, email or push." />
      <Composer />
    </>
  );
}
