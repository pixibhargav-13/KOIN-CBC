// Extra sample data for the chapter console only. Every figure here is invented.
import { membersOf, myChapter, type Member } from "@/lib/data";

export const chapterMembers = membersOf("pinnacle");
export const leader = { name: "Neha Joshi", role: "Vice President" };

/** Members in the chapter who are not in the sample list; they are treated as present and paid. */
export const otherMembers = myChapter.members - chapterMembers.length;

export type Health = "At risk" | "Watch" | "Active";
export const healthOf = (m: Member): Health =>
  m.score < 50 || m.absences >= 4 ? "At risk" : m.score < 65 || m.absences === 3 ? "Watch" : "Active";

/** Renewal dates that fall inside the next 60 days; everyone else uses the date in the member record. */
const renewalSoon: Record<string, string> = {
  "harsh-gandhi": "4 Jan 2027",
  "dhruv-trivedi": "18 Jan 2027",
  "vikram-singh": "2 Feb 2027",
};
export const renewalOf = (m: Member) => ({ date: renewalSoon[m.slug] ?? m.renewal, due: m.slug in renewalSoon });

export const suggestedActions: Record<string, string> = {
  "vikram-singh": "5 absences and no guests in 6 months. Refer to the Membership committee for review before renewal.",
  "harsh-gandhi": "4 absences, 1 over the limit. Vice President to call this week and agree a substitute plan.",
  "pooja-soni": "Joined 3 weeks ago with 4 one-to-ones. Pair with a mentor for the first 30 days.",
  "farhan-shaikh": "3 absences, at the limit. Remind him a substitute counts as no absence.",
  "dhruv-trivedi": "3 absences and renewal on 18 Jan. Raise at the next committee meeting.",
};

/** Chapter register, 11 Dec. Default is Present unless the member record or this list says otherwise. */
export type Mark = "Present" | "Late" | "Substitute" | "Absent" | "Medical";
export const marks: Mark[] = ["Present", "Late", "Substitute", "Absent", "Medical"];
const markOverrides: Record<string, Mark> = { "farhan-shaikh": "Late", "dhruv-trivedi": "Substitute" };
export const defaultMark = (m: Member): Mark => markOverrides[m.slug] ?? (m.absences >= 5 ? "Absent" : "Present");
export const markTone: Record<Mark, string> = {
  Present: "chip-success", Late: "chip-warning", Substitute: "chip-info", Absent: "chip-danger", Medical: "chip-neutral",
};
export const qrCheckedIn = 38;

/** Guest funnel for the current half-year. */
export const guestFunnel = [
  { stage: "Registered", count: 46 },
  { stage: "Attended", count: 38 },
  { stage: "Follow up", count: 21 },
  { stage: "Applied", count: 12 },
  { stage: "Joined", count: 9 },
];

/** Finance, quarter Oct–Dec 2026. */
export type DuesStatus = "Paid" | "Due" | "Overdue";
const duesBySlug: Record<string, { status: DuesStatus; amount: number; note: string }> = {
  "vikram-singh": { status: "Overdue", amount: 9100, note: "Meeting fees, Oct–Dec · 44 days late" },
  "harsh-gandhi": { status: "Overdue", amount: 9100, note: "Meeting fees, Oct–Dec · 44 days late" },
  "pooja-soni": { status: "Due", amount: 35000, note: "Annual membership · due 20 Dec" },
  "farhan-shaikh": { status: "Due", amount: 5000, note: "Awards night, 2 passes · due 22 Dec" },
  "riya-shah": { status: "Due", amount: 5000, note: "Awards night, 2 passes · due 22 Dec" },
};
export const duesOf = (m: Member) =>
  duesBySlug[m.slug] ?? { status: "Paid" as DuesStatus, amount: 0, note: "All invoices settled" };
export const duesRows = chapterMembers
  .map((m) => ({ member: m, ...duesOf(m) }))
  .sort((a, b) => ["Overdue", "Due", "Paid"].indexOf(a.status) - ["Overdue", "Due", "Paid"].indexOf(b.status));

export const finance = {
  duesCollected: 1371000,
  outstanding: duesRows.reduce((s, r) => s + r.amount, 0),
  meetingFees: 354900,
  venueCost: 286000,
};
export const income = [
  { item: "Annual membership dues", amount: 1016100 },
  { item: "Meeting fees, Oct–Dec", amount: 354900 },
  { item: "Guest visit fees", amount: 32200 },
  { item: "Event passes", amount: 85000 },
];
export const expenses = [
  { item: "Venue and breakfast, 13 meetings", amount: 286000 },
  { item: "Council share of dues", amount: 508050 },
  { item: "Awards night deposit", amount: 60000 },
  { item: "Printing, badges and stationery", amount: 18400 },
];

export type Announcement = { id: string; title: string; message: string; audience: string; channels: string[]; when: string; by: string };
export const audiences = ["All chapter members", "Leadership team", "Membership committee", "Members with dues outstanding", "Guests registered for 18 Dec"];
export const channelNames = ["WhatsApp", "Email", "Push"];
export const pastAnnouncements: Announcement[] = [
  { id: "a3", title: "Feature presentation on 18 Dec", message: "Karan Mehta presents this Thursday. Please bring one Guest from an open category: chartered accountant, digital marketing or event planner.", audience: "All chapter members", channels: ["WhatsApp", "Push"], when: "13 Dec, 6:30 PM", by: "Amit Patel" },
  { id: "a2", title: "Awards night passes close on 22 Dec", message: "Passes for the annual awards night are ₹2,500 each. Pay from Dues & invoices in the member portal.", audience: "All chapter members", channels: ["WhatsApp", "Email"], when: "9 Dec, 11:10 AM", by: "Karan Mehta" },
  { id: "a1", title: "Meeting fees for Oct–Dec", message: "A reminder that meeting fees for this quarter are now past due. Please settle before Thursday.", audience: "Members with dues outstanding", channels: ["WhatsApp"], when: "2 Dec, 9:00 AM", by: "Karan Mehta" },
];

/** Chapter scorecard, rolling 6 months. `higher` says which direction is good. */
export const scorecard = [
  { measure: "Referrals per member per week", actual: "0.63", target: "0.75 or more", ok: false },
  { measure: "Retention", actual: "90%", target: "85% or more", ok: true },
  { measure: "Guests per week", actual: "3.5", target: "4 or more", ok: false },
  { measure: "Guest conversion", actual: "24%", target: "20% or more", ok: true },
  { measure: "Absenteeism", actual: "6%", target: "5% or less", ok: false },
];
