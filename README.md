# Ledgerline — Part 3 Shared Lab Repo

A tiny Express JSON API for tracking personal expenses. This repo is the **shared target** for every Part 3 activity that needs a codebase to run Claude Code against:

- **Activity 2** — Your First Subagent Call (spawn a researcher here)
- **Activity 3** — The Verifier Pattern (plant a bug here, have a verifier catch it)
- **Activity 4** — Planner + Workers + Verifier (the orchestration lab below)
- **Activity 6** — Headless in 10 (`claude -p` + `jq` against this repo)

> **Why one shared repo:** Claude Code can't be pointed at Stanford data or applications, so don't use your own work codebase for these activities. Use Ledgerline.

The rest of this README covers Activity 4 specifically. For Activities 2, 3, and 6, follow the handouts — just point the tool at this folder.

## Run it

```bash
npm install
npm start          # listens on http://localhost:3000
npm test           # runs the baseline test suite (should pass)
```

Sample requests once it's running:

```bash
curl http://localhost:3000/expenses
curl http://localhost:3000/expenses/e-001
curl http://localhost:3000/summary
curl -X POST http://localhost:3000/expenses \
  -H 'Content-Type: application/json' \
  -d '{"amount": 9.99, "category": "food", "date": "2026-05-10", "note": "snack"}'
```

## Project tour

- `src/server.js` — entry point, `app.listen` only.
- `src/app.js` — composes the Express app and mounts routers.
- `src/routes/expenses.js` — `GET /expenses`, `GET /expenses/:id`, `POST /expenses`.
- `src/routes/summary.js` — `GET /summary` totals + per-category breakdown.
- `src/store/expenseStore.js` — JSON-file-backed CRUD.
- `data/expenses.json` — seed data.
- `tests/expenses.test.js` — supertest baseline coverage.

## Your job (Activity 4)

Paste the prompt below into a **Planner** subagent. Then dispatch the sub-tasks it returns to **Workers in parallel** (all `Task` calls in the same message). When they return, run a **Verifier** subagent against the combined `git diff`.

```text
I want to harden Ledgerline for a small internal launch. Specifically:
(1) add input validation on POST /expenses (amount must be positive number, category from a fixed list, date must be ISO-8601);
(2) add a new GET /expenses/export endpoint that returns all expenses as CSV;
(3) add request logging middleware that writes one line per request with method, path, status, and duration;
(4) write a short `docs/API.md` documenting every current endpoint including the new CSV one.

The existing tests must still pass. Decompose this into independent
sub-tasks that can run in parallel without stepping on each other,
then tell me the plan.
```

## Lab steps

1. **Brief the Planner.** Paste the prompt above. Sanity-check the decomposition: are the sub-tasks actually independent? If task B depends on task A's output, iterate the Planner prompt.
2. **Dispatch Workers in parallel.** For each sub-task, spawn one Worker with a `Task` call. **All `Task` calls must go out in the same message** — if you send them one at a time, they run sequentially and you lose the whole point of the lab.
3. **Run the Verifier.** Spawn a Verifier subagent that runs `git diff`, reads every worker's contribution, and looks for bugs + **cross-worker** issues (conflicts, duplicated logic, inconsistent style, incoherent error shapes).
4. **Read the diffs yourself.** The verifier is a second pair of eyes, not a substitute for yours. Open every changed file.
5. **Capture one metric.** Elapsed time, subagents spawned, or issues the Verifier caught. You'll need it for Activity 7.

## Good run vs. stuck

- Planner returns one sub-task → workflow isn't parallelizable. Rewrite the brief.
- Workers stepped on each other → independence check was weak. Re-prompt the Planner with "identify any shared files and assign them to a single worker."
- Verifier said "no issues" but you spot one → Verifier prompt was too narrow. Expand it.

## Do not open `INSTRUCTOR_ANSWERS.md`

That's the facilitator's key. Peeking defeats the point of the lab.
