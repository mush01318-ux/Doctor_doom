# PROJECT-TEMP — Quotation

**Healthcare / clinic management ecosystem** · Prepared 17 Dec 2026
Simplified quotation covering workflow and all three architecture options.
Build cost (labour) and input cost (third-party charges) are shown
separately. Service charge and GST are excluded throughout.

## 1. What is being built

One system, four surfaces, one central database:

- **Patient app** (Android + iOS, React Native): OTP login, appointment
  booking, medicine orders, prescriptions/reports, live lectures, health
  content, fitness sync
- **Admin web portal**: roles/permissions, schedules, inventory, reports,
  audit logs
- **Staff web portal**: reception check-ins, order packing/dispatch,
  support queues
- **Website sync**: web bookings/orders into the same database, with live
  slot and stock locking

Working frontend prototype already exists (6 screens, React web +
React Native mobile, local mock data). Backend connection is the main
remaining build.

## 2. Workflow

| Phase | Work | Output |
| --- | --- | --- |
| 1. Sign-off | Architecture option, scope freeze, branding, hosting choice | Signed scope |
| 2. Design | Final UI/UX from prototype, design system | Approved screens |
| 3. Backend | Database, APIs, auth/OTP, RBAC, notifications | Working backend |
| 4. Patient app | Booking, orders, My Care, lectures, fitness sync | App on test devices |
| 5. Portals + website | Admin, staff, website sync, slot/stock locking | Web portals live on staging |
| 6. Payments + messaging | Gateway, SMS/WhatsApp OTP and reminders | End-to-end transactions |
| 7. QA | Functional, real-device, regression, fixes | Release candidate |
| 8. Launch | Play Store + App Store submission, deployment, training | Live system |
| 9. Support | Bug-fix period, then maintenance as agreed | Handover complete |

Payment workflow example — medicine order: patient orders in app →
prescription verified by staff → payment online (gateway) or COD →
stock deducted → packed → dispatched → delivered, with status updates
at each stage and the same order visible in staff/admin portals.

Appointment workflow example: patient picks doctor/slot → slot locked
in central database (website sees it instantly) → reminder sent →
reception check-in → consultation → prescription issued to My Care.

## 3. The three options

### Option A — Patient-Centric (app-first)

Patient app is the full product; admin/staff portals are lightweight.
Best if patient acquisition and engagement matter most, clinic operations
stay simple.

- Scope: full patient app (F-001–F-006, F-011), basic admin/staff,
  website booking widget only. Utilities/vault deferred.
- Timeline: **10–14 weeks**
- Build cost: **₹6,50,000 – 9,50,000**

### Option B — Clinic-Centric (operations-first)

Admin/staff portals are the full product (scheduling, inventory,
billing, reports, audit); patient app is booking + orders + records.
Best if clinic operations and control matter most.

- Scope: full admin/staff (F-007, F-008), core patient app
  (F-001–F-004), website sync. Lectures/fitness/utilities deferred.
- Timeline: **11–15 weeks**
- Build cost: **₹7,50,000 – 11,00,000**

### Option C — Hybrid (recommended)

Balanced patient app + portals + website sync on one database, as
priced in the original deck. Two sizes:

- **C1 Lean MVP:** core features F-001–F-009 + F-011, single clinic,
  lectures embedded, utilities/vault in phase 2.
  Timeline **8–12 weeks** · Build cost **₹5,50,000 – 8,00,000**
- **C2 Full scope:** all features F-001–F-012 including utilities and
  vault/QR. Timeline **12–16 weeks** · Build cost **₹9,34,000 – 14,02,000**

## 4. Quotation summary

| | A: Patient-Centric | B: Clinic-Centric | C1: Hybrid Lean | C2: Hybrid Full |
| --- | ---: | ---: | ---: | ---: |
| Build cost (one-time) | ₹6.5–9.5 lakh | ₹7.5–11 lakh | ₹5.5–8 lakh | ₹9.34–14.02 lakh |
| Timeline | 10–14 weeks | 11–15 weeks | 8–12 weeks | 12–16 weeks |
| Patient app | Full | Core | Core+ | Full |
| Admin/staff portals | Basic | Full | Full core | Full |
| Website sync | Widget | Full | API/widget | Full |
| Utilities + vault | Phase 2 | Phase 2 | Phase 2 | Included |

Build cost = design, development, QA, deployment labour at blended
₹800–1,200/hour. Excludes service charge and GST.

## 5. Input costs (third-party, same for all options)

Paid to providers, not to the builder:

| Item | Cost |
| --- | ---: |
| Google Play (one-time) | ~₹2,250 |
| Apple Developer | ~₹8,900/year |
| DLT SMS registration (one-time) | ₹0–5,000 |
| Hosting + backend + database | ~₹3,040/mo (VPS) or ~₹7,200/mo (Supabase) at 15k users |
| OTP + reminders (WhatsApp-first) | ~₹5,100/mo at 15k users |
| Payment gateway | 2.36% of online sales (₹23.60 per ₹1,000 order) |
| Maps/weather APIs | ₹0–500/mo at this scale |
| **Total monthly input** | **~₹10,100–15,800/mo at 15k users; ~₹25,800–35,200/mo at 50k users** (excl. gateway %) |

## 6. Year-1 total (build + setup + 12 months input, excl. gateway %)

| Option | Year-1 total |
| --- | ---: |
| A: Patient-Centric | ~₹8.0–11.6 lakh |
| B: Clinic-Centric | ~₹9.0–13.1 lakh |
| C1: Hybrid Lean | ~₹7.2–10.9 lakh |
| C2: Hybrid Full (50k users) | ~₹12.9–21.5 lakh |

## 7. Recommendation

**Option C1 Hybrid Lean** — fastest to a working clinic system at the
lowest build cost, with utilities/vault added in phase 2 from revenue.
Choose A if patient growth is the priority, B if clinic operations are.

## 8. Exclusions & next step

Excluded: service charge, GST, gateway percentage (shown separately),
WhatsApp marketing blasts, hardware, clinic staff time, content entry
beyond agreed catalogue, legal/DPDP drafting, security audit (VAPT) —
available as add-ons on request.

Next step: pick an option (A / B / C1 / C2) and confirm single-clinic
scope; detailed feature-wise quotation and schedule will be issued
against that option.
