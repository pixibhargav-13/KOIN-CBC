"use client";

import { useState } from "react";
import { Card, Status, TableWrap } from "@/components/ui";
import { guests } from "@/lib/data";

const order = ["Follow up", "Registered", "Applied", "Joined", "Not interested"];
const rows = [...guests].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
const needsFollowUp = rows.filter((g) => g.status === "Follow up" || g.status === "Registered").length;

export function GuestTable() {
  const [sent, setSent] = useState<string[]>([]);

  return (
    <Card
      title="Guests" pad={false}
      action={<span className="chip chip-warning" aria-live="polite">{Math.max(0, needsFollowUp - sent.filter((n) => rows.some((g) => g.name === n && (g.status === "Follow up" || g.status === "Registered"))).length)} to follow up</span>}
    >
      <TableWrap>
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">Guest</th>
              <th scope="col">Category</th>
              <th scope="col">Invited by</th>
              <th scope="col">Meeting</th>
              <th scope="col">Status</th>
              <th scope="col">Follow-up</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((g) => {
              const isSent = sent.includes(g.name);
              const closed = g.status === "Joined" || g.status === "Not interested";
              return (
                <tr key={g.name}>
                  <th scope="row">
                    <div className="flex flex-col whitespace-nowrap">
                      <span>{g.name}</span>
                      <span className="text-[13px] font-normal text-mute">{g.business}</span>
                    </div>
                  </th>
                  <td className="whitespace-nowrap">{g.category}</td>
                  <td className="whitespace-nowrap">{g.invitedBy}</td>
                  <td className="whitespace-nowrap">{g.meeting}</td>
                  <td><Status>{g.status}</Status></td>
                  <td>
                    {closed ? (
                      <span className="text-[13px] text-mute">None needed</span>
                    ) : isSent ? (
                      <span className="chip chip-success" role="status">Sent</span>
                    ) : (
                      <button
                        type="button" className="btn btn-secondary"
                        aria-label={`Send follow-up on WhatsApp to ${g.name}`}
                        onClick={() => setSent((s) => [...s, g.name])}
                      >
                        Send follow-up on WhatsApp
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </TableWrap>
    </Card>
  );
}
