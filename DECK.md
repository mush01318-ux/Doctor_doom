# PROJECT-TEMP — Deck (text version)

Source: `PROJECT-TEMP-Draft_Final.pptx`, transcribed 15 Dec 2026 so this content can live in the private GitHub repo (the GitHub connector pushes text files only, not the `.pptx` binary). Pricing is included — keep this file in the private repo only. Read alongside `HANDOFF.md`, which holds the pricing evaluation and open decisions.

**PROJECT-TEMP — Healthcare & Clinic Management Ecosystem | Proposal & Architecture**
Provided by: Firm xyz

## 01 / Ecosystem Overview

Four synchronized interfaces powered by a single central database.

- **Patient App (Android & iOS)** — Access: mobile + OTP login with isolated personal records. Core: slot booking, medicine orders, My Care & live lectures.
- **Admin Web Portal** — Governance: full owner control over staff roles & permissions. Operations: clinic schedules, inventory, reports & audit logs.
- **Staff Web Portal** — Task-scoped: reception check-ins, order packing & support queues. Restricted: financials & admin settings strictly hidden.
- **Website Sync** — Unified core: web bookings & orders feed into the same database. Real-time: live slot and stock locking prevents conflicts.

## 02 / Core Modules & Enlisted Utilities

Essential clinical workflows paired with lightweight on-device everyday tools.

Healthcare & engagement:
- **Appointments:** real-time slots, status tracking & automated reminders
- **Medicine orders:** catalogue, Rx upload, COD/online pay & 7-stage tracking
- **My Care hub:** clinic Rx PDFs, report uploads & treatment history
- **Live & daily:** live lectures, health tips, quizzes & first-aid safety guide
- **Fitness sync:** Health Connect & HealthKit steps/calories (non-diagnostic)

Enlisted non-health utilities:
- **9 calculators:** age, %, discount, GST, EMI, loan, date diff, BMI, units
- **Productivity:** local notes, to-do list, calendar, reminders, timer & stopwatch
- **Location & web:** weather, world clock, nearby places & map search
- **Gov portals:** external links to DigiLocker, Passport Seva & IRCTC
- **Optional vault:** PIN/biometric locker & general QR/barcode scanner

## 03A / Architectural Approaches — Core & Infrastructure (1–8)

| Parameter | Patient-Centric | Clinic-Centric | Hybrid |
| --- | --- | --- | --- |
| 1. Project cost | Mod-High build / Mod-High ops | Mod-High build / Mod ops | High build / optimized ops |
| 2. Complexity | Mod-High (heavy mobile client) | Mod-High (heavy ERP backend) | High (decoupled architecture) |
| 3. DB cost | Mod-High (monolith + media) | Moderate (lean ACID SQL) | Mod-High (tiered SQL + blob) |
| 4. Maintenance | Moderate (OS/SDK updates) | Moderate (DB/ERP windows) | Low / near-zero downtime |
| 5. Expected load | Spiky (risk to clinic ops) | Steady (risk on push spikes) | Elastic (isolated scaling) |
| 6. Security | High (store health policies) | Very high (clinical/audit) | High (isolated vaults) |
| 7. Website sync | Moderate (slot conflict risk) | High (native shared core) | High (unified API gateway) |
| 8. Timeline | 4 weeks (accelerated) | 4 weeks (accelerated) | 5 weeks (zero float) |

## 03B / Architectural Approaches — Operations & Scalability (9–16)

| Parameter | Patient-Centric | Clinic-Centric | Hybrid |
| --- | --- | --- | --- |
| 9. 3rd-party OpEx | High (stream/maps/push) | Low-Moderate (OTP/pay) | Moderate-High (metered CDN) |
| 10. Store approval | High risk (HealthKit scrutiny) | Low-Mod risk (thin client) | Moderate risk (sandboxed) |
| 11. Website reuse | Low (needs widget rebuild) | High (direct core wrap) | High (API adapter layer) |
| 12. Multi-branch | Low (single-clinic bias) | Very high (multi-clinic ERP) | Very high (global + branch) |
| 13. Offline mode | High (local tools & locker) | Low (always-online client) | High (local cache + sync) |
| 14. Staff/Admin UX | Low-Moderate (basic tables) | Very high (fast ops queues) | Very high (dedicated portals) |
| 15. Audit & backup | Moderate (shared DB logs) | Very high (immutable SQL) | Very high (isolated vaults) |
| 16. Handover ease | Easy (standard monolith) | Moderate (ERP docs needed) | Mod-High (DevOps/CI-CD) |

## 04 / Development & Infrastructure Cost

Raw internal engineering outlay and separated vendor publishing/hosting fees (Hybrid).

| Cost component | Amount (INR) | Billing / notes |
| --- | --- | --- |
| UI/UX prototype + React Native apps + web portals + backend | ₹3,65,000 | One-time raw engineering build |
| Google Play Console (Android) | ~₹2,300 | One-time lifetime fee ($25) |
| Apple Developer Program (iOS) | ~₹8,700/yr | Annual renewal ($99/yr) |
| One-time deployment setup (DLT SMS + SSL + server) | ₹17,100 | Pre-launch setup |
| Monthly cloud, DB, SMS/OTP & maintenance allocation | ~₹12,200/mo | Supports 15k–50k MAU (YouTube Live free) |

## 05 / Development Stack: React Native [Preferred] vs. Dart

| Criteria | React Native (JS/TS) [Preferred] | Flutter (Dart) |
| --- | --- | --- |
| OS-update hiccups | Instant over-the-air (OTA) JS bug fixes without store delays | Requires full binary rebuild & store review per fix |
| UI homogeneity vs feel | Uses native iOS/Android UI components for authentic feel | Custom canvas; 100% uniform UI but non-native physics |
| Web portal code reuse | Shares 60–70% logic & types with React/Next.js portals | Separate language; zero code shared with web portals |
| Hiring & handover | Large React/JS talent pool; effortless team handover | Smaller specialized Dart talent pool |

## 06 / Backend Hosting: Cloud VPS vs. BaaS

**Cloud VPS (DigitalOcean / AWS Lightsail)**
- Pros — fixed cost: flat ~₹2,500–₹3,500/mo bill regardless of lecture traffic spikes
- Pros — flexibility: full root control for PostgreSQL, Redis locks & zero lock-in
- Cons — maintenance: requires manual OS patching, Docker & uptime monitoring
- Cons — security: team must configure firewalls, SSH hardening & DB encryption

**Backend-as-a-Service (Supabase / Firebase)**
- Pros — low setup: managed auth, auto-APIs & automated security cut DevOps work
- Pros — fast MVP: built-in real-time sync speeds up early prototyping
- Cons — rigid logic: complex 7-stage orders & granular RBAC hit edge limits
- Cons — cost & lock-in: usage-based spikes at scale; tight proprietary SDK lock-in

## 07 / 5-Week Handover Timeline

Preflight testing prior to QA lock, followed by a mandatory 2-week testing period (zero float).

| Workstream / phase (critical path) | When |
| --- | --- |
| 1. Prototype sign-off & DB sync audit | Week 1 |
| 2. Core backend, RBAC & slot/order APIs | Week 1.5–2 |
| 3. React Native app + health SDKs + utilities | Week 2–2.5 |
| 4. Web admin/staff portals & live sync | Week 2–2.5 |
| 5. Preflight testing (smoke & build verification) | End of week 3 |
| 6. Mandatory QA & real-device testing | Weeks 4–5, zero float |
| 7. Store publishing & code handover | End of week 5 |

Preflight (late week 3) verifies build stability and API readiness before the locked 2-week QA phase (weeks 4–5). Zero schedule float — post-week-3 scope changes shift launch day-for-day.

## 08 / Expected Ground-Level Impact

- **For patients:** zero call friction (24/7 instant slot booking, automated SMS/push reminders); centralized care (unified My Care access to prescriptions, reports & orders); daily retention (calculators, weather & utilities drive everyday opens).
- **For clinic staff:** faster desk flow (digital check-ins and live queues cut reception bottlenecks); order accuracy (dedicated packing/dispatch boards with tracking IDs); focused UI (permission-scoped views eliminate interface clutter).
- **For management:** live visibility (real-time tracking of bookings, revenue & medicine stock); accountability (immutable audit logs for every record & order change); scalable reach (broadcast live lectures & targeted health alerts).

## 09 / Stakeholder Feedback & Sign-Off

1. Selected architecture: [ ] Patient-Centric  [ ] Clinic-Centric  [ ] Hybrid
2. Backend hosting choice: [ ] Cloud VPS (DigitalOcean / AWS)  [ ] BaaS (Supabase / Firebase)
3. Optional modules: [ ] Include QR scanner & document locker in sprint 1
4. Stakeholder opt-out features: ____________
5. Stakeholder feedback: ____________
6. Sign-off & date: Approved by ____________  Date ____________

Email: contact@firmxyz.com · WhatsApp: https://wa.me/919999999999 · Provided by: Firm xyz

## Closing

Draft UI/UX design renders provided for revisions. Thank you — ready for prototype feedback and week 1 kickoff.
