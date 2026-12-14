import { PageHeader } from "@/components/ui";
import { ThankYous } from "./thank-yous";

export const metadata = { title: "Closed business" };

export default function ClosedBusinessPage() {
  return (
    <>
      <PageHeader title="Closed business" sub="When a referral turns into paid work, say thanks. It is how the chapter knows what it is worth." />
      <ThankYous />
    </>
  );
}
