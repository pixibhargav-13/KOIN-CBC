"use client";

import { useState } from "react";
import { Card, TableWrap } from "@/components/ui";
import { auditLog } from "@/lib/data";
import { moreAudit } from "../_data";

// Listed newest first.
const entries = [auditLog[0], auditLog[3], auditLog[2], ...moreAudit.slice(0, 4), auditLog[1], ...moreAudit.slice(4)];

const scopes = ["All", ...Array.from(new Set(entries.map((e) => e.scope)))];

export function AuditClient() {
  const [scope, setScope] = useState("All");
  const rows = entries.filter((e) => scope === "All" || e.scope === scope);

  return (
    <Card title="All entries" pad={false}>
      <div className="flex flex-wrap items-end justify-between gap-4 px-5 pb-4">
        <label className="field w-full sm:w-60" htmlFor="audit-scope">
          Scope
          <select id="audit-scope" value={scope} onChange={(e) => setScope(e.target.value)}>
            {scopes.map((s) => <option key={s} value={s}>{s === "All" ? "All scopes" : s}</option>)}
          </select>
        </label>
        <p className="text-[13px] text-mute" role="status">Showing {rows.length} of {entries.length} entries</p>
      </div>
      <TableWrap>
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">Who</th>
              <th scope="col">What</th>
              <th scope="col">Scope</th>
              <th scope="col">When</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.when + a.who}>
                <th scope="row" className="whitespace-nowrap">{a.who}</th>
                <td className="min-w-[260px]">{a.what}</td>
                <td><span className={`chip ${a.scope === "Council" ? "chip-info" : "chip-neutral"}`}>{a.scope}</span></td>
                <td className="whitespace-nowrap text-mute">{a.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>
    </Card>
  );
}
