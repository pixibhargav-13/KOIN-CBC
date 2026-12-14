// Extra sample data for the council console. Everything here is invented.
import type { Chapter, Member } from "@/lib/data";

export const chapterShort = (name: string) => name.replace(/^Chapter /, "");

/** Health label for a chapter, from seat fill and attendance. */
export const chapterHealth = (c: Chapter): { label: string; tone: string; why: string } => {
  const fill = c.members / c.seats;
  if (fill < 0.7) return { label: "Watch", tone: "chip-warning", why: `Only ${Math.round(fill * 100)}% of seats filled` };
  if (c.attendance < 90) return { label: "Watch", tone: "chip-warning", why: `Attendance at ${c.attendance}%` };
  return { label: "Healthy", tone: "chip-success", why: `${Math.round(fill * 100)}% of seats filled, ${c.attendance}% attendance` };
};

export const memberStatus = (m: Member): "Active" | "Watch" | "At risk" =>
  m.score < 50 || m.absences >= 4 ? "At risk" : m.absences === 3 ? "Watch" : "Active";

export const decisions = [
  {
    id: "launch",
    kind: "Chapter launch",
    title: "Launch request: Chapter Summit, [AREA 4]",
    detail: "Core group of 22 founding members, venue confirmed, leadership team named. Asked by the regional director.",
    scope: "Council",
    when: "2 days ago",
    yes: "Approve launch",
    no: "Send back",
  },
  {
    id: "refund",
    kind: "Refund",
    title: "Refund request: Arjun Rana, guest visit fee ₹826",
    detail: "Paid twice for the 4 Dec meeting at Chapter Pinnacle. Gateway shows two settled payments.",
    scope: "Pinnacle",
    when: "Yesterday",
    yes: "Approve refund",
    no: "Decline",
  },
  {
    id: "conflict",
    kind: "Category conflict",
    title: "Escalated: Kunal Shah (Shah Interiors) applied for a held seat",
    detail: "Interior designer is held by Riya Shah at Chapter Pinnacle. The Membership committee asks whether a commercial-only specialist seat may be created.",
    scope: "Pinnacle",
    when: "3 days ago",
    yes: "Allow specialist seat",
    no: "Uphold the seat",
  },
];

export const launchChecklist = [
  { id: "venue", label: "Venue confirmed", hint: "Fixed room for a weekly 90-minute meeting", done: true },
  { id: "founders", label: "20 founding members", hint: "Each in a different category, joining fee paid", done: true },
  { id: "leaders", label: "Leadership team named", hint: "President, Vice President, Secretary / Treasurer", done: true },
  { id: "categories", label: "Categories mapped", hint: "Every founder placed on the category master with no conflicts", done: false },
  { id: "date", label: "Launch date", hint: "Announced to all chapters at least three weeks ahead", done: false },
];

export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const assignableRoles = [
  "President",
  "Vice President",
  "Secretary / Treasurer",
  "Membership committee",
  "Guest host",
  "Learning coordinator",
  "Regional director",
];

/** One holder per chapter for these roles. */
export const singleSeatRoles = ["President", "Vice President", "Secretary / Treasurer"];

export const permissions = [
  { role: "Member", scope: "Own chapter + directory", can: "Record referrals, closed business, one-to-ones and guests; RSVP; pay dues; edit profile" },
  { role: "President", scope: "Chapter", can: "Run the meeting agenda, see all chapter reports, post announcements" },
  { role: "Vice President", scope: "Chapter", can: "Own the chapter register, review KOIN Scores, attendance exceptions" },
  { role: "Secretary / Treasurer", scope: "Chapter", can: "Collect dues and meeting fees, issue invoices, venue bookings" },
  { role: "Membership committee", scope: "Chapter", can: "Review applications, check category conflicts, renewals, probation" },
  { role: "Guest host", scope: "Chapter", can: "Guest check-in, follow-up pipeline" },
  { role: "Learning coordinator", scope: "Chapter", can: "Schedule the weekly learning slot, upload material" },
  { role: "Regional director", scope: "Region", can: "Chapter health, launch new chapters, approve leadership teams" },
  { role: "Council admin", scope: "Everything", can: "Categories master, fee plans, content, users, audit log" },
];

export type PaymentStatus = "Settled" | "Pending" | "Refunded";
export const paymentTone: Record<PaymentStatus, string> = {
  Settled: "chip-success",
  Pending: "chip-warning",
  Refunded: "chip-neutral",
};

/** Amounts include 18% GST. */
export const payments: { date: string; member: string; chapter: string; item: string; amount: number; ref: string; status: PaymentStatus }[] = [
  { date: "14 Dec", member: "Tanvi Bhatt", chapter: "Pinnacle", item: "Guest visit, 18 Dec", amount: 826, ref: "pay_Qx81Lm2Tz0", status: "Pending" },
  { date: "13 Dec", member: "Nisha Kulkarni", chapter: "Pinnacle", item: "Joining fee", amount: 17700, ref: "pay_Qx77Hc9Vb4", status: "Pending" },
  { date: "12 Dec", member: "Nisha Kulkarni", chapter: "Pinnacle", item: "Annual membership 2026–27", amount: 41300, ref: "pay_Qx52Rd3Ka8", status: "Settled" },
  { date: "10 Dec", member: "Imran Khan", chapter: "Zenith", item: "Meeting fees, Jan–Mar", amount: 10738, ref: "pay_Qw96Ns5Yp1", status: "Settled" },
  { date: "9 Dec", member: "Riya Shah", chapter: "Pinnacle", item: "Annual awards night, 2 passes", amount: 5900, ref: "pay_Qw81Jt7Ue3", status: "Pending" },
  { date: "8 Dec", member: "Rohan Desai", chapter: "Meridian", item: "Annual membership 2026–27", amount: 41300, ref: "pay_Qw64Zb2Fg6", status: "Settled" },
  { date: "5 Dec", member: "Kavita Iyer", chapter: "Meridian", item: "Meeting fees, Jan–Mar", amount: 10738, ref: "pay_Qw30Mx8Dc9", status: "Settled" },
  { date: "4 Dec", member: "Arjun Rana", chapter: "Pinnacle", item: "Guest visit, 4 Dec (duplicate)", amount: 826, ref: "pay_Qw12Lp4Sh2", status: "Settled" },
  { date: "4 Dec", member: "Arjun Rana", chapter: "Pinnacle", item: "Guest visit, 4 Dec", amount: 826, ref: "pay_Qw11Vk6Aw7", status: "Settled" },
  { date: "28 Nov", member: "Sandeep Verma", chapter: "Meridian", item: "Festival family evening, 3 passes", amount: 2832, ref: "pay_Qv47Ty1Rn5", status: "Refunded" },
];

export const coupons = [
  { code: "FOUNDER25", what: "25% off the joining fee for founding members of a new chapter", used: 22, limit: 30, status: "Active" },
  { code: "RENEWEARLY", what: "₹2,000 off annual membership when renewed 30 days early", used: 41, limit: 150, status: "Active" },
  { code: "GUESTFIRST", what: "First guest visit free", used: 118, limit: 200, status: "Active" },
  { code: "AWARDS2025", what: "Awards night early-bird pass", used: 96, limit: 100, status: "Expired" },
];

export const scoreVersions = [
  { v: "v4", from: "1 Dec 2026", note: "Guests invited 15 → 20, Closed business thanked 10 → 5", current: true },
  { v: "v3", from: "1 Jun 2026", note: "Learning hours added at 10, Attendance 25 → 15", current: false },
  { v: "v2", from: "1 Dec 2025", note: "Sponsoring a new member added at 5", current: false },
  { v: "v1", from: "1 Jun 2025", note: "First published rules", current: false },
];

export const tierBands = [
  { tier: "Platinum", band: "85 and above", score: 85 },
  { tier: "Gold", band: "70 to 84", score: 70 },
  { tier: "Silver", band: "50 to 69", score: 50 },
  { tier: "Bronze", band: "Below 50", score: 0 },
];

export const sitePages = [
  { name: "Home", path: "/", edited: "12 Dec, by Council admin", status: "Published" },
  { name: "About", path: "/about", edited: "2 Dec, by Council admin", status: "Published" },
  { name: "Chapters", path: "/chapters", edited: "9 Dec, by Council admin", status: "Changes not published" },
  { name: "Events", path: "/events", edited: "13 Dec, by Council admin", status: "Published" },
  { name: "Stories", path: "/stories", edited: "28 Nov, by Council admin", status: "Draft" },
];
export const pageTone: Record<string, string> = {
  Published: "chip-success",
  "Changes not published": "chip-warning",
  Draft: "chip-neutral",
  "In review": "chip-info",
};

export const stories = [
  { title: "How one referral became a second clinic", author: "Dhruv Trivedi", status: "In review" },
  { title: "Chapter Meridian crosses ₹5 Cr in closed business", author: "Council admin", status: "Published" },
  { title: "What a good one-to-one looks like", author: "Neha Joshi", status: "Published" },
  { title: "Inside the festival family evening", author: "Kavita Iyer", status: "Draft" },
];

export const homeFacts = [
  { id: "members", label: "Members", value: "[120+]" },
  { id: "chapters", label: "Chapters", value: "[3]" },
  { id: "business", label: "Business passed", value: "[₹24 Cr+]" },
  { id: "referrals", label: "Referrals", value: "[3,900+]" },
  { id: "address", label: "Head office address", value: "[ADDRESS]" },
  { id: "phone", label: "Phone", value: "[PHONE]" },
];

export const moreAudit = [
  { who: "Council admin", what: "Updated fee plan: Meeting fee ₹650 → ₹700", scope: "Council", when: "8 Dec, 3:02 PM" },
  { who: "Meera Nair", what: "Posted announcement: venue change for 16 Dec", scope: "Zenith", when: "8 Dec, 10:20 AM" },
  { who: "Council admin", what: "Added category: Company secretary under Finance & legal", scope: "Council", when: "6 Dec, 12:45 PM" },
  { who: "Rohan Desai", what: "Approved substitute for Sandeep Verma, 5 Dec", scope: "Meridian", when: "5 Dec, 7:10 AM" },
  { who: "Council admin", what: "Refunded ₹2,832 to Sandeep Verma (family evening)", scope: "Council", when: "28 Nov, 5:31 PM" },
  { who: "Kavita Iyer", what: "Checked in 4 guests for 28 Nov", scope: "Meridian", when: "28 Nov, 7:42 AM" },
  { who: "Council admin", what: "Assigned Anita D'Souza as Learning coordinator, term to 31 Mar 2027", scope: "Pinnacle", when: "25 Nov, 2:15 PM" },
  { who: "Council admin", what: "Published story: What a good one-to-one looks like", scope: "Council", when: "22 Nov, 11:00 AM" },
];

export const growth = { membersQuarter: 14, guestsQuarter: 143, joinedFromGuests: 49, renewalsDue: 9 };
