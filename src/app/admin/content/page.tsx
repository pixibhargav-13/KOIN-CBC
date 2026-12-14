import type { Metadata } from "next";
import { Card, DemoNote, PageHeader, TableWrap } from "@/components/ui";
import { pageTone, sitePages } from "../_data";
import { EventsTable, HomeFacts, Stories } from "./content-client";

export const metadata: Metadata = { title: "Website content" };

export default function AdminContent() {
  const pending = sitePages.filter((p) => p.status !== "Published");

  return (
    <>
      <PageHeader title="Website content" sub="Pages, stories, events and the facts shown on the public site." />

      <Card title="Waiting to be published" action={<span className="chip chip-warning">{pending.length + 1} items</span>}>
        <ul className="flex flex-col gap-3 text-sm">
          {pending.map((p) => (
            <li key={p.name} className="flex flex-wrap items-center gap-2.5">
              <span className={`chip ${pageTone[p.status]}`}>{p.status}</span>
              <span className="font-semibold">{p.name} page</span>
              <span className="text-mute">Last edited {p.edited}</span>
            </li>
          ))}
          <li className="flex flex-wrap items-center gap-2.5">
            <span className="chip chip-info">In review</span>
            <span className="font-semibold">Story: How one referral became a second clinic</span>
            <span className="text-mute">Sent by Dhruv Trivedi</span>
          </li>
        </ul>
      </Card>

      <HomeFacts />

      <div className="grid gap-4 xl:grid-cols-2">
        <Card title="Site pages" pad={false}>
          <TableWrap>
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">Page</th>
                  <th scope="col">Last edited</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {sitePages.map((p) => (
                  <tr key={p.name}>
                    <th scope="row">
                      <span className="flex flex-col gap-0.5">
                        <span>{p.name}</span>
                        <span className="text-xs font-normal text-mute">{p.path}</span>
                      </span>
                    </th>
                    <td className="whitespace-nowrap text-mute">{p.edited}</td>
                    <td><span className={`chip ${pageTone[p.status]}`}>{p.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        </Card>

        <Stories />
      </div>

      <EventsTable />

      <DemoNote>Demo data. Event edits, new stories and saved facts stay on this screen and reset when the page reloads.</DemoNote>
    </>
  );
}
