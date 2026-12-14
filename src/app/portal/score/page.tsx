import Link from "next/link";
import { Bar, Card, PageHeader, PersonRow, ScoreRing, TierChip } from "@/components/ui";
import { me, membersOf, scoreParts } from "@/lib/data";

export const metadata = { title: "KOIN Score" };

const tiers = [
  { name: "Platinum", range: "85 and above", chip: "chip-info" },
  { name: "Gold", range: "70 to 84", chip: "chip-gold" },
  { name: "Silver", range: "50 to 69", chip: "chip-neutral" },
  { name: "Bronze", range: "Below 50", chip: "chip-warning" },
];

export default function ScorePage() {
  const board = [...membersOf(me.chapter)].sort((a, b) => b.score - a.score);
  return (
    <>
      <PageHeader title="KOIN Score" sub="One number out of 100, from your last 6 months. It updates every week." />

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_360px]">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="card flex flex-wrap items-center gap-6 p-6">
            <ScoreRing score={me.score} size={148} />
            <div className="flex min-w-[220px] flex-1 flex-col gap-3">
              <div className="flex items-center gap-2.5"><h2 className="text-xl font-bold">{me.score} of 100</h2><TierChip score={me.score} /></div>
              <p className="text-sm leading-relaxed text-ink-2">
                The quickest way to Platinum: invite two guests this quarter (+8) or finish two lessons a month (+5).
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Link href="/portal/guests" className="btn btn-primary">Invite a guest</Link>
                <Link href="/portal/learning" className="btn btn-secondary">Open lessons</Link>
              </div>
            </div>
          </div>

          <Card title="Where your points come from">
            <div className="flex flex-col gap-5">
              {scoreParts.map((p) => <Bar key={p.label} label={p.label} value={p.got} max={p.max} detail={p.detail} />)}
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card title="Tiers">
            <ul className="flex flex-col gap-3">
              {tiers.map((t) => (
                <li key={t.name} className="flex items-center justify-between gap-3 text-sm">
                  <span className={`chip ${t.chip}`}>{t.name}</span>
                  <span className="text-ink-2">{t.range}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Chapter leaderboard">
            <ol className="flex flex-col gap-3.5">
              {board.slice(0, 7).map((p, i) => (
                <li key={p.slug} className={p.slug === me.slug ? "-mx-2 rounded-lg bg-soft px-2 py-1.5" : ""}>
                  <PersonRow
                    name={`${i + 1}. ${p.name}`} sub={p.category} gold={i === 0}
                    right={<span className="font-[family-name:var(--font-display)] text-base font-bold tabular-nums">{p.score}</span>}
                  />
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </>
  );
}
