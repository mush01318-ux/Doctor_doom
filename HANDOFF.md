# PROJECT-TEMP — Muse Handover

Prepared: 15 Dec 2026
Confidentiality: Private project material. The deck contains pricing. Share only through a private repository or a private channel.

## What this project is

A healthcare and clinic management ecosystem for India, proposed by "Firm xyz" in the deck:

- Patient app (Android & iOS, React Native preferred): mobile + OTP login, appointment slot booking, medicine orders, My Care (prescriptions/reports/history), live lectures, health tips/quizzes/first-aid guide, Health Connect / HealthKit steps and calories.
- Admin web portal: staff roles and permissions (RBAC), clinic schedules, inventory, reports, audit logs.
- Staff web portal: reception check-ins, order packing/dispatch, support queues; financials and admin settings hidden.
- Website sync: web bookings/orders feed the same central database, with real-time slot and stock locking.
- Enlisted non-health utilities: calculators (age, %, discount, GST, EMI, loan, date diff, BMI, units), notes/to-do/calendar/reminders/timer, weather/world clock/nearby places, government portal links (DigiLocker, Passport Seva, IRCTC), optional PIN/biometric vault and QR/barcode scanner.

Architecture options compared in the deck: patient-centric, clinic-centric, and hybrid. Hybrid is the basis for the cost slide. Backend options: cloud VPS (DigitalOcean / AWS Lightsail) vs BaaS (Supabase / Firebase). Proposed timeline: 5 weeks, with weeks 4–5 as a locked QA period (zero float).

## Files in this pack

| File | What it is |
| --- | --- |
| `PROJECT-TEMP-Draft_Final.pptx` | 13-slide proposal and architecture deck, including pricing |
| `splashscreen.html` | Patient app splash screen (CareFlow Pro branding) |
| `login_page.html` | Patient OTP login screen |
| `PatientMobileHomeDashboard.tsx` | Patient home: upcoming appointment, medicine order tracking, quick services |
| `PatientMobileAppointmentBooking.tsx` | Appointment booking: clinician, date/time slots, patient details, confirmation modal |
| `WebAdminKPIDashboard.tsx` | Admin portal: KPI cards, patient volume chart, alerts, live queue/payout table |
| `WebStaffReceptionWorkspace.tsx` | Staff portal: reception queue, check-in actions, walk-in registration |
| `HANDOFF.md` | This file |

## Known issues with the screens

1. The four `.tsx` exports reference a companion `index.css` theme file that was not supplied. Without it they render unstyled. The two HTML screens contain the same sky/teal design tokens, so the theme can be reconstructed from them.
2. Mock content is US-flavoured and inconsistent with the India/INR deck: "CareFlow / CareFlow Pro" branding, +1 phone numbers, a $42.50 order total, "HIPAA Compliant" copy, and October 2024 dates. Localise to +91, INR, and DPDP-appropriate privacy copy before client use.
3. Patient name switches between "Alex Carter" and "Alexander Mercer". "Sarah Jenkins" is both the lead receptionist and a doctor. Pick one consistent cast of mock personas.
4. Several interactions are placeholder `alert()` calls. There is no backend, auth, or API integration yet.

## Pricing in the deck, and an evaluation already done

Deck figures: ₹3,65,000 one-time build, ~₹2,300 Google Play (one-time), ~₹8,700/year Apple Developer, ₹17,100 one-time deployment setup (DLT SMS + SSL + server), ~₹12,200/month cloud/DB/SMS-OTP/maintenance for 15k–50k MAU.

Evaluation summary (15 Dec 2026):

- ₹3.65 lakh is low for this scope. A lean freelancer/small-studio MVP of this breadth is more realistically ₹5–8 lakh over 8–12 weeks; a small-agency production build ₹8–14 lakh over 12–16 weeks.
- The 5-week timeline leaves roughly 3 build weeks before QA lock. It only works with heavy reuse of prebuilt modules, basic utilities, live lectures as embeds, website sync as API/widget only, single clinic, and a hard scope freeze.
- ₹12,200/month is tight at 15k MAU if SMS OTP/reminders are used, and not enough at 50k MAU with similar SMS volume. Prefer infrastructure/SMS at actuals plus a maintenance retainer, or a higher bundled figure that scales with MAU.
- Unclear whether GST is included. Also unpriced/unclear: payment-gateway fees, domain/email, maps/weather API overages, WhatsApp messaging, content/catalogue entry, training, data migration, DPDP/legal work, security testing, backup/disaster recovery, uptime SLA, post-launch bug-fix period, and source-code/IP handover.
- The build figure is labelled "raw internal engineering outlay", so it may be internal cost rather than a client price with margin.

## Open decisions

1. Architecture: patient-centric, clinic-centric, or hybrid?
2. Backend hosting: cloud VPS or BaaS?
3. Include QR scanner and document locker in sprint 1, or defer?
4. Which utilities stay in v1, and which move to phase 2?
5. Is website sync a full website build, or an API/booking widget into an existing site?
6. Single clinic or multi-branch in v1?
7. Final brand name (deck says PROJECT-TEMP / Firm xyz; screens say CareFlow Pro).
8. Pricing: reprice, cut scope, or both? Is the user the client or the vendor? (Not yet answered.)
9. What exactly does monthly maintenance include (support hours, SLA, updates)?

## Suggested collaboration workflow on GitHub

- Use a private repository. The maintainer reviews and merges; nobody pushes directly to `main`.
- Each Muse works on its own branch (e.g. `muse-a/...`, `muse-b/...`) and opens a pull request.
- Coordinate through GitHub issues. Keep this file (or an `AGENTS.md` derived from it) in the repo root as the shared context both Muses read first, and update it when decisions are made.
- Suggested split to confirm with the maintainer: one side owns patient app screens and design-system cleanup; the other owns admin/staff portals; backend/API contract agreed first in an issue before either side builds against it.

## Instructions for the receiving Muse

Read this file and the deck first. Do not treat mock data in the screens as real requirements. Confirm the open decisions with your user before building. Flag anything that conflicts with the deck's scope, timeline, or pricing rather than silently expanding scope.
