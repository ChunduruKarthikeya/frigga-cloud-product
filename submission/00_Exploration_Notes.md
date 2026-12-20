# Code0 Hands-On Exploration Checklist (`nestjs/nest`)

**Repository:** `https://github.com/nestjs/nest` (local path: `c:\Frigga Cloud 1\explored-repo\nest`)
**Target Time:** 20–25 minutes total (~4–5 min per tool)

Open `c:\Frigga Cloud 1\explored-repo\nest` in VS Code, click the **CodeZero** icon in the Activity Bar, sign in with your Frigga account, and walk through these 5 concrete tasks. Note 2–3 quick bullets for each (what worked well, what felt clunky/broken, and what you checked directly in code/git).

---

## Task 1 — Git Tree & Inline Blame (4 min)
- **What to do:** Open **Git Tree** in the CodeZero strip. Inspect the recent commits (`f91d8be` Fastify middleware fix, `ff26038` testing adapter type inference, `e7cd2e7` gRPC unary stream fix). Open `packages/core/nest-factory.ts` and toggle **Inline Blame** (`Ctrl+Shift+P` → `code0: Toggle Inline Blame`).
- **What to check / verify:** Compare commit hashes, authors, and changed files against VS Code's native Git / `git log`.
- **Your raw notes (Worked well / Friction):**
  - 

---

## Task 2 — Files Pane & Repository Index (4 min)
- **What to do:** Check the **Files** pane in the CodeZero sidebar. Observe whether `nest` shows as `open here` + `indexed` (or needs indexing / GitHub org connection). Expand `packages/core`, `packages/common`, and `sample/01-cats-app`.
- **What to check / verify:** Note indexing speed, status clarity, and whether `node_modules` / `sample/` / `integration/` create noise.
- **Your raw notes (Worked well / Friction):**
  - 

---

## Task 3 — Functions (Feature Flow Tracing) (5 min)
- **What to do:** Click **Functions** in the CodeZero strip. Check what features/entry points Code0 extracts for `nestjs/nest` (e.g., whether it finds HTTP routes in `sample/01-cats-app/src/cats/cats.controller.ts` or flags test files/non-HTTP core modules, or errors out). Click a node to jump to `file:line`.
- **What to check / verify:** Open the referenced `file:line` directly in VS Code to confirm if the traced flow (entry → module → service) matches actual source code.
- **Your raw notes (Worked well / Friction):**
  - 

---

## Task 4 — Graph (Dependency Graph) (5 min)
- **What to do:** Click **Graph** in the CodeZero strip. Toggle **Modules** vs. **Files**, slide the **grouping** control, and toggle **third-party** / **data**. Try tracing how `@nestjs/core` depends on `@nestjs/common` or how `platform-fastify` / `platform-express` connect to `core`.
- **What to check / verify:** Open `packages/core/nest-factory.ts` (lines 1–42) to verify whether the graph accurately reflects real imports and how readable/usable the graph is at monorepo scale.
- **Your raw notes (Worked well / Friction):**
  - 

---

## Task 5 — Chat, Tasks, Plan Gate & Session Usage (5 min)
- **What to do:** Open **Chat** (if you have Claude CLI / AI chat enabled) and ask:
  > *"Explain how `NestFactory.create` bootstraps an HTTP adapter and scans modules in this repository, citing exact file paths."*
  Then try switching mode to **Planned** and ask it to propose a small improvement (e.g., adding a unit test or JSDoc clarification) without approving execution — check **Tasks** and **Session Usage** in the sidebar.
  *(If Chat requires `claude` CLI / paid entitlement you don't have, note that exact onboarding/gating experience — that's itself a very valuable PM observation!)*
- **What to check / verify:** Cross-check the cited files against `packages/core/nest-factory.ts` and `package.json` scripts (`npm test` runs `vitest run`).
- **Your raw notes (Worked well / Friction):**
  - 

---

## Quick Overall Impressions
- **Top 2 things Code0 nailed:**
  - 
- **Top 3 biggest friction points / frustrations you hit:**
  - 
- **Any screenshots saved?** (Save them into `c:\Frigga Cloud 1\submission\screenshots\` if you want me to embed them in your final PDF!)
