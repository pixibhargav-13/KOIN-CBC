import type { Metadata } from "next";
import { Card, DemoNote, PageHeader } from "@/components/ui";
import { ScoreRulesClient } from "./score-rules-client";

export const metadata: Metadata = { title: "Score rules" };

export default function AdminScoreRules() {
  return (
    <>
      <PageHeader title="KOIN Score rules" sub="Seven components, 100 points, measured over a rolling six months. Version v4 is in force." />

      <ScoreRulesClient />

      <Card title="How versions work">
        <div className="grid gap-4 text-sm text-ink-2 md:grid-cols-2">
          <p>
            Published rules are versioned. Each version has an effective date and applies only to scores calculated from
            that date on. A new version never rewrites past scores: a member&rsquo;s history, tier changes and past recognition stay exactly as they were recorded.
          </p>
          <p>
            Members see which version produced their score, and every publish is written to the audit log with the old
            and new weights. To undo a change, publish a new version; old versions cannot be edited.
          </p>
        </div>
      </Card>

      <DemoNote>Demo data. Publishing is a local confirmation only; nothing is saved.</DemoNote>
    </>
  );
}
