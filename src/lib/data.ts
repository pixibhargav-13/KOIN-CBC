// Sample data for the demo. Every name, chapter and figure here is invented.
// The backend will replace this file; keep pages reading through these exports.

export type Tier = "Platinum" | "Gold" | "Silver" | "Bronze";

export const tierOf = (score: number): Tier =>
  score >= 85 ? "Platinum" : score >= 70 ? "Gold" : score >= 50 ? "Silver" : "Bronze";

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const inrShort = (n: number) =>
  n >= 10000000
    ? "₹" + (n / 10000000).toFixed(2).replace(/\.?0+$/, "") + " Cr"
    : n >= 100000
      ? "₹" + (n / 100000).toFixed(1).replace(/\.0$/, "") + "L"
      : inr(n);
export const initials = (name: string) =>
  name
    .replace(/^Dr\.? /, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

export type Chapter = {
  slug: string;
  name: string;
  city: string;
  area: string;
  venue: string;
  day: string;
  time: string;
  members: number;
  seats: number;
  founded: string;
  referrals6m: number;
  business6m: number;
  attendance: number;
  president: string;
  openCategories: string[];
};

export const chapters: Chapter[] = [
  {
    slug: "pinnacle",
    name: "Chapter Pinnacle",
    city: "[CITY]",
    area: "[AREA 1]",
    venue: "[VENUE 1]",
    day: "Thursday",
    time: "7:30 – 9:00 AM",
    members: 41,
    seats: 53,
    founded: "2023",
    referrals6m: 684,
    business6m: 42600000,
    attendance: 94,
    president: "Amit Patel",
    openCategories: ["Chartered accountant", "Digital marketing", "Travel agent", "Solar installer", "Event planner", "Dentist"],
  },
  {
    slug: "zenith",
    name: "Chapter Zenith",
    city: "[CITY]",
    area: "[AREA 2]",
    venue: "[VENUE 2]",
    day: "Tuesday",
    time: "7:30 – 9:00 AM",
    members: 33,
    seats: 52,
    founded: "2024",
    referrals6m: 471,
    business6m: 27900000,
    attendance: 91,
    president: "Meera Nair",
    openCategories: ["Interior designer", "Architect", "Insurance advisor", "Printer", "Web developer", "Caterer"],
  },
  {
    slug: "meridian",
    name: "Chapter Meridian",
    city: "[CITY]",
    area: "[AREA 3]",
    venue: "[VENUE 3]",
    day: "Friday",
    time: "7:30 – 9:00 AM",
    members: 47,
    seats: 53,
    founded: "2022",
    referrals6m: 802,
    business6m: 58100000,
    attendance: 96,
    president: "Rohan Desai",
    openCategories: ["Physiotherapist", "Packaging supplier", "Company secretary"],
  },
];

export const categoryTree: { group: string; items: string[] }[] = [
  { group: "Construction & property", items: ["Architect", "Civil contractor", "Interior designer", "Real estate", "Electrical contractor", "Solar installer"] },
  { group: "Finance & legal", items: ["Chartered accountant", "Insurance advisor", "Wealth advisor", "Corporate lawyer", "Company secretary"] },
  { group: "Marketing & technology", items: ["Digital marketing", "Web developer", "Printer", "Branding studio", "IT hardware"] },
  { group: "Health & wellness", items: ["Dentist", "Physiotherapist", "Diagnostics lab", "Fitness coach"] },
  { group: "Events & hospitality", items: ["Event planner", "Caterer", "Travel agent", "Photographer"] },
  { group: "Manufacturing & trade", items: ["Packaging supplier", "Industrial chemicals", "Textile trader", "Logistics"] },
];

export type Member = {
  slug: string;
  name: string;
  business: string;
  category: string;
  chapter: string; // chapter slug
  role?: string;
  score: number;
  joined: string;
  city: string;
  about: string;
  idealReferral: string;
  services: string[];
  given: number;
  received: number;
  businessGiven: number;
  oneToOnes: number;
  guests: number;
  attendance: number; // percent
  absences: number;
  renewal: string;
  phone: string;
};

const m = (
  slug: string, name: string, business: string, category: string, chapter: string, score: number,
  given: number, received: number, businessGiven: number, oneToOnes: number, guests: number,
  attendance: number, absences: number, role?: string,
): Member => ({
  slug, name, business, category, chapter, role, score, given, received, businessGiven, oneToOnes, guests, attendance, absences,
  joined: "2024", city: "[CITY]", renewal: "12 May 2027", phone: "+91 98XXX XXXXX",
  about: `${name} runs ${business}, serving owners and families who want ${category.toLowerCase()} work done properly the first time.`,
  idealReferral: "A business owner planning a new office, clinic or outlet in the next three months.",
  services: ["Consultation", "Turnkey projects", "Annual maintenance"],
});

export const members: Member[] = [
  m("riya-shah", "Riya Shah", "Studio Aangan", "Interior designer", "pinnacle", 78, 31, 24, 1460000, 22, 3, 92, 2),
  m("amit-patel", "Amit Patel", "Patel Pharma Packaging", "Packaging supplier", "pinnacle", 91, 42, 29, 3120000, 27, 6, 100, 0, "President"),
  m("neha-joshi", "Neha Joshi", "Joshi Realty", "Real estate", "pinnacle", 86, 38, 33, 2840000, 25, 5, 96, 1, "Vice President"),
  m("karan-mehta", "Karan Mehta", "Mehta Buildcon", "Civil contractor", "pinnacle", 74, 27, 36, 1980000, 20, 2, 92, 2, "Secretary / Treasurer"),
  m("dhruv-trivedi", "Dhruv Trivedi", "Trivedi Architects", "Architect", "pinnacle", 69, 22, 28, 1210000, 17, 2, 88, 3),
  m("pooja-soni", "Pooja Soni", "Soni Wealth", "Wealth advisor", "pinnacle", 58, 9, 6, 320000, 4, 1, 100, 0),
  m("farhan-shaikh", "Farhan Shaikh", "Shaikh Electricals", "Electrical contractor", "pinnacle", 63, 19, 21, 870000, 14, 1, 88, 3, "Guest host"),
  m("sneha-rao", "Dr. Sneha Rao", "Rao Physio Care", "Physiotherapist", "pinnacle", 81, 30, 18, 1540000, 23, 4, 96, 1, "Membership committee"),
  m("vikram-singh", "Vikram Singh", "Singh Logistics", "Logistics", "pinnacle", 44, 8, 12, 260000, 6, 0, 79, 5),
  m("anita-dsouza", "Anita D'Souza", "Brandwell Studio", "Branding studio", "pinnacle", 72, 24, 26, 1130000, 19, 2, 92, 2, "Learning coordinator"),
  m("harsh-gandhi", "Harsh Gandhi", "Gandhi & Co. Legal", "Corporate lawyer", "pinnacle", 47, 10, 9, 410000, 7, 0, 83, 4),
  m("meera-nair", "Meera Nair", "Nair Diagnostics", "Diagnostics lab", "zenith", 88, 36, 27, 2260000, 26, 5, 100, 0, "President"),
  m("imran-khan", "Imran Khan", "Khan Travels", "Travel agent", "zenith", 71, 21, 19, 940000, 18, 2, 92, 2),
  m("rohan-desai", "Rohan Desai", "Desai Textiles", "Textile trader", "meridian", 93, 45, 31, 3980000, 28, 7, 100, 0, "President"),
  m("kavita-iyer", "Kavita Iyer", "Iyer Events", "Event planner", "meridian", 77, 28, 30, 1670000, 21, 3, 96, 1),
  m("sandeep-verma", "Sandeep Verma", "Verma Solar", "Solar installer", "meridian", 66, 18, 22, 1020000, 15, 2, 88, 3),
];

export const me = members[0];
export const myChapter = chapters[0];
export const memberBySlug = (slug: string) => members.find((x) => x.slug === slug);
export const chapterBySlug = (slug: string) => chapters.find((x) => x.slug === slug);
export const membersOf = (chapterSlug: string) => members.filter((x) => x.chapter === chapterSlug);

export type ReferralStatus = "New" | "Contacted" | "Meeting set" | "Quote sent" | "Closed" | "Lost";
export type Referral = {
  id: string; from: string; to: string; contact: string; need: string;
  warmth: "Hot" | "Warm" | "Cool"; when: string; status: ReferralStatus; value?: number; note?: string;
};

export const referrals: Referral[] = [
  { id: "R-1042", from: "Amit Patel", to: "Riya Shah", contact: "Dr. Sneha Rao, new clinic", need: "1,400 sq ft clinic interior, wants to open by February", warmth: "Hot", when: "Today", status: "New" },
  { id: "R-1039", from: "Farhan Shaikh", to: "Riya Shah", contact: "Cafe Mocha, second outlet", need: "Concept and fit-out for a 40-seat cafe", warmth: "Cool", when: "2 days ago", status: "New" },
  { id: "R-1031", from: "Karan Mehta", to: "Riya Shah", contact: "Orbit Co-working", need: "Reception and two meeting rooms", warmth: "Warm", when: "6 days ago", status: "Contacted" },
  { id: "R-1027", from: "Neha Joshi", to: "Riya Shah", contact: "Vora family, 3BHK", need: "Full home interior, possession in January", warmth: "Warm", when: "9 days ago", status: "Quote sent", value: 480000 },
  { id: "R-1019", from: "Anita D'Souza", to: "Riya Shah", contact: "Lumen Opticals", need: "Store refresh across 2 outlets", warmth: "Warm", when: "12 days ago", status: "Meeting set" },
  { id: "R-0998", from: "Dhruv Trivedi", to: "Riya Shah", contact: "Shreeji Dental", need: "Three-chair dental clinic", warmth: "Hot", when: "3 weeks ago", status: "Closed", value: 210000 },
  { id: "R-0984", from: "Pooja Soni", to: "Riya Shah", contact: "Skyline show flat", need: "Show flat styling for a builder", warmth: "Warm", when: "4 weeks ago", status: "Closed", value: 625000 },
  { id: "R-0971", from: "Amit Patel", to: "Riya Shah", contact: "Mr. Desai, bungalow", need: "Bungalow renovation", warmth: "Cool", when: "5 weeks ago", status: "Lost", note: "Budget" },
  { id: "R-1044", from: "Riya Shah", to: "Karan Mehta", contact: "Mehul Shah", need: "Add a floor to his factory office before March", warmth: "Hot", when: "Today", status: "New" },
  { id: "R-1036", from: "Riya Shah", to: "Farhan Shaikh", contact: "Vora family, 3BHK", need: "Complete rewiring and automation", warmth: "Warm", when: "4 days ago", status: "Contacted" },
  { id: "R-1022", from: "Riya Shah", to: "Neha Joshi", contact: "Dr. Kapoor", need: "Looking for 1,200 sq ft clinic space on lease", warmth: "Hot", when: "11 days ago", status: "Meeting set" },
  { id: "R-1004", from: "Riya Shah", to: "Anita D'Souza", contact: "Cafe Mocha", need: "Brand identity for second outlet", warmth: "Warm", when: "3 weeks ago", status: "Closed", value: 185000 },
  { id: "R-0990", from: "Riya Shah", to: "Dhruv Trivedi", contact: "Skyline Developers", need: "Clubhouse design", warmth: "Warm", when: "4 weeks ago", status: "Closed", value: 940000 },
  { id: "R-0975", from: "Riya Shah", to: "Pooja Soni", contact: "Mrs. Vora", need: "Portfolio review", warmth: "Cool", when: "5 weeks ago", status: "Lost", note: "Not ready" },
];

export const closedBusiness = [
  { id: "T-311", from: "Riya Shah", to: "Dhruv Trivedi", amount: 210000, type: "New", when: "8 Dec", ref: "R-0998", note: "Shreeji Dental handed over on time." },
  { id: "T-304", from: "Riya Shah", to: "Pooja Soni", amount: 625000, type: "New", when: "1 Dec", ref: "R-0984", note: "Show flat styling, builder wants two more." },
  { id: "T-298", from: "Anita D'Souza", to: "Riya Shah", amount: 185000, type: "New", when: "27 Nov", ref: "R-1004", note: "Cafe Mocha brand identity." },
  { id: "T-290", from: "Dhruv Trivedi", to: "Riya Shah", amount: 940000, type: "New", when: "20 Nov", ref: "R-0990", note: "Skyline clubhouse." },
  { id: "T-281", from: "Riya Shah", to: "Neha Joshi", amount: 320000, type: "Repeat", when: "12 Nov", ref: "—", note: "Second flat for the Mehra family." },
  { id: "T-270", from: "Karan Mehta", to: "Riya Shah", amount: 145000, type: "Repeat", when: "4 Nov", ref: "—", note: "Site office furniture." },
];

export const oneToOnes = [
  { with: "Neha Joshi", when: "10 Dec", place: "Joshi Realty office", note: "Agreed to share possession lists every month.", done: true },
  { with: "Amit Patel", when: "3 Dec", place: "Cafe Mocha", note: "He can introduce two pharma owners building new offices.", done: true },
  { with: "Karan Mehta", when: "26 Nov", place: "Site visit, [AREA 1]", note: "Walked his current project; joint pitch for Orbit.", done: true },
  { with: "Dhruv Trivedi", when: "18 Dec, 5:00 PM", place: "Trivedi Architects", note: "Booked", done: false },
];

export const suggestedMeets = [
  { name: "Dhruv Trivedi", category: "Architect", reason: "You share clients but have not met in 5 months" },
  { name: "Pooja Soni", category: "Wealth advisor", reason: "Joined 3 weeks ago, no one-to-one yet" },
  { name: "Harsh Gandhi", category: "Corporate lawyer", reason: "His builder clients match your ideal referral" },
];

export const guests = [
  { name: "Tanvi Bhatt", business: "Bhatt & Associates", category: "Chartered accountant", invitedBy: "Riya Shah", meeting: "18 Dec", status: "Registered" },
  { name: "Yash Agarwal", business: "PixelNorth", category: "Digital marketing", invitedBy: "Anita D'Souza", meeting: "18 Dec", status: "Registered" },
  { name: "Ritu Malhotra", business: "Wanderly", category: "Travel agent", invitedBy: "Riya Shah", meeting: "11 Dec", status: "Applied" },
  { name: "Jay Thakkar", business: "SunGrid", category: "Solar installer", invitedBy: "Amit Patel", meeting: "11 Dec", status: "Follow up" },
  { name: "Nisha Kulkarni", business: "Smile Studio", category: "Dentist", invitedBy: "Sneha Rao", meeting: "4 Dec", status: "Joined" },
  { name: "Arjun Rana", business: "Rana Caterers", category: "Caterer", invitedBy: "Karan Mehta", meeting: "4 Dec", status: "Not interested" },
];

export const meetings = [
  { date: "18 Dec", day: "Thursday", status: "Upcoming", feature: "Karan Mehta, civil contractor", present: null as number | null, referrals: null as number | null, business: null as number | null, mine: "RSVP yes" },
  { date: "11 Dec", day: "Thursday", status: "Held", feature: "Neha Joshi, real estate", present: 38, referrals: 27, business: 1840000, mine: "Present" },
  { date: "4 Dec", day: "Thursday", status: "Held", feature: "Anita D'Souza, branding", present: 39, referrals: 31, business: 2260000, mine: "Present" },
  { date: "27 Nov", day: "Thursday", status: "Held", feature: "Dr. Sneha Rao, physiotherapy", present: 36, referrals: 22, business: 1410000, mine: "Substitute" },
  { date: "20 Nov", day: "Thursday", status: "Held", feature: "Farhan Shaikh, electricals", present: 40, referrals: 29, business: 1950000, mine: "Present" },
  { date: "13 Nov", day: "Thursday", status: "Held", feature: "Amit Patel, packaging", present: 37, referrals: 25, business: 1620000, mine: "Absent" },
];

export const agenda = [
  { item: "Open networking", mins: 15 },
  { item: "Welcome and chapter updates", mins: 5 },
  { item: "Guest introductions", mins: 5 },
  { item: "Member introductions, 45 seconds each", mins: 30 },
  { item: "Feature presentation", mins: 10 },
  { item: "Referrals and thank-yous", mins: 15 },
  { item: "Learning slot", mins: 5 },
  { item: "Chapter register and close", mins: 5 },
];

export const events = [
  { slug: "awards-night", title: "Annual awards night", type: "Culture", date: "[DATE]", month: "[MON]", dayNum: "[00]", place: "[VENUE]", who: "All chapters · members and spouses", fee: 2500, seats: 300, booked: 212 },
  { slug: "factory-visit", title: "Factory visit and business showcase", type: "Business", date: "[DATE]", month: "[MON]", dayNum: "[00]", place: "Patel Pharma Packaging", who: "Hosted by a member · 40 seats", fee: 0, seats: 40, booked: 31 },
  { slug: "family-evening", title: "Festival family evening", type: "Culture", date: "[DATE]", month: "[MON]", dayNum: "[00]", place: "[VENUE]", who: "Open to guests of members", fee: 800, seats: 500, booked: 264 },
  { slug: "gst-workshop", title: "GST for growing businesses", type: "Learning", date: "[DATE]", month: "[MON]", dayNum: "[00]", place: "Online", who: "All members · 1 learning hour", fee: 0, seats: 200, booked: 86 },
  { slug: "inter-chapter-meet", title: "Inter-chapter business meet", type: "Business", date: "[DATE]", month: "[MON]", dayNum: "[00]", place: "[VENUE]", who: "All chapters · bring one guest", fee: 1200, seats: 180, booked: 97 },
];

export const asks = [
  { by: "Amit Patel", chapter: "Pinnacle", type: "Ask", text: "Introduction to the purchase head at any pharma packaging unit in [CITY].", when: "2h ago", replies: 3 },
  { by: "Neha Joshi", chapter: "Pinnacle", type: "Ask", text: "A GST consultant for a client moving their business to another state.", when: "Yesterday", replies: 1 },
  { by: "Kavita Iyer", chapter: "Meridian", type: "Offer", text: "Two free stage slots for members at the trade fair I am managing next month.", when: "Yesterday", replies: 6 },
  { by: "Imran Khan", chapter: "Zenith", type: "Offer", text: "Group rates for any member planning a dealer trip this quarter.", when: "3 days ago", replies: 2 },
  { by: "Harsh Gandhi", chapter: "Pinnacle", type: "Ask", text: "Looking for a builder who needs RERA compliance support.", when: "4 days ago", replies: 0 },
];

export const learning = [
  { title: "Welcome to KOIN: your first 30 days", mins: 20, hours: 0.5, track: "Onboarding", done: true },
  { title: "How to give a referral that closes", mins: 12, hours: 0.25, track: "Referrals", done: true },
  { title: "Your 45-second introduction", mins: 9, hours: 0.25, track: "Meetings", done: true },
  { title: "Running a useful one-to-one", mins: 15, hours: 0.25, track: "One-to-ones", done: false },
  { title: "Inviting guests without selling", mins: 10, hours: 0.25, track: "Guests", done: false },
  { title: "Feature presentation toolkit", mins: 25, hours: 0.5, track: "Meetings", done: false },
];

export const invoices = [
  { id: "INV-2026-0412", item: "Annual membership 2026–27", amount: 35000, gst: 6300, date: "12 May 2026", status: "Paid" },
  { id: "INV-2026-0871", item: "Meeting fees, Oct–Dec", amount: 9100, gst: 1638, date: "1 Oct 2026", status: "Paid" },
  { id: "INV-2026-1102", item: "Annual awards night, 2 passes", amount: 5000, gst: 900, date: "9 Dec 2026", status: "Due" },
  { id: "INV-2027-0003", item: "Meeting fees, Jan–Mar", amount: 9100, gst: 1638, date: "1 Jan 2027", status: "Upcoming" },
];

export const testimonials = [
  { from: "Dhruv Trivedi", to: "Riya Shah", text: "Riya took over the Shreeji Dental interior at short notice and handed it over two days early. My client has already sent her a second clinic." },
  { from: "Neha Joshi", to: "Riya Shah", text: "Every buyer I send to Studio Aangan comes back to thank me. Her quotes are clear and nothing is added later." },
];

export const applications = [
  { name: "Ritu Malhotra", business: "Wanderly", category: "Travel agent", sponsor: "Riya Shah", stage: "Interview", applied: "12 Dec", conflict: "None", votes: "2 of 3" },
  { name: "Tanvi Bhatt", business: "Bhatt & Associates", category: "Chartered accountant", sponsor: "Riya Shah", stage: "Applied", applied: "14 Dec", conflict: "None", votes: "—" },
  { name: "Jay Thakkar", business: "SunGrid", category: "Solar installer", sponsor: "Amit Patel", stage: "References", applied: "8 Dec", conflict: "None", votes: "3 of 3" },
  { name: "Kunal Shah", business: "Shah Interiors", category: "Interior designer", sponsor: "Vikram Singh", stage: "Conflict check", applied: "10 Dec", conflict: "Seat held by Riya Shah", votes: "—" },
  { name: "Nisha Kulkarni", business: "Smile Studio", category: "Dentist", sponsor: "Sneha Rao", stage: "Payment", applied: "29 Nov", conflict: "None", votes: "3 of 3" },
  { name: "Om Prakash", business: "OP Print House", category: "Printer", sponsor: "Anita D'Souza", stage: "Induction", applied: "20 Nov", conflict: "None", votes: "3 of 3" },
];
export const applicationStages = ["Applied", "Conflict check", "Interview", "References", "Payment", "Induction"];

export const scoreParts = [
  { label: "Attendance", max: 15, got: 12, detail: "92% · full marks at 95%" },
  { label: "Referrals given", max: 25, got: 25, detail: "1.3 a week · full marks at 1.25" },
  { label: "One-to-ones", max: 20, got: 17, detail: "0.9 a week · full marks at 1" },
  { label: "Guests invited", max: 20, got: 12, detail: "3 in 6 months · full marks at 5" },
  { label: "Learning hours", max: 10, got: 5, detail: "0.3 a week · full marks at 0.5" },
  { label: "Closed business thanked", max: 5, got: 4, detail: "₹14.6L thanked" },
  { label: "Sponsoring a new member", max: 5, got: 3, detail: "1 application in progress" },
];

export const weeklyTrend = [
  { week: "W19", referrals: 22, business: 14.1 },
  { week: "W20", referrals: 25, business: 16.2 },
  { week: "W21", referrals: 29, business: 19.5 },
  { week: "W22", referrals: 22, business: 14.1 },
  { week: "W23", referrals: 31, business: 22.6 },
  { week: "W24", referrals: 27, business: 18.4 },
];

export const councilStats = { members: 121, chapters: 3, cities: 1, business12m: 248600000, referrals12m: 3914, retention: 88, guestsPerWeek: 11, conversion: 34 };

export const feePlans = [
  { name: "Joining fee", amount: 15000, period: "One time", gst: "18%" },
  { name: "Annual membership", amount: 35000, period: "12 months", gst: "18%" },
  { name: "Meeting fee", amount: 700, period: "Per meeting", gst: "18%" },
  { name: "Guest visit", amount: 700, period: "Per visit", gst: "18%" },
];

export const auditLog = [
  { who: "Neha Joshi", what: "Marked Vikram Singh absent for 11 Dec", scope: "Pinnacle", when: "11 Dec, 9:12 AM" },
  { who: "Council admin", what: "Changed KOIN Score rule v3 → v4 (guests 15 → 20)", scope: "Council", when: "1 Dec, 4:40 PM" },
  { who: "Karan Mehta", what: "Issued invoice INV-2026-1102", scope: "Pinnacle", when: "9 Dec, 11:05 AM" },
  { who: "Sneha Rao", what: "Moved Jay Thakkar to References", scope: "Pinnacle", when: "10 Dec, 6:18 PM" },
];
