import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { OneToOnes } from "./one-to-ones-client";

export const metadata = { title: "One-to-ones" };

export default function OneToOnesPage() {
  return (
    <>
      <PageHeader title="One-to-ones" sub="Sit down with one member at a time. It is where most referrals start.">
        <Link href="#log" className="btn btn-primary">Log a one-to-one</Link>
      </PageHeader>
      <OneToOnes />
    </>
  );
}
