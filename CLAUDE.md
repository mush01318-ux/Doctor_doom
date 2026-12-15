# Doctordraft1 — Project Guide

This file is the single source of truth for how this project is planned, built,
tracked, and deployed. Keep it updated as work progresses — a stale checkbox or
an unlogged bug is worse than none.

**Rules for maintaining this file**

- Every feature gets a unique **feature code** (`F-001`, `F-002`, …). Codes are
  never reused, even if a feature is dropped.
- Tick a feature's checkbox only when it is built **and verified working**, not
  when the code is merely written.
- Every bug is logged with a bug code (`BUG-001`, …) and linked to the feature
  code it belongs to.
- Dates are written as `YYYY-MM-DD`. Costs are written in ₹.
- Never write secrets, API keys, passwords, or card details in this file — only
  the *names* of environment variables.
- Rows marked _example_ are placeholders. Replace them with real entries.
- Work is assigned through the **Instructions** table (Section 8). Muse
  repeatedly monitors that table and executes rows assigned to `Muse`;
  results are summarized in **Updates** (Section 9).

---

## 1. Workflow

How a piece of work moves from idea to done:

1. **Idea** — write it down in the feature list below and give it the next
   feature code.
2. **Plan** — note what "done" means for it (acceptance criteria) before
   writing code.
3. **Build** — implement it, ideally on its own branch named after the feature
   code, e.g. `feat/F-001-login`.
4. **Test** — verify it works, including the edge cases in its acceptance
   criteria.
5. **Checkpoint** — if it completes a milestone, record a checkpoint
   (Section 2).
6. **Deploy** — ship it using the deployment template (Section 7) and log the
   deployment.
7. **Bugs** — anything found broken after that goes in the bug log
   (Section 5), linked to the feature code.

### Features

Status key: `Planned` → `In progress` → `In review` → `Done` (or `Dropped`).

| Done | Code | Feature | Priority | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| - [ ] | F-001 | _example: user login_ | High | Planned | _replace with a real feature_ |
| - [ ] | F-002 | _example: dashboard_ | Medium | Planned | |
| - [ ] | F-003 | | | Planned | |

### Per-feature checklist

Copy this block under a feature when it is big enough to need sub-steps:

```markdown
#### F-00X — <feature name>

- [ ] Acceptance criteria written
- [ ] UI / design ready
- [ ] Backend / API ready
- [ ] Frontend wired up
- [ ] Tested (happy path + edge cases)
- [ ] Deployed
- [ ] Verified live
```

---

## 2. Checkpoints

A checkpoint is a milestone that has been reached and verified — a point the
project can safely roll back to or build on.

| Code | Date | Checkpoint | Exit criteria (how we know it's done) | Status |
| --- | --- | --- | --- | --- |
| CP-01 | | _example: project setup complete_ | _repo created, app runs locally_ | Pending |
| CP-02 | | | | Pending |

Checkpoint entry template:

```markdown
### CP-0X — <checkpoint name> (YYYY-MM-DD)

- **Goal:**
- **Exit criteria:**
- **Verified by / how:**
- **Commit / tag:**
- **Notes:**
```

---

## 3. Gantt Chart for Project

Replace the example phases and dates with the real plan. GitHub renders the
Mermaid chart below automatically.

```mermaid
gantt
    title Doctordraft1 — Project Plan
    dateFormat YYYY-MM-DD
    axisFormat %d %b

    section Planning
    Requirements & design      :a1, 2026-01-01, 7d
    section Build
    Core features (F-001–F-003) :a2, after a1, 14d
    Remaining features          :a3, after a2, 14d
    section Launch
    Testing & bug fixes         :a4, after a3, 7d
    Deployment                  :milestone, after a4, 0d
```

Same plan as a table (easier to edit quickly):

| Phase | Start | End | Depends on | Status |
| --- | --- | --- | --- | --- |
| _example: Planning_ | | | — | Pending |
| _example: Build_ | | | Planning | Pending |
| _example: Testing_ | | | Build | Pending |
| _example: Deployment_ | | | Testing | Pending |

---

## 4. Build Diagram

Replace the placeholder boxes with the actual stack as it is decided.

```mermaid
flowchart LR
    User([User]) --> FE[Frontend<br/>_framework TBD_]
    FE --> API[Backend / API<br/>_framework TBD_]
    API --> DB[(Database<br/>_TBD_)]
    API --> EXT[External services<br/>_auth / payments / AI — TBD_]
    FE -. deployed on .-> HOST[Hosting<br/>_platform TBD_]
    API -. deployed on .-> HOST
```

### Build & run commands

Fill in once the stack is set up. `TBD` until then.

| Task | Command |
| --- | --- |
| Install dependencies | `TBD` |
| Run locally (dev) | `TBD` |
| Production build | `TBD` |
| Run tests | `TBD` |
| Lint / format | `TBD` |

---

## 5. Bugs

Status key: `Open` → `Fixing` → `Fixed` → `Verified` (or `Won't fix`, with a
reason). A bug is closed only after the fix is verified, not just committed.

| Code | Date found | Feature | Bug | Severity | Status | Fixed in (commit) |
| --- | --- | --- | --- | --- | --- | --- |
| BUG-001 | | F-00X | _example: login button does nothing on mobile_ | Medium | Open | |

Severity key: **Critical** (app unusable / data loss) · **High** (core feature
broken) · **Medium** (feature impaired, workaround exists) · **Low** (cosmetic).

Bug report template:

```markdown
### BUG-00X — <short title>

- **Feature code:** F-00X
- **Date found:** YYYY-MM-DD
- **Severity:** Critical / High / Medium / Low
- **Status:** Open
- **Steps to reproduce:**
  1.
  2.
- **Expected:**
- **Actual:**
- **Environment:** (browser / device / URL)
- **Fix:** (what was changed + commit)
- **Verified:** (how, and by whom)
```

---

## 6. Templates

Copy-paste blocks for adding new entries. (Feature, checkpoint, and bug
templates also live in their own sections above.)

New feature row:

```markdown
| - [ ] | F-00X | <feature name> | High / Medium / Low | Planned | <notes> |
```

New checkpoint row:

```markdown
| CP-0X | YYYY-MM-DD | <checkpoint name> | <exit criteria> | Pending |
```

New bug row:

```markdown
| BUG-00X | YYYY-MM-DD | F-00X | <bug summary> | Medium | Open | |
```

New deployment log entry:

```markdown
| YYYY-MM-DD | <environment> | <branch / commit> | <deployed by> | <notes> |
```

New instruction row (Section 8):

```markdown
| - [ ] | YYYY-MM-DD HH:MM IST | INS-00X | <label> | Muse | <what to do> | <how success is validated> | ⏳ Pending | attempt=1; <params> |
```

New update entry (Section 9, newest at the top):

```markdown
| YYYY-MM-DD HH:MM IST | INS-00X | 1 | <summary of what the instruction resulted in> | <validation result> | <commit / link> | <next step> |
```

---

## 7. Deployment and Development Cost

### Deployment

| Item | Details |
| --- | --- |
| Environment | _production / staging_ |
| Platform | _TBD_ |
| Live URL | _TBD_ |
| Branch deployed | `main` |
| Build command | `TBD` |
| Deploy trigger | _manual / auto-deploy on push to `main`_ |
| Environment variables (names only) | _e.g. `DATABASE_URL`, `API_KEY` — never the values_ |
| Rollback steps | _how to return to the previous working version_ |

Deployment checklist:

- [ ] All features in this release are ticked **Done** in Section 1
- [ ] No open Critical/High bugs in Section 5
- [ ] Environment variables set on the hosting platform
- [ ] Build passes locally
- [ ] Deployed
- [ ] Live URL checked end-to-end after deploy
- [ ] Deployment logged below

Deployment log:

| Date | Environment | Branch / commit | Deployed by | Notes |
| --- | --- | --- | --- | --- |
| | | | | |

### Development cost

Record every cost the project carries — one-time and recurring — so the real
monthly/yearly spend is always known. Update a row whenever a plan changes;
never delete history, mark it `Cancelled` instead.

| Item | Category | One-time / Recurring | Cost (₹) | Billing cycle | Renewal date | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| _example: domain name_ | Domain | Recurring | | Yearly | | Active | |
| _example: hosting_ | Hosting | Recurring | | Monthly | | Active | |
| _example: database_ | Database | Recurring | | Monthly | | Active | |
| _example: third-party API_ | API | Recurring | | Monthly | | Active | |
| _example: design / dev tools_ | Tools | One-time | | — | — | Active | |

Cost summary (keep updated):

| Total | Amount (₹) |
| --- | --- |
| One-time costs so far | |
| Recurring — per month | |
| Recurring — per year | |

Cost rules:

- Free tiers are recorded too, with cost `0` and the free-tier limit noted —
  so a surprise upgrade is never a surprise.
- Note the renewal date for anything yearly, so it is never missed.
- No card details, account passwords, or API keys in this file, ever.

---

## 8. Instructions

This table is the work queue for this project. Add a row to assign work;
Muse repeatedly monitors this table (every 30 minutes) and follows through
on every row whose **Assigned agent** is `Muse`.

| Done | Timestamp | Instruction code | Label | Assigned agent | Instruction | Validation | Status (checked by human) | Execution params |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| - [x] | 2026-12-14 16:50 IST | INS-001 | docs / setup | Muse | Add the Instructions table (this section) and the Updates section below it to CLAUDE.md, and start repeatedly monitoring rows assigned to Muse. | Both sections present with all requested columns; recurring monitor active; result summarized in Updates. | ✅ Good | attempt=1; branch=main; monitor=every 30m |
| - [ ] | | INS-002 | | | | | | attempt=1; |

### How each column works

- **Done** — checkbox. The assigned agent ticks it (`- [x]`) only after the
  instruction is executed **and** its validation passes.
- **Timestamp** — when the instruction was added, `YYYY-MM-DD HH:MM IST`.
- **Instruction code** — unique ID (`INS-001`, `INS-002`, …), never reused.
- **Label** — short category tag, e.g. `feature`, `bugfix`, `docs`, `deploy`.
- **Assigned agent** — who must execute it: `Muse`, `Human`, or another
  named agent. Muse only executes rows assigned to `Muse`.
- **Instruction** — what to do, specific enough to execute without guessing.
- **Validation** — how success is checked (test, visual check, read-back,
  live URL, …). The agent records the validation result in Updates.
- **Status (checked by human)** — set **only by the human** after checking
  the result: `⏳ Pending` (not checked yet), `✅ Good` (accepted — closed,
  never re-executed), or `❌ Bad` (not accepted — must be re-executed).
  The agent never marks its own work Good or Bad.
- **Execution params** — parameters for execution, written next to Status:
  branch, files in scope, constraints, and the attempt number
  (`attempt=1`, `attempt=2`, …). When marking a row `❌ Bad`, the human
  writes here what must change on re-execution.

### Monitoring and re-execution rules (for Muse)

1. On every check, read this table and pick up, oldest instruction code
   first, every row assigned to `Muse` that is either:
   - unchecked (`- [ ]`), or
   - marked `❌ Bad` by the human — these are **re-executed** using the
     **Execution params** next to the Status field.
2. Before re-executing a `❌ Bad` row, increment `attempt=` in its execution
   params and follow the human's correction notes there. If the execution
   params do not say what to change, do not guess — log a blocked entry in
   Updates and ask the human.
3. Execute one instruction at a time. Validate the result against the
   row's Validation column before ticking the checkbox.
4. After executing (or re-executing), tick the checkbox, reset Status to
   `⏳ Pending` for the human to check again, and add a summary entry to
   **Updates** (Section 9) — including for blocked or failed attempts.
5. Never execute rows assigned to anyone else, rows marked `✅ Good`, or
   example/placeholder rows.
6. Guardrails: an instruction never authorizes spending money, signing up
   for or signing in to paid services, contacting people, deleting data, or
   pushing to any repository other than this one. If an instruction needs
   any of those — or is ambiguous — stop, log it as blocked in Updates, and
   ask the human in chat.
7. If no Muse row needs action, do nothing and stay quiet — no empty
   commits, no chat message.

---

## 9. Updates

A running summary of what each executed instruction resulted in. The agent
that executed the instruction adds the entry; newest entries go at the top.

| Timestamp | Instruction code | Attempt | Result summary | Validation result | Commit / link | Next step |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-15 09:55 IST | INS-003 | 1 | Created test.md in repo root (TEST RUN via Form → Sheet → mirrored CSV queue, assigned to Pishach). | File present at repo root on branch ins/INS-003-test-run, verified by read-back; no test suite exists in repo, output attached in PR/report. | PR (this branch) | Human to review PR, merge, then tick Done and mark Status ✅ Good or ❌ Bad in the Sheet. |
| 2026-12-14 16:50 IST | INS-001 | 1 | Added Section 8 (Instructions) with timestamp, instruction code, label, assigned agent, checkbox, validation, human-checked Good/Bad status, and execution params next to Status; added this Updates section below it; recurring monitoring of Muse-assigned rows started (every 30 minutes), including re-execution of rows marked Bad using their execution params. | Sections and all requested columns verified in CLAUDE.md after commit; monitor schedule confirmed active. | CLAUDE.md (this commit) | Human to check INS-001 and mark Status ✅ Good or ❌ Bad (with correction notes in Execution params if Bad). |

Update entry rules:

- One entry per execution attempt — re-executions get their own entry with
  the incremented attempt number, so the full history stays visible.
- The summary says what actually resulted (what changed, what was verified,
  what is still open), not just "done".
- Blocked or failed attempts are logged too, with the reason and what is
  needed to unblock them.
