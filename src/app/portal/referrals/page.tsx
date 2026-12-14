import { PageHeader } from "@/components/ui";
import { ReferralsBoard } from "./board";

export const metadata = { title: "Referrals" };

export default function ReferralsPage() {
  return (
    <>
      <PageHeader title="Referrals" sub="Every referral stays open until the receiver closes it or marks it lost." />
      <ReferralsBoard />
    </>
  );
}
