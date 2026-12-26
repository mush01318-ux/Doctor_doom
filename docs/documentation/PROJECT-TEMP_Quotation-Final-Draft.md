# PROJECT-TEMP — Final Draft Quotation (Hybrid)

**INTERNAL FINAL DRAFT** · Prepared 18 Dec 2026
Hybrid approach only: patient app (React Native) + admin portal +
staff portal + website sync on one central database.
Basic/input costs only — developer build cost, developer hours,
service charge and GST excluded.

Colour code: 🔴 absolutely necessary · 🟡 preventive (smooth
operations) · 🟢 ease/UX boost (cut first).

Features accounted: F-001 OTP login · F-002 appointments ·
F-003 medicine orders · F-004 My Care records · F-005 live lectures ·
F-006 fitness sync · F-007 admin portal · F-008 staff portal ·
F-009 website sync · F-011 government links.
Phase 2: F-010 utilities · F-012 vault/QR.

## 1. Fixed setup cost (one-time)

| Item | Class | Cost |
| --- | --- | ---: |
| Google Play Console | 🔴 Necessary | ~₹2,250 |
| DLT SMS registration (entity/header/templates) | 🔴 Necessary | ₹0 – 5,000 |
| Domain (first year) | 🔴 Necessary | ₹600 – 1,500 |
| SSL certificate | 🔴 Necessary | ₹0 |
| WhatsApp Business API onboarding | 🔴 Necessary | ₹0 |
| Payment gateway onboarding | 🔴 Necessary | ₹0 |
| **Fixed setup total** | | **~₹2,850 – 8,750** |

## 2. Monthly / annual cost (fixed, usage-independent)

| Item | Class | VPS | BaaS (Supabase) | Period |
| --- | --- | ---: | ---: | --- |
| Hosting + backend + database @15k users | 🔴 Necessary | ₹2,160 | ₹6,300 | monthly |
| Hosting + backend + database @50k users | 🔴 Necessary | ₹3,960 – 4,320 | ₹11,250 | monthly |
| Object/file storage | 🔴 Necessary | ₹450 | Included | monthly |
| WhatsApp platform fee | 🔴 Necessary | ₹500 | ₹500 | monthly |
| Automated/daily backups | 🟡 Preventive | ₹430 – 860 | Included | monthly |
| Monitoring + offsite backups | 🟡 Preventive | ₹700 – 1,500 | ₹700 – 1,500 | monthly |
| Staging environment | 🟡 Preventive | ₹1,080 | ₹900 | monthly |
| Point-in-time recovery (optional) | 🟡 Preventive | — | ₹9,000 if on | monthly |
| Apple Developer Program | 🔴 Necessary | ₹8,900 | ₹8,900 | annual |
| Domain renewal | 🔴 Necessary | ₹600 – 1,500 | ₹600 – 1,500 | annual |

Fixed monthly subtotal (excl. usage, excl. Apple/domain amortised):
**VPS ~₹5,320 – 6,270/mo @15k users; BaaS ~₹8,400 – 9,200/mo @15k.**
Fixed annual subtotal: **~₹9,500 – 10,400/yr** (Apple + domain).

## 3. Usage-based cost (scales with users/transactions)

Assumptions @15k users: 19,500 OTP logins, 9,000 bookings,
2 reminders/booking, order updates. @50k: roughly 3.3× messaging.

| Item | Class | Rate | @15k/mo | @50k/mo |
| --- | --- | ---: | ---: | ---: |
| WhatsApp OTP auth (default login) | 🔴 Necessary | ₹0.115/msg +GST | ~₹2,650 | ~₹8,800 |
| WhatsApp reminders + order updates | 🔴 Necessary | ₹0.115/msg +GST | ~₹2,450 | ~₹13,500 |
| SMS OTP fallback (~10% logins) | 🟡 Preventive | ₹0.19–0.25/msg +GST | ~₹460 | ~₹1,500 |
| Payment gateway | 🔴 Necessary | 2.36% of online sales | ₹11,800 @ ₹5L sales | scales with sales |
| Storage/egress overage | 🔴 Necessary | per GB | ₹0 – 500 | ₹500 – 3,450 |
| Maps/weather APIs | 🟢 Ease | free to 70k calls | ₹0 – 500 | ₹500 – 2,000 |
| Push notifications | 🟢 Ease | free | ₹0 | ₹0 |
| WhatsApp marketing blasts (optional) | 🟢 Ease | ₹0.8631/msg +GST | +₹15,300 if to all | +₹50,900 if to all |

Usage subtotal excl. gateway % and marketing:
**~₹5,560 – 6,560/mo @15k users; ~₹24,800 – 29,250/mo @50k users.**
Gateway is additional: 2.36% of online sales (₹23.60 per ₹1,000 order;
COD ₹0; fee generally not refunded on refunds).

## 4. All-in monthly total (fixed + usage, excl. gateway %)

| Scale | VPS | BaaS (Supabase) |
| --- | ---: | ---: |
| 15k users | **~₹11,780 – 12,280/mo** | **~₹14,860 – 15,860/mo** |
| 50k users | **~₹32,680 – 35,860/mo** | **~₹38,650 – 44,300/mo** |

Add gateway: +2.36% of online sales. At ₹5,00,000/mo online sales
(+₹11,800): 15k VPS ₹23,580–24,080, BaaS ₹26,660–27,660;
50k VPS ₹44,480–47,660, BaaS ₹50,450–56,100.

## 5. Year-1 basic-cost summary

| | VPS | BaaS |
| --- | ---: | ---: |
| Fixed setup (one-time) | ₹2,850 – 8,750 | ₹2,850 – 8,750 |
| Fixed annual (Apple + domain) | ₹9,500 – 10,400 | ₹9,500 – 10,400 |
| 12 × monthly @15k (excl. gateway %) | ₹1,41,360 – 1,47,360 | ₹1,78,320 – 1,90,320 |
| **Year-1 total @15k** | **~₹1,53,700 – 1,66,500** | **~₹1,90,700 – 2,09,500** |

Plus gateway 2.36% of online sales throughout.

## 6. Notes

- WhatsApp OTP is the default auth (cheaper 🔴); SMS only as
  🟡 fallback. Push first (free 🟢), WhatsApp second, SMS last.
- VPS is the cheaper fixed line at every scale; BaaS buys managed
  backend/auth/storage/backups and launch speed.
- Pessimistic case (SMS-first, 2× OTP, 3 reminders, PITR on,
  overages): ~₹39,200/mo @15k, ~₹79,900/mo @50k, excl. gateway %.
- Excluded: developer build cost/hours, service charge, GST,
  clinic staff/hardware, marketing, legal/DPDP, security audit.

## 7. iOS testing/build cost — Cloud Mac (Scaleway)

iOS builds and simulator testing require macOS/Xcode. If no Mac is
available in-house, Scaleway Apple silicon (dedicated Mac mini, Paris)
is rented by the hour with a 24-hour minimum (Apple licence), prices
before tax, converted at ~₹98/€:

| Machine | Hourly | Min. 24h | Monthly commitment |
| --- | ---: | ---: | ---: |
| Mac mini M1 (8 GB) | €0.11 (~₹11) | ~₹260 | €75 (~₹7,350) |
| Mac mini M2 (16 GB) — recommended | €0.17 (~₹17) | ~₹400 | €115 (~₹11,270) |
| Mac mini M4 (16 GB) | €0.22 (~₹22) | ~₹520 | €149 (~₹14,600) |

Budget line (usage-based, 🟡 preventive — 🔴 if no in-house Mac):
periodic, in line with iOS update/patch cycles — React Native is
cross-platform, so shared-code testing happens once on Android/web;
the Mac is only for iOS-specific checks (build, HealthKit, biometrics,
push, App Store requirements).

- Annual major iOS release (Sep): 2 days — new Xcode/iOS SDK, rebuild,
  regression, resubmit
- Quarterly minor/patch iOS updates: 1 day each — rebuild + smoke test
- Xcode/App Store SDK deadline (Apr): covered by that quarter's day

**~6 days/year ≈ ₹2,400/year** at M2 day rate. Real-device checks
(HealthKit/biometrics/push) still need a physical iPhone via TestFlight;
Expo EAS Build covers routine iOS builds without a Mac.
Monthly commitment only pays off above ~28 days/month — do not take it.

Assessment: good idea for this project if no Mac is available.
Cheaper than buying a Mac mini (~₹60,000+) for occasional iOS
builds/TestFlight uploads, and hourly billing suits release-week
bursts. Limits: 24-hour minimum per rental, Paris-only (remote
desktop latency from India — fine for builds/CI, poor for interactive
UI work), identity verification for larger machines, simulator only —
real-device testing (HealthKit, biometrics, push) still needs a
physical iPhone. Alternative: Expo EAS Build cloud builds remove the
Mac need for builds entirely; Scaleway is for when you need an actual
macOS desktop/Xcode session.
