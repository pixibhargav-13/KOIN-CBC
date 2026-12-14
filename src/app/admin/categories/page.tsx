import type { Metadata } from "next";
import { Card, DemoNote, PageHeader } from "@/components/ui";
import { CategoriesClient } from "./categories-client";

export const metadata: Metadata = { title: "Categories" };

export default function AdminCategories() {
  return (
    <>
      <PageHeader title="Category master" sub="The two-level list of professions every chapter fills its seats from." />

      <Card title="Needs a decision" action={<span className="chip chip-warning">1 conflict escalated</span>}>
        <div className="flex flex-col gap-1.5 text-sm">
          <p className="font-semibold">Interior designer at Chapter Pinnacle</p>
          <p className="text-mute">
            Kunal Shah (Shah Interiors) applied for a seat held by Riya Shah. The Membership committee asks whether to add a
            specialist category such as &ldquo;Interior designer, commercial&rdquo; so both can sit without overlap. Adding it below opens that seat in every chapter.
          </p>
        </div>
      </Card>

      <Card title="One seat per category">
        <div className="grid gap-4 text-sm text-ink-2 md:grid-cols-2">
          <p>
            Each chapter holds one member per category, so nobody competes with a fellow member for the same referral.
            A seat is either taken or open; an applicant for a taken seat is stopped at the conflict check and the chapter&rsquo;s Membership committee decides.
          </p>
          <p>
            Categories sit in two levels: a group, then the profession. Specialists coexist because they hold different
            second-level categories in the same group, for example a civil contractor, an architect and an interior designer under Construction &amp; property.
            When two businesses overlap, split the category here instead of sharing a seat.
          </p>
        </div>
      </Card>

      <CategoriesClient />

      <DemoNote>Demo data. Added categories stay on this screen and reset when the page reloads.</DemoNote>
    </>
  );
}
