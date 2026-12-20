# PROJECT-TEMP — ER Diagram (draft, 2026-12-19)

Supabase PostgreSQL · single clinic · no family members · modules isolated (§12 of DB draft)
PK = primary key, FK = foreign key, UK = unique. Money in paise. All tables: id uuid PK, created_at, updated_at unless noted.

```mermaid
erDiagram
    users ||--o| patients : "profile"
    users ||--o| staff_members : "staff login"
    users ||--o| doctors : "doctor login"
    roles ||--o{ staff_members : "assigned"
    users ||--o{ otp_challenges : "requests"
    users ||--o{ device_tokens : "owns"
    users ||--o{ notifications : "receives"
    users ||--o{ audit_logs : "acts"

    doctors ||--o{ doctor_schedules : "works"
    doctors ||--o{ schedule_exceptions : "leave/extra"
    doctors ||--o{ appointments : "sees"
    patients ||--o{ appointments : "books"
    appointments ||--o{ appointment_status_history : "history"
    appointments ||--o| payments : "consult fee (toggle)"

    medicine_categories ||--o{ medicines : "groups"
    medicines ||--o{ inventory_batches : "stocked as"
    inventory_batches ||--o{ stock_movements : "ledger"
    medicines ||--o{ inventory_reservations : "held"
    patients ||--o{ medicine_orders : "places"
    medicine_orders ||--|{ order_items : "contains"
    medicines ||--o{ order_items : "sold as"
    inventory_batches ||--o{ order_items : "picked from"
    medicine_orders ||--o{ order_status_history : "tracking"
    medicine_orders ||--o{ payments : "paid by"
    prescriptions ||--o{ medicine_orders : "authorises Rx"

    patients ||--o{ prescriptions : "receives"
    doctors ||--o{ prescriptions : "issues"
    appointments ||--o{ prescriptions : "from visit"
    prescriptions ||--|{ prescription_items : "lines"
    medicines ||--o{ prescription_items : "referenced"
    patients ||--o{ health_records : "owns"
    patients ||--o{ vitals : "measured"
    patients ||--o{ fitness_daily : "daily aggregate"

    payments ||--o{ refunds : "refunded by"
    patients ||--o{ support_tickets : "raises"
    support_tickets ||--|{ support_messages : "thread"
    staff_members ||--o{ support_tickets : "assigned"
    users ||--o{ consents : "grants"
    suppliers ||--o{ purchase_orders : "supplies"
    purchase_orders ||--|{ purchase_items : "lines"
    purchase_orders ||--o{ goods_receipts : "received"
    goods_receipts ||--o{ inventory_batches : "creates batch"
    inventory_batches ||--o{ batch_recalls : "recalled"
    medicine_orders ||--o{ return_requests : "returns"
    return_requests ||--|{ return_items : "lines"
    medicine_orders ||--o| delivery_assignments : "delivered by"
    coupons ||--o{ coupon_redemptions : "redeemed"
    patients ||--o{ coupon_redemptions : "uses"
    medicines ||--o{ medicine_price_history : "price changes"
    patients ||--o{ saved_addresses : "addresses"
    medicine_orders ||--o| invoices : "invoiced"
    invoices ||--o{ credit_notes : "corrected by"

    users {
        uuid id PK
        text phone UK
        text email
        text status
        timestamptz last_login_at
    }
    patients {
        uuid id PK
        uuid user_id FK,UK
        text full_name
        date dob
        text gender
        text blood_group
        timestamptz consent_dpdp_at
    }
    staff_members {
        uuid id PK
        uuid user_id FK,UK
        uuid role_id FK
        text employee_code UK
        boolean is_active
    }
    roles {
        uuid id PK
        text name UK
        jsonb permissions
    }
    doctors {
        uuid id PK
        uuid user_id FK,UK
        text name
        text speciality
        bigint consultation_fee_paise
        boolean is_active
    }
    doctor_schedules {
        uuid id PK
        uuid doctor_id FK
        int weekday
        time start_time
        time end_time
        int slot_minutes
        int max_patients_per_slot
    }
    appointments {
        uuid id PK
        uuid patient_id FK
        uuid doctor_id FK
        timestamptz slot_start
        timestamptz slot_end
        text status
        text source
        text payment_status
        uuid booked_by_user_id FK
        int token_number
        timestamptz checked_in_at
    }
    medicines {
        uuid id PK
        uuid category_id FK
        text name
        text generic_name
        bigint mrp_paise
        bigint sale_price_paise
        boolean requires_rx
        text schedule
        numeric gst_rate
        text hsn_code
        boolean cold_chain
        text enforcement_grade
        int eoq_qty
        int reorder_point
        int safety_stock
    }
    inventory_batches {
        uuid id PK
        uuid medicine_id FK
        text batch_number
        date expiry_date
        int quantity_on_hand
        int quantity_reserved
    }
    stock_movements {
        uuid id PK
        uuid batch_id FK
        text type
        int qty_delta
        text ref_type
        uuid ref_id
    }
    inventory_reservations {
        uuid id PK
        uuid medicine_id FK
        uuid batch_id FK
        uuid order_id FK
        int quantity
        timestamptz expires_at
        text status
    }
    medicine_orders {
        uuid id PK
        text order_number UK
        uuid patient_id FK
        uuid prescription_id FK
        text status
        text source
        bigint total_paise
        jsonb delivery_address
        timestamptz placed_at
        timestamptz delivered_at
    }
    order_items {
        uuid id PK
        uuid order_id FK
        uuid medicine_id FK
        uuid batch_id FK
        int quantity
        bigint unit_price_paise
    }
    prescriptions {
        uuid id PK
        uuid patient_id FK
        uuid doctor_id FK
        uuid appointment_id FK
        text file_url
        text source
        text verification_status
        uuid verified_by FK
        timestamptz issued_at
        date valid_until
    }
    prescription_items {
        uuid id PK
        uuid prescription_id FK
        uuid medicine_id FK
        text medicine_name_text
        text dosage
        int duration_days
        int qty_dispensed
    }
    health_records {
        uuid id PK
        uuid patient_id FK
        text type
        text title
        text file_url
        timestamptz recorded_at
    }
    payments {
        uuid id PK
        uuid patient_id FK
        uuid order_id FK
        uuid appointment_id FK
        text provider
        text provider_payment_id UK
        bigint amount_paise
        bigint fee_paise
        text status
        text method
    }
    refunds {
        uuid id PK
        uuid payment_id FK
        bigint amount_paise
        text status
        text provider_refund_id
    }
    notifications {
        uuid id PK
        uuid user_id FK
        text channel
        text template
        jsonb payload
        text status
        timestamptz sent_at
        timestamptz read_at
    }
    consents {
        uuid id PK
        uuid user_id FK
        text purpose
        text version
        timestamptz granted_at
        timestamptz revoked_at
    }
    suppliers {
        uuid id PK
        text name
        text gstin
        text licence_no
    }
    purchase_orders {
        uuid id PK
        uuid supplier_id FK
        text status
        bigint total_paise
    }
    invoices {
        uuid id PK
        text invoice_number UK
        uuid order_id FK
        uuid appointment_id FK
        bigint total_paise
        jsonb gst_breakup
    }
    coupons {
        uuid id PK
        text code UK
        text discount_type
        bigint discount_value
        boolean single_use
    }
    delivery_assignments {
        uuid id PK
        uuid order_id FK,UK
        text courier_name
        text delivery_otp_hash
        bigint cod_collected_paise
        uuid collected_by FK
    }
    audit_logs {
        uuid id PK
        uuid actor_user_id FK
        text action
        text entity
        uuid entity_id
        jsonb before
        jsonb after
        timestamptz created_at
    }
```

## Standalone / config tables (no FK relationships)

- `clinics` — one row: name, legal_name, gstin, logo_url
- `app_settings` — key PK, value jsonb (feature flags, consultation_online_payment_enabled, payment_hold_minutes, reservation TTL)
- `otp_challenges` — phone, channel, code_hash, attempts, expires_at, consumed_at
- `medicine_categories` — name, sort_order
- `content_posts` — Feed: type, title, body, media_url, youtube_id, published_at
- `notification_templates` — code, channel, body, provider_template_id
- `idempotency_keys` — key UK, user_id, request_hash, response jsonb, created_at
- `device_tokens` — user_id FK, platform, fcm_token

## Key constraints

1. Slot locking: `UNIQUE (doctor_id, slot_start) WHERE status IN ('booked','confirmed','checked_in')` on appointments.
2. Stock: `CHECK (quantity_on_hand >= 0 AND quantity_reserved >= 0 AND quantity_reserved <= quantity_on_hand)` on inventory_batches (Grade A/B hard; Grade C backorder handled at order level, not negative stock).
3. `payments.provider_payment_id` unique; refunds total <= captured amount (trigger/app check + reconciliation).
4. `medicine_orders.order_number` unique; `users.phone` unique.
5. Audit logs append-only: no UPDATE/DELETE grants.
6. RLS on every table; patient-owns-rows, doctor-own-appointments, staff by role permissions.

## Local SQLite snapshot (outage fallback)

Operational core only: appointments, patients, doctors, doctor_schedules, medicine_orders, order_items, prescriptions (index), inventory availability, audit_logs (2-day retention). `sync_meta` table: last_synced_at, source_snapshot_at, row counts, checksum. Viewer banner: "Data as of <timestamp> IST".

Hardened v0.3: also outbox_events, abuse_events, export_jobs, stock_adjustments (server-only / platform tables, no patient FK relationships). RLS matrix + constraints in DB draft §17-20.
