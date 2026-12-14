import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { MemberHealth } from "./member-health";

export const metadata: Metadata = { title: "Member health" };

export default function MembersPage() {
  return (
    <>
      <PageHeader title="Member health" sub="KOIN Score, activity and attendance over the last 6 months. Sorted by score, lowest first." />
      <MemberHealth />
    </>
  );
}
