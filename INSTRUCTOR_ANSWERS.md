# Instructor Answers — Activity 3.4

This is the facilitator's key for the Ledgerline fallback lab. Do not share with students until the close-out discussion.

## Expected Planner decomposition

A competent planner should return **4 near-disjoint sub-tasks**:

| # | Sub-task | Files touched | Worker brief summary |
|---|---|---|---|
| 1 | Validation middleware | `src/middleware/validateExpense.js` (new), `src/routes/expenses.js` (wire into POST) | Enforce amount > 0 number, category ∈ fixed list, date ISO-8601. Reject invalid with 400 + error body. |
| 2 | CSV export route | `src/routes/export.js` (new), `src/app.js` (one `app.use` line) | Add `GET /expenses/export` that streams all expenses as CSV with a header row. |
| 3 | Request logging middleware | `src/middleware/requestLogger.js` (new), `src/app.js` (one `app.use` line) | One log line per request: method, path, status, duration ms. |
| 4 | API docs | `docs/API.md` (new) | Document every endpoint including the new `/expenses/export`. |

**The only shared file is `src/app.js`** (tasks 2 and 3 each append a distinct `app.use(...)` line). That's the natural merge surface.

### Acceptable variants

- Merging tasks 1+2 if a student argues validation and export are tightly coupled — push back; they are not.
- Splitting docs into per-endpoint files — fine, if consistent.
- A 3-way split where validation + logging go to the same worker — acceptable if the student can defend it; note it cuts the parallelism benefit.

### Push back if

- The planner proposes a **sequential** plan ("first do validation, then export, then…") — that's not parallel and defeats the lab.
- The planner claims the workflow "isn't parallelizable" — it clearly is. Something is wrong with the brief.
- Two sub-tasks both claim ownership of `src/routes/expenses.js` heavy logic — re-prompt for disjoint touches.

## Expected Verifier findings (the 4 planted trip hazards)

The repo deliberately lacks shared infrastructure, so parallel workers will each invent their own. A strong verifier catches at least 2 of these:

1. **Logger divergence.** Tasks 2 and 3 both need logging. There is no `src/logger.js`. Each worker will import `console` directly or invent a local helper — expect different names (`log`, `logger`), different formats (string vs. JSON), different severities.
2. **Error-shape divergence.** Validation (task 1) returns some `{ error: ... }` shape; the CSV route (task 2) will invent its own for, e.g., empty dataset. The shapes will not match.
3. **`src/app.js` merge hazard.** Both tasks 2 and 3 edit `src/app.js`. Risk: duplicate imports, or `app.use(requestLogger)` placed *after* route registration so it never fires on requests to those routes.
4. **Docs drift.** Task 4 writes `docs/API.md` without coordinating with tasks 1 and 2 — the documented validation rules or CSV column order will not match what was actually shipped.

## Common failure modes

- **Workers dispatched sequentially.** Student sends one `Task` call, waits for it, sends the next. They ran a serial workflow with extra steps. Have them re-do with all calls in one message.
- **Verifier prompt too narrow.** A verifier asked only for "bugs" will miss style/consistency issues. The prompt should explicitly include "cross-worker conflicts", "duplicate logic", "inconsistent style".
- **Student skips the personal diff pass.** Treat this as a failed lab even if the verifier said "clean". The buck stops with the human.
- **Workers collide on `src/app.js`.** Two workers each `app.use(...)` with re-declared imports. Verifier should flag it; student should resolve with a single targeted edit.

## Grading rubric

A student passes the lab if:

- [ ] Planner returned a 3–4 way decomposition with genuinely independent sub-tasks.
- [ ] All Worker `Task` calls were dispatched **in a single message** (parallel, not sequential).
- [ ] Verifier was run against the combined `git diff`.
- [ ] Verifier caught **≥2** of the 4 cross-worker issues above.
- [ ] Student personally read every changed file before declaring the lab shipped.
- [ ] One metric captured (elapsed time, subagent count, or issues caught).

## Reset between cohorts

```bash
git restore .
git clean -fd
rm -rf node_modules
```
