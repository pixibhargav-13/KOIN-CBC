"use client";

import {
  Award, BadgeIndianRupee, BarChart3, Bell, BookOpen, Building2, CalendarCheck, CalendarDays, ChevronsUpDown,
  ClipboardCheck, ClipboardList, Gauge, Globe, GraduationCap, HandCoins, Handshake, HeartPulse, History,
  IdCard, LayoutDashboard, LogOut, Megaphone, Menu, MessageSquareText, PanelLeftClose, PanelLeftOpen, Presentation,
  QrCode, ReceiptText, Search, Send, Settings2, ShieldCheck, Tags, UserPlus, Users, UsersRound, Wallet, X, type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { areasFor, canAccess, demoUsers, homeFor, roleLabel, signOut, useSession, type Area } from "@/lib/auth";

const guest = demoUsers[0];
import { Avatar, Logo } from "./ui";

export type NavItem = { href: string; label: string };
type Item = { href: string; label: string; icon: LucideIcon; badge?: string };
type Group = { title: string; items: Item[] };

const consoles: Record<Area, { name: string; sub: string; icon: LucideIcon; groups: Group[] }> = {
  "/portal": {
    name: "Member portal", sub: "Chapter Pinnacle", icon: IdCard,
    groups: [
      { title: "My week", items: [
        { href: "/portal", label: "Dashboard", icon: LayoutDashboard },
        { href: "/portal/referrals", label: "Referrals", icon: Send, badge: "5" },
        { href: "/portal/closed-business", label: "Closed business", icon: HandCoins },
        { href: "/portal/one-to-ones", label: "One-to-ones", icon: Handshake },
        { href: "/portal/guests", label: "Guests", icon: UserPlus },
      ] },
      { title: "Chapter", items: [
        { href: "/portal/meetings", label: "Meetings", icon: CalendarCheck },
        { href: "/portal/directory", label: "Member directory", icon: Users },
        { href: "/portal/asks", label: "Asks & offers", icon: MessageSquareText },
        { href: "/portal/events", label: "Events", icon: CalendarDays },
        { href: "/portal/learning", label: "Learning", icon: GraduationCap },
      ] },
      { title: "Me", items: [
        { href: "/portal/score", label: "KOIN Score", icon: Award },
        { href: "/portal/billing", label: "Dues & invoices", icon: ReceiptText, badge: "1" },
        { href: "/portal/card", label: "My KOIN card", icon: QrCode },
        { href: "/portal/profile", label: "Profile & card", icon: IdCard },
      ] },
    ],
  },
  "/chapter": {
    name: "Chapter console", sub: "Chapter Pinnacle", icon: UsersRound,
    groups: [
      { title: "Run the chapter", items: [
        { href: "/chapter", label: "Overview", icon: LayoutDashboard },
        { href: "/chapter/meeting", label: "Meeting runner", icon: Presentation },
        { href: "/chapter/register", label: "Chapter register", icon: ClipboardCheck },
        { href: "/chapter/announcements", label: "Announcements", icon: Megaphone },
      ] },
      { title: "People", items: [
        { href: "/chapter/applications", label: "Applications", icon: ClipboardList, badge: "6" },
        { href: "/chapter/members", label: "Member health", icon: HeartPulse },
        { href: "/chapter/guests", label: "Guest pipeline", icon: UserPlus },
        { href: "/chapter/cards", label: "Member cards", icon: QrCode },
      ] },
      { title: "Money and reports", items: [
        { href: "/chapter/finance", label: "Finance", icon: Wallet },
        { href: "/chapter/reports", label: "Reports", icon: BarChart3 },
      ] },
    ],
  },
  "/admin": {
    name: "Council console", sub: "Head office", icon: ShieldCheck,
    groups: [
      { title: "Council", items: [
        { href: "/admin", label: "Overview", icon: LayoutDashboard },
        { href: "/admin/chapters", label: "Chapters", icon: Building2 },
        { href: "/admin/users", label: "Members & roles", icon: Users },
        { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
      ] },
      { title: "Rules and money", items: [
        { href: "/admin/categories", label: "Categories", icon: Tags },
        { href: "/admin/score-rules", label: "Score rules", icon: Gauge },
        { href: "/admin/fees", label: "Fees & payments", icon: BadgeIndianRupee },
      ] },
      { title: "Website and records", items: [
        { href: "/admin/content", label: "Website content", icon: Globe },
        { href: "/admin/audit", label: "Audit log", icon: History },
      ] },
    ],
  },
};

const notifications = [
  { icon: Send, text: "Amit Patel sent you a hot referral: Dr. Sneha Rao, new clinic.", when: "2 min ago", href: "/portal/referrals" },
  { icon: HandCoins, text: "Dhruv Trivedi thanked you for ₹9.4L of closed business.", when: "Yesterday", href: "/portal/closed-business" },
  { icon: CalendarCheck, text: "Thursday meeting: please confirm you will attend.", when: "Yesterday", href: "/portal/meetings" },
  { icon: BookOpen, text: "New lesson: Running a useful one-to-one.", when: "3 days ago", href: "/portal/learning" },
];

/** Closes a popover when the user clicks outside it or presses Escape. */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open, close]);
  return ref;
}

function Splash({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-5 bg-soft p-6 text-center">
      <Logo size={30} />
      {children}
    </div>
  );
}

/**
 * Shell for the member portal, chapter console and council console: grouped icon sidebar
 * (collapsible on desktop, drawer on phones), console switcher, top bar with search,
 * notifications and the signed-in user. Also guards the consoles behind the demo sign-in.
 */
export function AppShell({ area, children }: { area: Area; children: ReactNode; nav?: NavItem[]; footer?: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useSession();
  const [drawer, setDrawer] = useState(false);
  const [rail, setRail] = useState(false);
  const [switcher, setSwitcher] = useState(false);
  const [bell, setBell] = useState(false);
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const [unread, setUnread] = useState(true);

  const switcherRef = useDismiss(switcher, () => setSwitcher(false));
  const bellRef = useDismiss(bell, () => setBell(false));
  const menuRef = useDismiss(menu, () => setMenu(false));
  const searchRef = useDismiss(q !== "", () => setQ(""));

  const cfg = consoles[area];
  const isActive = (href: string) => (href === area ? pathname === href : pathname.startsWith(href));
  const current = cfg.groups.flatMap((g) => g.items).find((i) => isActive(i.href));

  useEffect(() => {
    if (user === null) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [user, router, pathname]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle || !user) return [];
    return areasFor(user.role)
      .flatMap((a) => consoles[a].groups.flatMap((g) => g.items.map((i) => ({ ...i, console: consoles[a].name }))))
      .filter((i) => i.label.toLowerCase().includes(needle))
      .slice(0, 6);
  }, [q, user]);

  // The page itself always renders (so it can be prerendered); the cover hides it until the
  // session is known, and stays up when the signed-in role may not open this console.
  const viewer = user ?? guest;
  const blocked = !!user && !canAccess(user.role, area);
  const cover = user === undefined ? (
    <Splash><p className="text-sm text-mute">Opening your workspace…</p></Splash>
  ) : user === null ? (
    <Splash><p className="text-sm text-mute">Taking you to sign in…</p></Splash>
  ) : blocked ? (
    <Splash>
      <h1 className="text-2xl font-bold">This console is for {area === "/admin" ? "council staff" : "chapter leaders"}.</h1>
      <p className="max-w-sm text-sm text-ink-2">You are signed in as {user.name} ({roleLabel[user.role]}). Ask your chapter president if you need access.</p>
      <Link href={homeFor(user.role)} className="btn btn-primary">Back to my workspace</Link>
    </Splash>
  ) : null;

  const myAreas = areasFor(viewer.role);
  const logout = () => { signOut(); router.push("/login"); };

  return (
    <div className="flex min-h-screen bg-soft">
      {cover}
      {drawer && <button type="button" aria-label="Close menu" className="fixed inset-0 z-30 bg-navy-deep/50 lg:hidden" onClick={() => setDrawer(false)} />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[272px] flex-col bg-navy-deep text-on-navy transition-[transform,width] duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 print:hidden ${drawer ? "translate-x-0" : "-translate-x-full"} ${rail ? "lg:w-[76px]" : "lg:w-[264px]"}`}
      >
        <div className={`flex h-16 shrink-0 items-center ${rail ? "lg:justify-center" : ""} justify-between px-5`}>
          <Link href="/" aria-label="KOIN website" className={rail ? "lg:hidden" : ""}><Logo onNavy size={23} /></Link>
          <Link href="/" aria-label="KOIN website" className={`hidden font-[family-name:var(--font-wordmark)] text-xl font-black text-white ${rail ? "lg:block" : ""}`}>K</Link>
          <button type="button" aria-label="Close menu" className="flex size-10 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden" onClick={() => setDrawer(false)}><X size={20} /></button>
        </div>

        <div ref={switcherRef} className="relative px-3">
          <button
            type="button" onClick={() => setSwitcher(!switcher)} aria-haspopup="menu" aria-expanded={switcher}
            aria-label={`Switch console. Current: ${cfg.name}`}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-2.5 text-left hover:bg-white/10 ${rail ? "lg:justify-center lg:p-2" : ""}`}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold-btn text-navy"><cfg.icon size={19} aria-hidden="true" /></span>
            <span className={`flex min-w-0 flex-1 flex-col ${rail ? "lg:hidden" : ""}`}>
              <span className="truncate text-sm font-semibold text-white">{cfg.name}</span>
              <span className="truncate text-xs text-on-navy">{cfg.sub}</span>
            </span>
            {myAreas.length > 1 && <ChevronsUpDown size={16} className={rail ? "lg:hidden" : ""} aria-hidden="true" />}
          </button>
          {switcher && (
            <div role="menu" className="pop-in absolute top-full left-3 z-50 mt-2 flex w-[248px] flex-col gap-1 rounded-xl border border-hairline bg-white p-1.5 shadow-[0_18px_40px_rgba(7,27,61,0.25)]">
              {myAreas.map((a) => {
                const c = consoles[a];
                return (
                  <Link key={a} href={a} role="menuitem" onClick={() => { setSwitcher(false); setDrawer(false); }}
                    className={`flex items-center gap-3 rounded-lg p-2.5 ${a === area ? "bg-info-bg" : "hover:bg-soft"}`}>
                    <span className="flex size-9 items-center justify-center rounded-lg bg-navy text-white"><c.icon size={18} aria-hidden="true" /></span>
                    <span className="flex flex-col"><span className="text-sm font-semibold text-ink">{c.name}</span><span className="text-xs text-mute">{c.sub}</span></span>
                  </Link>
                );
              })}
              {myAreas.length === 1 && <p className="px-2.5 py-2 text-xs text-mute">Leadership and council consoles appear here when you hold a role.</p>}
            </div>
          )}
        </div>

        <nav className="mt-4 flex flex-1 flex-col gap-5 overflow-y-auto px-3 pb-4" aria-label={cfg.name}>
          {cfg.groups.map((g) => (
            <div key={g.title} className="flex flex-col gap-0.5">
              <span className={`px-3 pb-1.5 text-[11px] font-semibold tracking-[1.2px] text-[#8fa3c4] uppercase ${rail ? "lg:hidden" : ""}`}>{g.title}</span>
              {g.items.map((n) => {
                const active = isActive(n.href);
                return (
                  <Link
                    key={n.href} href={n.href} onClick={() => setDrawer(false)} aria-current={active ? "page" : undefined} title={rail ? n.label : undefined}
                    className={`group relative flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${rail ? "lg:justify-center lg:px-0" : ""} ${active ? "bg-white text-navy shadow-[0_4px_14px_rgba(0,0,0,0.18)]" : "text-[#c9d5e8] hover:bg-white/10 hover:text-white"}`}
                  >
                    <n.icon size={18} className={`shrink-0 ${active ? "text-navy" : "text-[#8fa3c4] group-hover:text-white"}`} aria-hidden="true" />
                    <span className={`flex-1 truncate ${rail ? "lg:hidden" : ""}`}>{n.label}</span>
                    {n.badge && <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${rail ? "lg:hidden" : ""} ${active ? "bg-navy text-white" : "bg-gold-btn text-navy"}`}>{n.badge}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-white/10 p-3">
          <div className={`flex items-center gap-3 rounded-xl p-2 ${rail ? "lg:justify-center lg:p-0" : ""}`}>
            <Avatar name={viewer.name} size={38} gold />
            <div className={`flex min-w-0 flex-1 flex-col ${rail ? "lg:hidden" : ""}`}>
              <span className="truncate text-sm font-semibold text-white">{viewer.name}</span>
              <span className="truncate text-xs text-on-navy">{viewer.title} · {viewer.chapter}</span>
            </div>
            <button type="button" onClick={logout} aria-label="Sign out" title="Sign out" className={`flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-on-navy hover:bg-white/10 hover:text-white ${rail ? "lg:hidden" : ""}`}>
              <LogOut size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-hairline bg-white/90 px-4 backdrop-blur sm:px-6 print:hidden">
          <button type="button" aria-label="Open menu" className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-ink hover:bg-soft lg:hidden" onClick={() => setDrawer(true)}><Menu size={20} /></button>
          <button type="button" aria-label={rail ? "Expand sidebar" : "Collapse sidebar"} className="hidden size-10 cursor-pointer items-center justify-center rounded-lg text-mute hover:bg-soft hover:text-ink lg:flex" onClick={() => setRail(!rail)}>
            {rail ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
          </button>
          <div className="hidden min-w-0 items-center gap-2 text-sm md:flex">
            <span className="text-mute">{cfg.name}</span>
            <span className="text-hairline-input">/</span>
            <span className="truncate font-semibold">{current?.label ?? "Overview"}</span>
          </div>

          <div ref={searchRef} className="relative ml-auto w-full max-w-[320px]">
            <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-mute" aria-hidden="true" />
            <input
              type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search pages" placeholder="Search pages…"
              className="h-10 w-full rounded-full border border-hairline bg-soft pr-4 pl-10 text-sm placeholder:text-mute focus:border-navy-hover focus:bg-white"
            />
            {q.trim() && (
              <div className="pop-in absolute top-full right-0 left-0 z-50 mt-2 flex flex-col rounded-xl border border-hairline bg-white p-1.5 shadow-[0_18px_40px_rgba(7,27,61,0.16)]">
                {results.length === 0 && <p className="px-3 py-2.5 text-sm text-mute">No page matches &ldquo;{q}&rdquo;.</p>}
                {results.map((r) => (
                  <Link key={r.href} href={r.href} onClick={() => setQ("")} className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm hover:bg-soft">
                    <r.icon size={16} className="text-mute" aria-hidden="true" />
                    <span className="flex-1 font-medium">{r.label}</span>
                    <span className="text-xs text-mute">{r.console}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div ref={bellRef} className="relative">
            <button type="button" aria-label="Notifications" aria-expanded={bell} onClick={() => { setBell(!bell); setUnread(false); }} className="relative flex size-10 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-soft">
              <Bell size={19} aria-hidden="true" />
              {unread && <span className="absolute top-2 right-2 size-2.5 rounded-full border-2 border-white bg-danger" />}
            </button>
            {bell && (
              <div className="pop-in absolute top-full right-0 z-50 mt-2 flex w-[min(360px,calc(100vw-2rem))] flex-col rounded-xl border border-hairline bg-white shadow-[0_18px_40px_rgba(7,27,61,0.16)]">
                <div className="flex items-center justify-between border-b border-hairline px-4 py-3"><span className="text-sm font-bold">Notifications</span><span className="text-xs text-mute">Also sent on WhatsApp</span></div>
                {notifications.map((n) => (
                  <Link key={n.text} href={n.href} onClick={() => setBell(false)} className="flex gap-3 px-4 py-3 hover:bg-soft">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-info-bg text-navy"><n.icon size={16} aria-hidden="true" /></span>
                    <span className="flex flex-col gap-0.5"><span className="text-sm leading-snug">{n.text}</span><span className="text-xs text-mute">{n.when}</span></span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div ref={menuRef} className="relative">
            <button type="button" aria-label="Account menu" aria-expanded={menu} onClick={() => setMenu(!menu)} className="flex cursor-pointer items-center gap-2 rounded-full p-1 hover:bg-soft">
              <Avatar name={viewer.name} size={36} gold />
            </button>
            {menu && (
              <div className="pop-in absolute top-full right-0 z-50 mt-2 flex w-[250px] flex-col rounded-xl border border-hairline bg-white p-1.5 shadow-[0_18px_40px_rgba(7,27,61,0.16)]">
                <div className="flex flex-col gap-0.5 px-3 py-2.5">
                  <span className="text-sm font-bold">{viewer.name}</span>
                  <span className="text-xs text-mute">{viewer.email}</span>
                  <span className="chip chip-info mt-1.5 self-start">{roleLabel[viewer.role]}</span>
                </div>
                <Link href="/portal/profile" onClick={() => setMenu(false)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm hover:bg-soft"><IdCard size={16} className="text-mute" aria-hidden="true" />Profile &amp; digital card</Link>
                <Link href="/" onClick={() => setMenu(false)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm hover:bg-soft"><Globe size={16} className="text-mute" aria-hidden="true" />KOIN website</Link>
                <button type="button" data-toast="Notification preferences saved" onClick={() => setMenu(false)} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm hover:bg-soft"><Settings2 size={16} className="text-mute" aria-hidden="true" />Notification settings</button>
                <button type="button" onClick={logout} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold text-danger hover:bg-danger-bg"><LogOut size={16} aria-hidden="true" />Sign out</button>
              </div>
            )}
          </div>
        </header>

        <main key={pathname} className="page-in flex min-w-0 flex-1 flex-col gap-6 px-4 py-6 sm:px-8 sm:py-7">{children}</main>
      </div>
    </div>
  );
}
