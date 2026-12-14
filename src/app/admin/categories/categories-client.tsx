"use client";

import { useState, type FormEvent } from "react";
import { Card, TableWrap } from "@/components/ui";
import { categoryTree, chapterBySlug, chapters, members } from "@/lib/data";
import { chapterShort } from "../_data";

type Item = { name: string; added?: boolean };

/**
 * A seat is open in a chapter when the chapter lists the category as open (or the category
 * was just added); otherwise it is taken. Named holders come from the member list.
 */
const seatInfo = (item: Item) => {
  const open = item.added ? chapters : chapters.filter((c) => c.openCategories.includes(item.name));
  const holders = members
    .filter((m) => m.category === item.name)
    .map((m) => `${m.name} (${chapterShort(chapterBySlug(m.chapter)?.name ?? m.chapter)})`);
  return { open, taken: chapters.length - open.length, holders };
};

export function CategoriesClient() {
  const [tree, setTree] = useState<{ group: string; items: Item[] }[]>(
    categoryTree.map((g) => ({ group: g.group, items: g.items.map((name) => ({ name })) })),
  );
  const [group, setGroup] = useState(categoryTree[0].group);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const add = (e: FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return setMsg({ ok: false, text: "Enter a category name" });
    if (tree.some((g) => g.items.some((i) => i.name.toLowerCase() === clean.toLowerCase())))
      return setMsg({ ok: false, text: `${clean} already exists` });
    setTree(tree.map((g) => (g.group === group ? { ...g, items: [...g.items, { name: clean, added: true }] } : g)));
    setMsg({ ok: true, text: `Added ${clean} under ${group}` });
    setName("");
  };

  const total = tree.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <Card title="Add category">
        <form className="flex flex-col gap-4" onSubmit={add}>
          <div className="grid gap-4 sm:grid-cols-[240px_1fr_auto] sm:items-end">
            <label className="field" htmlFor="cat-group">
              Group
              <select id="cat-group" value={group} onChange={(e) => setGroup(e.target.value)}>
                {tree.map((g) => <option key={g.group}>{g.group}</option>)}
              </select>
            </label>
            <label className="field" htmlFor="cat-name">
              Category name
              <input id="cat-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Interior designer, commercial" autoComplete="off" />
            </label>
            <button type="submit" className="btn btn-primary">Add category</button>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-mute">
            <span>{total} categories in {tree.length} groups. A new category opens one seat in every chapter.</span>
            {msg && <span className={`chip ${msg.ok ? "chip-success" : "chip-danger"}`} role="status">{msg.text}</span>}
          </div>
        </form>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        {tree.map((g) => (
          <Card key={g.group} title={g.group} pad={false}>
            <TableWrap>
              <table className="tbl">
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col" className="num">Seats taken</th>
                    <th scope="col">Open in</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {g.items.map((item) => {
                    const s = seatInfo(item);
                    return (
                      <tr key={item.name}>
                        <th scope="row">
                          <span className="flex flex-col gap-0.5">
                            <span className="flex flex-wrap items-center gap-2">
                              {item.name}
                              {item.added && <span className="chip chip-info">New</span>}
                            </span>
                            {s.holders.length > 0 && <span className="text-xs font-normal text-mute">{s.holders.join(", ")}</span>}
                          </span>
                        </th>
                        <td className="num">{s.taken} of {chapters.length}</td>
                        <td className="text-mute">{s.open.length ? s.open.map((c) => chapterShort(c.name)).join(", ") : "None"}</td>
                        <td>
                          {s.open.length === 0 ? (
                            <span className="chip chip-neutral">Taken everywhere</span>
                          ) : (
                            <span className="chip chip-success">Open in {s.open.length}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </TableWrap>
          </Card>
        ))}
      </div>
    </>
  );
}
