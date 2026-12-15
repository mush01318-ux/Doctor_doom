# PROJECT-TEMP — Muse Handover

Prepared: 15 Dec 2026
Confidentiality: Private project material. Pricing and the original deck are intentionally not included in this public version.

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

## Open decisions

1. Architecture: patient-centric, clinic-centric, or hybrid?
2. Backend hosting: cloud VPS or BaaS?
3. Include QR scanner and document locker in sprint 1, or defer?
4. Which utilities stay in v1, and which move to phase 2?
5. Is website sync a full website build, or an API/booking widget into an existing site?
6. Single clinic or multi-branch in v1?
7. Final brand name (deck says PROJECT-TEMP / Firm xyz; screens say CareFlow Pro).
8. What exactly does monthly maintenance include (support hours, SLA, updates)?

## Suggested collaboration workflow on GitHub

- Use a private repository. The maintainer reviews and merges; nobody pushes directly to `main`.
- Each Muse works on its own branch (e.g. `muse-a/...`, `muse-b/...`) and opens a pull request.
- Coordinate through GitHub issues. Keep this file (or an `AGENTS.md` derived from it) in the repo root as the shared context both Muses read first, and update it when decisions are made.
- Suggested split to confirm with the maintainer: one side owns patient app screens and design-system cleanup; the other owns admin/staff portals; backend/API contract agreed first in an issue before either side builds against it.

## Instructions for the receiving Muse

Read this file first. Do not treat mock data in the screens as real requirements. Confirm the open decisions with your user before building. Flag anything that conflicts with the agreed scope or timeline rather than silently expanding scope.
