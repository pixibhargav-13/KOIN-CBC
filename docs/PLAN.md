# KOIN — product and build plan

KOIN (Culture & Business Council) is a chapter-based business referral network: one seat per profession, a weekly meeting, tracked referrals and tracked closed business. This plan covers the public website, the member portal, the leadership and admin consoles, and the mobile app.

UI proposal (live canvas): https://claude.ai/artifact/WoUap1fc3e9oeobfyQbxcT
Design system: [DESIGN.md](../DESIGN.md)

---

## 1. What the research found

| Source | What it gave us | Status |
|---|---|---|
| BNI + BNI Connect | The full operating model: chapters, seat exclusivity, weekly agenda, slips, attendance rules, member scoring, application flow | Well documented publicly; used as the functional reference |
| V-Evolve | Nothing public. No website, app listing or documentation turned up under any spelling | **Needs your input** (see section 12) |
| `morluto/rea` | Not a networking platform. It is REA, a reverse-engineering *tool* that lets an AI agent inspect an app or website you have on your machine | Can be used on the V-Evolve app/portal with your login (section 12) |
| Indian competitors (JITO/JBN, Saturday Club, BizCivitas, V2VBN, EVO Connect) | Features that go past BNI: in-app fee payment, matchmaking, marketplace, document library, card scanner, multi-level analytics | Used for the "beyond BNI" list |
| getdesign.md | A catalogue of DESIGN.md files. Stripe's navy-ink system is the closest fit to the KOIN logo | Used as the design reference |

Two things nobody in this market appears to do well, and where KOIN can lead: **WhatsApp-first notifications** and **QR check-in at meetings**. App reviews of the incumbent complain about login friction and slow slip entry, so speed of recording is the main UX goal.

**Naming note.** "TYFCB", "PALMS", "Power of One" and "Givers Gain" are BNI's own terms. KOIN uses its own vocabulary below. Also worth a trademark search: "KOIN" is a registered US TV broadcaster mark (different sector, but check Class 35/41 in India before printing anything).

### KOIN vocabulary

| Concept | KOIN term |
|---|---|
| Lead passed between members | **Referral** |
| Recorded value of a referral that closed | **Closed business** (the action is "Say thanks") |
| Member-to-member meeting | **One-to-one** |
| Training credit | **Learning hour** |
| Non-member attending a meeting | **Guest** |
| Weekly attendance + activity register | **Chapter register** |
| Member performance score | **KOIN Score** (Bronze / Silver / Gold / Platinum) |
| Member-to-member request for an introduction | **Ask** / **Offer** |

---

## 2. Organisation model

```
KOIN Council (head office)
 └── Region / City
      └── Chapter  (20–60 seats, one per profession category)
           ├── Leadership team (6-month or 12-month term)
           └── Members
```

### Roles and permissions

| Role | Scope | Can do |
|---|---|---|
| Guest | Public | Find chapters, book a visit, apply |
| Member | Own chapter + directory | Record referrals, closed business, one-to-ones, guests; RSVP; pay dues; edit profile |
| President | Chapter | Run the meeting agenda, see all chapter reports, post announcements |
| Vice President | Chapter | Own the chapter register, review KOIN Scores, attendance exceptions |
| Secretary / Treasurer | Chapter | Collect dues and meeting fees, issue invoices, venue bookings |
| Membership committee | Chapter | Review applications, check category conflicts, renewals, probation |
| Guest host | Chapter | Guest check-in, follow-up pipeline |
| Learning coordinator | Chapter | Schedule the weekly learning slot, upload material |
| Regional director | Region | Chapter health, launch new chapters, approve leadership teams |
| Council admin | Everything | Categories master, fee plans, content, users, audit log |

Permissions are role + scope (chapter/region/global), not hard-coded pages, so a member can hold a leadership role for one term and lose it automatically at term end.

---

## 3. Core rules (configurable per council)

These defaults mirror what works in the category; every number is a setting, not code.

- **Seat exclusivity:** one member per category per chapter. Categories are a two-level tree (Construction → Civil contractor, Interior designer…) so specialists can coexist. Conflicts are decided by the membership committee.
- **Meetings:** weekly, 90 minutes, fixed day/time/venue.
- **Attendance:** 3 absences allowed per 6-month window. Late arrival or early exit = half an absence. A substitute = no absence. Medical leave up to 8 weeks with committee approval.
- **Guests:** may attend 2 meetings before they must apply.
- **Membership term:** 12 months, renewal reviewed by the committee.
- **Referral lifecycle:** New → Contacted → Meeting set → Quote sent → Closed (with value) or Lost (with reason). Only the receiver can close; closing prompts "Say thanks", which records the closed business against the giver.

### KOIN Score (0–100, rolling 6 months)

| Component | Weight | Full marks at |
|---|---|---|
| Attendance | 15 | 95% or better |
| Referrals given | 25 | 1.25 per week |
| One-to-ones | 20 | 1 per week |
| Guests invited | 20 | 5 in 6 months |
| Learning hours | 10 | 0.5 per week |
| Closed business thanked | 5 | Banded by amount |
| Sponsoring a new member | 5 | 1 in 6 months |

Tiers: **Platinum 85+, Gold 70–84, Silver 50–69, Bronze below 50.** Weights and bands live in an admin settings table and are versioned, so a rule change never rewrites history. The score page always shows the member the single cheapest action to reach the next tier.

---

## 4. Module list

### A. Public website
1. **Home** — what KOIN is, how it works, proof, find a chapter, call to visit.
2. **Find a chapter** — search by city and by *your profession*, which shows whether your seat is open or taken in each chapter.
3. **Chapter page** — meeting day/time/venue map, leadership team, member list, open categories, "Book a guest visit".
4. **Member directory** — public, searchable by name, category, city. Each member chooses what is public.
5. **Member public profile** — business, services, photos, testimonials, contact button, shareable digital business card with QR.
6. **Guest visit booking** — pick a date, basic details, optional meeting fee payment, WhatsApp confirmation with location.
7. **Apply for membership** — multi-step form, references, document upload, status tracking link.
8. **Events** — council-wide calendar (culture + business), public registration where allowed.
9. **Stories / blog, About, Contact, Privacy, Terms.**

### B. Member portal (web) and mobile app
1. **Dashboard** — KOIN Score, next meeting with RSVP, activity tiles, referrals waiting on you, suggested one-to-ones, asks from the chapter.
2. **Referrals** — given/received tabs, status pipeline, one-minute "Give a referral" form (to member, contact, need, warmth, "I have told the contact"), cross-chapter referrals.
3. **Closed business** — "Say thanks" against a referral or standalone; new vs repeat business; totals.
4. **One-to-ones** — log (with whom, where, notes, optional photo), book from suggestions, shared calendar invite.
5. **Guests** — invite by link/WhatsApp, track who came, conversion to application.
6. **Meetings & attendance** — calendar, RSVP, send a substitute, QR check-in, attendance history, absences remaining.
7. **Member directory** — all chapters, filters, save contacts, "who can introduce me to X" search across members' stated connections.
8. **Asks & offers** — a board per chapter and council-wide; reply privately or convert a reply straight into a referral.
9. **Events** — register, pay, tickets with QR, bring family/guests.
10. **Learning** — short lessons, weekly learning slot material, new-member onboarding track, learning hours credited automatically.
11. **Testimonials** — give and receive; receiver approves before it shows on the public profile.
12. **Dues & invoices** — membership fee, meeting fees, event fees; GST invoices; renewal reminders.
13. **My profile & digital card** — business details, keywords, ideal referral, top clients, gallery, QR card.
14. **Notifications** — in-app, WhatsApp, email, push; per-type preferences.

### C. Chapter leadership console
1. **Meeting runner** — live agenda with timers, speaker order for weekly intros, feature-presentation rotation, live counters of referrals/closed business recorded during the meeting, guest introductions.
2. **Chapter register** — attendance marking (QR + manual override), substitutes, late/early, weekly summary, export.
3. **Applications** — pipeline: Applied → Conflict check → Interview → References → Decision → Payment → Induction. Committee votes and notes.
4. **Member health** — KOIN Score table, at-risk members (absences, no activity for 3 weeks), renewal queue, probation.
5. **Guest pipeline** — who visited, who followed up, conversion.
6. **Finance** — dues collected/outstanding, meeting fee collection, venue expenses, statements.
7. **Announcements** — to the chapter by WhatsApp/email/push.
8. **Reports** — weekly, monthly, term; chapter scorecard (size, referrals per member, retention, guests per week, guest conversion, absenteeism).

### D. Council admin console
1. Regions, chapters (create, launch checklist for a new "core group" chapter), terms and leadership assignment.
2. Category master and conflict rules.
3. Fee plans, taxes, coupons; payment reconciliation; refunds.
4. Score rules (weights, bands, effective dates).
5. Website content (pages, stories, events, banners).
6. Users, roles, impersonate-for-support, audit log.
7. Council analytics: growth, total business passed, chapter league table, cohort retention.
8. Data import (existing members and history from spreadsheets) and export.

### E. Beyond-BNI differentiators (phase 3+)
- **Smart matching:** suggest one-to-ones and likely referral partners from categories, "ideal referral" text and past referral flows.
- **WhatsApp assistant:** "gave referral to Karan: Mehul Shah 98…, factory office floor" parsed into a draft referral to confirm.
- **Card scanner:** photograph a visiting card → contact → referral.
- **Business showcase / marketplace:** member offers and deals for other members.
- **Leaderboards and badges** per chapter and council, monthly recognition auto-generated for the meeting.
- **Family & culture layer:** spouse/family profiles for event registration, festival events, community initiatives (this is what "Culture" in CBC stands for and no competitor models it).

---

## 5. Key user flows

**Guest → member**
1. Finds a chapter on the website, enters profession, sees the seat is open.
2. Books a visit; gets WhatsApp confirmation; guest host sees them in the pipeline.
3. Checks in by QR at the meeting; gets an automatic "thanks for visiting, apply here" message the same day.
4. Applies online; committee runs conflict check, interview, references in the console.
5. Approved → pays joining fee + annual dues online → GST invoice → account activated.
6. Induction at next meeting; onboarding checklist (complete profile, 3 one-to-ones, first referral, onboarding lessons).

**Referral → closed business**
1. Giver fills the one-minute form; receiver gets WhatsApp + push with contact details.
2. Receiver updates status as it moves; nudges at day 2 and day 7 if still "New".
3. On Closed, receiver enters the value → giver is thanked, both scores update, the chapter's running total updates.

**Weekly meeting**
1. Monday: RSVP reminder. Members who can't attend nominate a substitute.
2. Meeting day: QR on screen; check-in opens 30 minutes before. Late threshold is automatic.
3. President runs the agenda from the meeting runner; referrals and thanks recorded during the meeting show on the live counter.
4. After: register auto-finalises in 24 hours; weekly summary goes to the chapter.

---

## 6. Data model (main entities)

```
Region ─< Chapter ─< Seat >─ Category
User ─ Member (one per User per Chapter; status, joined, term_end, sponsor_id)
Member ─< RoleAssignment (role, scope, term_start, term_end)
Chapter ─< Meeting ─< Attendance (present | late | left_early | absent | substitute | medical)
Member ─< Referral >─ Member         (contact, need, warmth, status, value, lost_reason, cross_chapter)
Referral ─< ReferralEvent            (status history)
Member ─< ClosedBusiness >─ Member   (amount, new|repeat, referral_id?)
Member ─< OneToOne >─ Member         (date, place, notes)
Guest ─< GuestVisit >─ Meeting       (invited_by, checked_in, follow_up_status)
Application (guest_id, chapter_id, category_id, stage, votes, documents)
LearningItem ─< LearningCredit >─ Member
Testimonial (from, to, text, approved)
Ask (member, chapter?, text, type ask|offer, status) ─< AskReply
Event ─< EventRegistration (member|guest, tickets, payment_id)
FeePlan ─< Invoice ─< Payment        (gateway ref, GST fields)
ScoreRule (version, weights, bands, effective_from) ─< ScoreSnapshot (member, week, total, parts)
Notification, AuditLog, ContentPage, Story
```

Scores are computed by a weekly job into `ScoreSnapshot` (cheap to read, history preserved) and recomputed on demand for the current week.

---

## 7. Recommended architecture

| Layer | Choice | Why |
|---|---|---|
| Web (site + portal + consoles) | **Next.js (App Router) + TypeScript**, one codebase, route groups `(site)`, `(portal)`, `(chapter)`, `(admin)` | SEO for public pages, server rendering for dashboards, one deploy |
| UI | Tailwind CSS + shadcn/ui components themed from DESIGN.md | Fast, accessible, matches the canvas |
| Database | **PostgreSQL** (Neon via Vercel Marketplace) + Drizzle ORM | Relational data with strong reporting needs |
| Auth | **Phone OTP first**, email as fallback; role + scope checks on the server | Members in India live on their phone number; no passwords to forget |
| Payments | **Razorpay** (UPI, cards, netbanking), GST invoice PDFs | Standard for Indian membership fees |
| Messaging | WhatsApp Business API (via a provider), email, web push | WhatsApp is the real notification channel |
| Files | Object storage (Vercel Blob) for photos, documents, invoices | |
| Jobs | Scheduled + queued jobs for reminders, score snapshots, register finalisation | |
| Mobile | **Phase 1: installable PWA** (same code, QR scan, push). **Phase 3: React Native (Expo)** app using the same API | Members get an "app" on day one without a second codebase |
| Hosting | Vercel | |
| Analytics / errors | Product analytics + error tracking | |

Security and compliance: row-level authorisation by chapter scope, audit log on every leadership/admin write, consent and data-export/delete flows for India's DPDP Act, referral contact details visible only to giver and receiver, daily backups.

---

## 8. UI direction

**Direction: "navy ink and one gold coin".** Calm white surfaces, the logo's navy for structure and primary actions, the logo's grey for secondary text, and a single gold accent reserved for the KOIN Score and the most important call to action on dark backgrounds. Pill buttons, hairline borders, almost no shadows. Reference: Stripe's DESIGN.md on getdesign.md (navy ink instead of black, hairline cards, restrained accent), with KOIN's own colours and type.

Screens on the canvas:

| Screen | What to look at |
|---|---|
| Website · Home | Hero with a live-portal preview, "is my seat open" chapter finder, culture + business calendar |
| Portal · Member dashboard | KOIN Score ring, next-meeting card with RSVP, "waiting on you" table, suggested one-to-ones |
| Portal · Referrals | Status pipeline counts, referral table, one-minute give-a-referral form |
| Mobile app · Home | QR check-in, three one-tap actions, score, waiting-on-you list |

Full tokens are in [DESIGN.md](../DESIGN.md).

---

## 9. Phased roadmap

| Phase | Scope | Outcome |
|---|---|---|
| **0. Foundation** (1–2 weeks) | Confirm rules and fees, category master, final UI for all core screens, project setup, design system in code | Signed-off spec and component library |
| **1. MVP — run one chapter on KOIN** (5–6 weeks) | Auth, member profiles, chapters/seats, referrals, closed business, one-to-ones, guests, meetings + QR attendance, dashboard, KOIN Score v1, chapter register, basic admin, website home + chapter pages + visit booking, PWA | A real chapter stops using spreadsheets |
| **2. Membership and money** (3–4 weeks) | Online application pipeline, Razorpay dues/meeting/event fees, GST invoices, renewals, WhatsApp notifications, events, public directory and profiles, testimonials | New members join and pay entirely online |
| **3. Leadership depth** (3–4 weeks) | Meeting runner, member-health and guest pipelines, finance, chapter scorecards, regional console, learning module, asks & offers, data import | Leadership runs everything from the console |
| **4. Differentiators** (ongoing) | Native mobile app, smart matching, WhatsApp assistant, card scanner, marketplace, family/culture layer, leaderboards | Reasons to choose KOIN over the incumbent |

Durations assume one focused full-stack build with AI assistance; they are estimates, not commitments.

---

## 10. Success measures

- Time to record a referral: under 60 seconds on a phone.
- 90%+ of weekly attendance captured by QR without manual entry.
- 80%+ of members active in the portal each week.
- Every rupee of closed business linked to a referral where one existed.
- Guest → application conversion visible per chapter.

---

## 11. Risks

| Risk | Mitigation |
|---|---|
| Members don't adopt a new tool | WhatsApp-first, PWA install at the meeting, record-during-meeting habit, leaderboards |
| Rules differ from BNI defaults | Every rule is a setting; confirm in phase 0 |
| Copying an incumbent too closely | Own vocabulary, own design, own score; no copied assets or text |
| Payment/GST edge cases | Razorpay + accountant review of invoice format before go-live |
| Personal data exposure | Scope-based access, audit log, DPDP consent flows |

---

## 12. Decisions needed from you

1. **V-Evolve.** Nothing about it is public, so tell me what you like and dislike there, or sign in to its portal/app yourself in the browser pane and I can walk through it screen by screen. REA can inspect its app too, but it has to be installed on this machine (`npx rea-agents setup`, which changes agent configuration) and you would do the login. Check V-Evolve's terms first: studying features is fine, copying their code or content is not.
2. ~~Is KOIN community-specific or open to all?~~ **Decided: open to all business owners.** The application asks only about the business (category, years trading, GST/registration, two references); no community or religion fields anywhere. The culture layer stays inclusive: a mixed festival and family calendar set per chapter, not tied to one community.
3. **Rules:** meeting day/length, absence limit, term length, guest visit limit, fee amounts.
4. **Launch size:** how many chapters and cities at launch?
5. **Mobile:** is a PWA acceptable for launch, with native apps in phase 4?
6. **Languages:** English only, or Gujarati/Hindi too?
