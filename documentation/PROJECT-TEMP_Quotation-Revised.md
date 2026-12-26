# Doctor Draft — Quotation (Revised)

**Healthcare / clinic management ecosystem** · Prepared 27 Dec 2026
Revised, trimmed scope. One approach only: **Hybrid** — patient app,
admin/staff portals and public website on one backend.
Build cost (labour) and input cost (third-party charges) are shown
separately. Service charge and GST are excluded throughout.

## 1. What is being built

One system, four surfaces, one central database:

- **Patient app** (Android + iOS, React Native, phone only): WhatsApp
  OTP login, appointment booking, prescriptions, My Orders, Help Desk
  ticket chat, Order Meds, live lectures, latest updates & articles,
  EN/HI
- **Admin web portal** (tablet/desktop): dashboard, patient directory,
  catalogue/content, system configuration, reception, fulfilment,
  ticket inbox
- **Staff web portal** (tablet/desktop): reception, fulfilment,
  Help Desk ticket inbox, limited directory/configuration
- **Public website**: services, medical team, pricing, contact,
  booking/query into the same database, EN/HI

Working frontend prototype exists on the `revised_demonstration_stack`
branch (React web + React Native, mock data). Backend connection is
the main remaining build.

## 2. Revised scope — included features

| Feature | Detail | Input cost |
| --- | --- | ---: |
| Backend | Supabase free tier — Postgres, storage, Edge Functions. Limits: 500 MB DB, 1 GB storage, 5 GB egress, shared compute, pauses after inactivity | ₹0/mo |
| Scheduled dump / SQLite snapshot | Own scheduled job, local/clinic copy, read-only outage fallback; restore to last snapshot only | ₹0 |
| Custom Auth (WhatsApp OTP) | Custom-built OTP login, WhatsApp only, no fallback channel. WhatsApp platform fee + 35% of messaging pool | ₹500/mo + usage |
| Notifications | App push only — reminders, updates, chat alerts. WhatsApp used only for OTP and order confirmation | ₹0 |
| Admin & staff portals | Tablet/desktop, same backend | ₹0 extra |
| Appointment system | Booking, slots, push reminders; pay at clinic | ₹0 extra |
| Store (passive) | Chat-based prescription ordering: patient sends prescription in chat, staff confirm availability/total in chat, cash on delivery. Order confirmation on WhatsApp (10% of messaging pool), other updates by push. Refill from Prescriptions autofills the chat template with prescription ID | usage only |
| Help Desk chat | Ticket-based support chat, staff assignment, preferred-language prompt (EN/HI), ticket history, duplicate-order guard, resolved tickets disappear after 7 days / inactive after 30 days, Call Assist in chat header | ₹0 extra |
| Public website | Domain + hosting of public pages | ₹1,050 setup + ₹1,050/yr |
| Live lectures | YouTube Live, scheduled from Admin portal | ₹0 |
| Latest updates & articles | Feed/articles published via Admin CMS | ₹0 extra |

## 3. Workflow

| Phase | Work | Output |
| --- | --- | --- |
| 1. Sign-off | Scope freeze, branding | Signed scope |
| 2. Design | Final UI/UX from prototype | Approved screens |
| 3. Backend | Database, custom auth/WhatsApp OTP, tickets, snapshot job | Working backend |
| 4. Patient app | Booking, prescriptions, Order Meds chat, Help Desk, lectures, articles | App on test devices |
| 5. Portals + website | Admin, staff, website sync | Web portals live on staging |
| 6. Messaging | WhatsApp OTP + order confirmation, app push | End-to-end notifications |
| 7. QA | Functional, real-device, regression, fixes | Release candidate |
| 8. Launch | Play Store + App Store submission, deployment, training | Live system |
| 9. Support | Bug-fix period, then maintenance as agreed | Handover complete |

Medicine order workflow: patient taps Order Meds / Medicine → chat
opens with prescription order auto-selected → sends prescription (or
refill template with prescription ID) → staff confirm availability
and total in chat → ticket created, order appears in My Orders →
cash on delivery. An active order ticket blocks a duplicate order.

Appointment workflow: patient picks doctor/slot → slot held in
central database → push reminder → reception check-in → consultation
→ pay at clinic → prescription issued to the app.

## 4. Input costs (third-party charges only)

Paid to providers, not to the builder. Full revised feature set,
Android + iOS + website.

### One-time setup

| Item | Cost |
| --- | ---: |
| Google Play Console | ₹2,250 |
| Website domain (setup) | ₹1,050 |
| **Total setup** | **₹3,300** |

### Fixed monthly

| Item | Cost |
| --- | ---: |
| Backend (free tier) | ₹0 |
| WhatsApp platform fee | ₹500/mo |
| **Total fixed** | **₹500/mo** |

### Annual

| Item | Cost |
| --- | ---: |
| Apple Developer | ₹8,900/yr |
| Website domain renewal | ₹1,050/yr |
| **Total annual (net)** | **₹9,950/yr** |

### Usage (scales with MAU)

Messaging pool ₹0.404/MAU/mo, of which 45% is charged: Custom Auth
OTP 35% + Store order confirmation 10%. Everything else is app push
at ₹0.

| MAU | Usage/mo | Net monthly equivalent* | Maintenance (if applicable) | Total with maintenance |
| ---: | ---: | ---: | ---: | ---: |
| 1,000 | ₹182 | ₹1,511 | +(₹800/12) | ₹1,578 |
| 2,000 | ₹364 | ₹1,693 | +(₹800/12) | ₹1,759 |
| 5,000 | ₹909 | ₹2,238 | +(₹800/12) | ₹2,305 |
| 10,000 | ₹1,818 | ₹3,147 | +(₹800/12) | ₹3,214 |
| 15,000 | ₹2,727 | ₹4,056 | +(₹800/12) | ₹4,123 |
| 30,000 | ₹5,454 | ₹6,783 | +(₹800/12) | ₹6,850 |
| 50,000 | ₹9,090 | ₹10,419 | +(₹800/12) | ₹10,486 |

\* Net monthly equivalent = fixed ₹500 + usage + annual ₹9,950/12.
Setup ₹3,300 is one-time and not included. Maintenance is a flat
₹800/yr if applicable, shown separately below the net cost.

## 5. Year-1 input cost (setup + 12 months, full feature set)

| MAU | Net year-1 input | With maintenance (if applicable) |
| ---: | ---: | ---: |
| 1,000 | ₹21,432 | ₹22,232 |
| 15,000 | ₹51,972 | ₹52,772 |
| 50,000 | ₹1,28,328 | ₹1,29,128 |

## 6. Build cost (labour)

Quoted separately against the frozen revised scope above — design,
development, QA and deployment labour. The trimmed scope removes the
heaviest build and maintenance items from the original quotation, so
the original build figures do not carry over; a revised build figure
will be issued on scope sign-off. Excludes service charge and GST.

## 7. Bottlenecks & assumptions

- Free-tier backend: 500 MB DB / 1 GB storage / 5 GB egress, shared
  compute, project pauses after ~1 week inactivity, no managed
  backups — the scheduled dump/SQLite snapshot is the only restore
  path, to the last snapshot only. Upgrade trigger: DB or egress
  approaching limits, or a backup/uptime guarantee being required.
- WhatsApp OTP only, no fallback channel: a patient who loses access
  to their WhatsApp number cannot log in until staff re-verify them.
- Custom auth: OTP, sessions, rate-limiting and recovery are built
  and secured in-house, not by the backend provider.
- Store (passive) is manual: staff confirm every prescription order
  in chat; order volume is bounded by staff chat capacity.
- Pay at clinic / cash on delivery only — no online collection.
- Notifications are app push except OTP and order confirmation;
  patients who disable push miss reminders.
- Chat is ticket-based and expires: resolved tickets disappear after
  7 days, inactive after 30 days — not a permanent record.
- Single clinic. Content entry, hardware, clinic staff time and
  legal/DPDP drafting are excluded.

## 8. Exclusions & next step

Excluded: service charge, GST, WhatsApp marketing blasts, hardware,
clinic staff time, content entry beyond agreed catalogue, legal/DPDP
drafting, security audit (VAPT) — available as add-ons on request.
Anything not listed in §2 is out of scope for this quotation.

Next step: confirm the revised scope; detailed schedule and revised
build figure will be issued against it.
