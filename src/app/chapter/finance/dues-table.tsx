"use client";

import { useState } from "react";
import { Avatar, Card, DemoNote, Status, TableWrap } from "@/components/ui";
import { inr, myChapter } from "@/lib/data";
import { duesRows, otherMembers } from "../_data";

const unpaid = duesRows.filter((d) => d.status !== "Paid");

export function DuesTable() {
  const [reminded, setReminded] = useState<string[]>([]);
  const allSent = unpaid.every((d) => reminded.includes(d.member.slug));

  return (
    <Card
      title="Dues by member" pad={false}
      action={
        <button
          type="button" className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50" disabled={allSent}
          onClick={() => setReminded(unpaid.map((d) => d.member.slug))}
        >
          {allSent ? "All reminders sent" : `Remind all ${unpaid.length}`}
        </button>
      }
    >
      <TableWrap>
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">Member</th>
              <th scope="col">Status</th>
              <th scope="col">Invoice</th>
              <th scope="col" className="num">Amount due</th>
              <th scope="col">Reminder</th>
            </tr>
          </thead>
          <tbody>
            {duesRows.map((d) => {
              const sent = reminded.includes(d.member.slug);
              return (
                <tr key={d.member.slug}>
                  <th scope="row">
                    <div className="flex items-center gap-3 whitespace-nowrap">
                      <Avatar name={d.member.name} size={36} />
                      <span>{d.member.name}</span>
                    </div>
                  </th>
                  <td><Status>{d.status}</Status></td>
                  <td className="whitespace-nowrap text-ink-2">{d.note}</td>
                  <td className="num">{d.amount ? inr(d.amount) : "—"}</td>
                  <td>
                    {d.status === "Paid" ? (
                      <span className="text-[13px] text-mute">None needed</span>
                    ) : sent ? (
                      <span className="chip chip-success" role="status">Reminder sent</span>
                    ) : (
                      <button
                        type="button" className="btn btn-secondary" aria-label={`Send reminder to ${d.member.name}`}
                        onClick={() => setReminded((r) => [...r, d.member.slug])}
                      >
                        Send reminder
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </TableWrap>
      <div className="border-t border-hairline p-5">
        <DemoNote>Showing {duesRows.length} sample members of {myChapter.members}. The other {otherMembers} are fully paid. Reminders go by WhatsApp with a payment link.</DemoNote>
      </div>
    </Card>
  );
}
