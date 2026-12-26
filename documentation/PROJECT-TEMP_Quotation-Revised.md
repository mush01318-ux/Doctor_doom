# PROJECT-TEMP — Revised Draft Quotation (Hybrid)

**REVISED DRAFT** · Prepared 27 Dec 2026
Hybrid approach only: patient app (React Native) + admin portal +
staff portal + website sync on one central database.
Basic/input costs only — developer build cost, developer hours,
service charge and GST excluded.

Colour code: 🔴 absolutely necessary · 🟡 preventive (smooth
operations) · 🟢 ease/UX boost (cut first).

Features accounted: OTP login (WhatsApp only, custom auth) ·
appointments · Store (passive) chat prescription ordering ·
prescriptions / My Orders · Help Desk ticket chat · live lectures ·
latest updates & articles · admin portal · staff portal ·
website sync.

## 1. Fixed setup cost (one-time)

| Item | Class | Cost |
| --- | --- | ---: |
| Google Play Console | 🔴 Necessary | ~₹2,250 |
| Domain (first year) | 🔴 Necessary | ₹1,050 |
| SSL certificate | 🔴 Necessary | ₹0 |
| WhatsApp Business API onboarding | 🔴 Necessary | ₹0 |
| **Fixed setup total** | | **~₹3,300** |

## 2. Monthly / annual cost (fixed, usage-independent)

| Item | Class | Cost | Period |
| --- | --- | ---: | --- |
| Backend + database (free tier) | 🔴 Necessary | ₹0 | monthly |
| WhatsApp platform fee | 🔴 Necessary | ₹500 | monthly |
| Scheduled dump / SQLite snapshot | 🟡 Preventive | ₹0 | monthly |
| Apple Developer Program | 🔴 Necessary | ₹8,900 | annual |
| Domain renewal | 🔴 Necessary | ₹1,050 | annual |

Fixed monthly subtotal (excl. usage, excl. Apple/domain amortised):
**₹500/mo.**
Fixed annual subtotal: **₹9,950/yr** (Apple + domain).

Backend free-tier limits: 500 MB database, 1 GB file storage,
5 GB egress/mo, shared compute; project pauses after ~1 week
inactivity. The scheduled dump / SQLite snapshot is the restore
path, to the last snapshot only.

## 3. Usage-based cost (scales with users)

Messaging pool ₹0.404/MAU/mo, of which 45% is charged: WhatsApp
OTP login 35% + order confirmation 10%. All other notifications
(reminders, updates, chat alerts) are app push only.

| Item | Class | Rate | @15k/mo | @50k/mo |
| --- | --- | ---: | ---: | ---: |
| WhatsApp OTP login (custom auth) | 🔴 Necessary | 35% of pool | ~₹2,121 | ~₹7,070 |
| WhatsApp order confirmation | 🔴 Necessary | 10% of pool | ~₹606 | ~₹2,020 |
| Push notifications | 🟢 Ease | free | ₹0 | ₹0 |

Usage subtotal: **~₹2,727/mo @15k users; ~₹9,090/mo @50k users.**

## 4. Net monthly total (fixed + usage + annual/12)

| Scale | Net monthly equivalent |
| --- | ---: |
| 1,000 users | **~₹1,511/mo** |
| 2,000 users | **~₹1,693/mo** |
| 5,000 users | **~₹2,238/mo** |
| 10,000 users | **~₹3,147/mo** |
| 15,000 users | **~₹4,056/mo** |
| 30,000 users | **~₹6,783/mo** |
| 50,000 users | **~₹10,419/mo** |

Maintenance (if applicable): +(₹800/12) ≈ +₹67/mo.
Total with maintenance @15k users: **~₹4,123/mo**;
@50k users: **~₹10,486/mo.**
Setup ₹3,300 one-time is not included above.

## 5. Year-1 basic-cost summary

| | @15k users | @50k users |
| --- | ---: | ---: |
| Fixed setup (one-time) | ₹3,300 | ₹3,300 |
| Fixed annual (Apple + domain) | ₹9,950 | ₹9,950 |
| 12 × monthly (fixed + usage) | ₹38,724 | ₹1,15,080 |
| **Year-1 net total** | **~₹51,974** | **~₹1,28,330** |
| Maintenance (if applicable) | +₹800 | +₹800 |
| **Year-1 total with maintenance** | **~₹52,774** | **~₹1,29,130** |

## 6. Notes

- WhatsApp OTP is the only login channel (custom auth); there is
  no alternate OTP channel. A patient who loses access to their
  WhatsApp number cannot log in until staff re-verify them.
- Notifications are app push only, except OTP and order
  confirmation on WhatsApp. Patients who disable push miss
  reminders.
- Store (passive): prescription ordering is chat-based and manual —
  patient sends prescription (or refill template with prescription
  ID) in chat, staff confirm availability/total in chat, order
  appears in My Orders, cash on delivery. Appointments are
  pay at clinic. An active order ticket blocks a duplicate order.
- Chat is ticket-based: resolved tickets disappear after 7 days,
  inactive after 30 days — not a permanent record. On staff
  assignment the user is prompted to select preferred language
  (EN/HI).
- Free-tier backend suits the trimmed, text-only workload at small
  MAU. Upgrade trigger: database or egress approaching limits, or
  a backup/uptime guarantee being required.
- Single clinic. Excluded: developer build cost/hours, service
  charge, GST, clinic staff/hardware, content entry, marketing,
  legal/DPDP, security audit.

## 7. Maintenance

Flat **₹800/yr if applicable**, shown separately below the net
cost in §4–§5 and not included in the net monthly equivalent.
Covers periodic iOS/Android compatibility checks and resubmission
for the trimmed feature set.
