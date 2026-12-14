import type { Metadata } from "next";
import { Card, DemoNote, PageHeader, TableWrap } from "@/components/ui";
import { permissions } from "../_data";
import { UsersClient } from "./users-client";

export const metadata: Metadata = { title: "Members & roles" };

export default function AdminUsers() {
  return (
    <>
      <PageHeader title="Members & roles" sub="Every member across all chapters, and who holds which leadership role for which term." />

      <UsersClient />

      <Card title="What each role can do" pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Role</th>
                <th scope="col">Scope</th>
                <th scope="col">Can do</th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((p) => (
                <tr key={p.role}>
                  <th scope="row" className="whitespace-nowrap">{p.role}</th>
                  <td><span className="chip chip-neutral">{p.scope}</span></td>
                  <td className="min-w-[260px]">{p.can}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Card>

      <DemoNote>Demo data. Role changes stay on this screen and reset when the page reloads. In the live system each one is written to the audit log.</DemoNote>
    </>
  );
}
