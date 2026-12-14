import type { Metadata } from "next";
import { Card, DemoNote, PageHeader } from "@/components/ui";
import { AuditClient } from "./audit-client";

export const metadata: Metadata = { title: "Audit log" };

export default function AdminAudit() {
  return (
    <>
      <PageHeader title="Audit log" sub="Who changed what, in which chapter, and when." />

      <Card title="What is recorded">
        <p className="text-sm text-ink-2">
          Every write made by a leadership role or a council admin is recorded here: attendance marks, application moves,
          invoices and refunds, role assignments, fee plans, categories, KOIN Score rules and website content. Entries
          cannot be edited or deleted, and each one keeps the value before and after the change.
        </p>
      </Card>

      <AuditClient />

      <DemoNote>Demo data. Changes made elsewhere in this demo are not added to the log.</DemoNote>
    </>
  );
}
