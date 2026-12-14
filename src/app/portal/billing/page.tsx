import { PageHeader } from "@/components/ui";
import { Billing } from "./billing-client";

export const metadata = { title: "Dues & invoices" };

export default function BillingPage() {
  return (
    <>
      <PageHeader title="Dues & invoices" sub="Membership, meeting and event fees. Every payment gets a GST invoice." />
      <Billing />
    </>
  );
}
