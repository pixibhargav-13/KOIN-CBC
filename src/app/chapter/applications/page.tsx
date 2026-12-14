import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { ApplicationsBoard } from "./applications-board";

export const metadata: Metadata = { title: "Applications" };

export default function ApplicationsPage() {
  return (
    <>
      <PageHeader title="Applications" sub="One seat per category. The Membership committee checks conflicts, interviews, takes references and votes." />
      <ApplicationsBoard />
    </>
  );
}
