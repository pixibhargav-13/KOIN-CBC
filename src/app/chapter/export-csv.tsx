"use client";

import { Download } from "lucide-react";
import { toast } from "@/components/toaster";

const cell = (v: string | number) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** Button that builds a CSV from the rows it is given and downloads it. Opens in Excel. */
export function ExportCsv({ filename, rows, children, className = "btn btn-secondary" }: {
  filename: string; rows: (string | number)[][]; children: React.ReactNode; className?: string;
}) {
  const download = () => {
    // The BOM makes Excel read the rupee sign and other UTF-8 text correctly.
    const blob = new Blob(["﻿" + rows.map((r) => r.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast(`Downloaded ${filename}`);
  };
  return (
    <button type="button" className={className} onClick={download}>
      <Download size={16} aria-hidden="true" />
      {children}
    </button>
  );
}
