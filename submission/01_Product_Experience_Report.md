# 1. Product Experience Report — CodeZero AI IDE (`frigga.code0`)

**Candidate:** Chunduru Venkata Udaya Karthikeya  
**Target Role:** Product Management Intern — Frigga Cloud  
**Product Evaluated:** CodeZero AI IDE / Code0 (`frigga.code0`, VS Code Marketplace)  
**Public GitHub Repository Explored:** [`nestjs/nest`](https://github.com/nestjs/nest) (TypeScript monorepo, v12.7.2+, `master` branch at commit `f91d8be`)  
**Environment:** Windows 11 · VS Code `1.149.0` · Git `2.47.1` · Node.js `v24.13.1`

---

## 1.1 Executive Summary

**CodeZero AI IDE (Code0)** takes a distinctly opinionated—and genuinely differentiated—stance in a crowded AI coding assistant market. Rather than competing as yet another inline autocomplete or chat-wrapper extension, Code0 positions itself as an **AI-native engineering context and governance plane inside VS Code**: combining a unified **multi-repository code index**, a visual **Git Tree**, **Functions** (end-to-end feature flow tracing), a cross-repo **Dependency Graph**, team-shared **Tasks**, and a filesystem-enforced **Plan Gate** that wraps an existing local coding agent (`claude` CLI).

Exploring Code0 against **`nestjs/nest`**—a mature, real-world TypeScript monorepo containing 10 core framework packages (`packages/common`, `packages/core`, `packages/microservices`, `packages/platform-fastify`, `packages/platform-express`, `packages/testing`, `packages/websockets`, etc.) alongside 30+ sample applications (`sample/*`) and integration test suites (`integration/*`)—revealed both **strong architectural conviction** and **high-leverage usability gaps** across onboarding, visual scalability, non-HTTP feature extraction, and plan-approval transparency.

| Dimension | Rating (1–5) | Summary Assessment |
|---|:---:|---|
| **Core Product Vision & Differentiation** | **4.6 / 5** | Cross-repo context + enforced Plan Gate + Coffee Mode is a sharp, defensible wedge for engineering teams. |
| **Git Tree & Multi-Repo Files Pane** | **4.2 / 5** | Clean visual commit graph, inline blame, and `local` vs. `cloud` indexed file browsing inside one sidebar. |
| **Agent Governance (Plan Gate & Modes)** | **4.3 / 5** | Enforcing write-scope outside the repo (`~/.code0/plans`) and strict command allowlists builds real trust. |
| **Dependency Graph Usability at Scale** | **2.7 / 5** | Rich cross-repo data, but suffers from hairball visual overload (400+ nodes), label collisions, and missing focal/path filtering. |
| **Functions (Feature Flow Tracing)** | **2.5 / 5** | Strong concept (`file:line` proof per node), but noisy test-file misclassification as `ENTRY` and brittle handling of non-HTTP repos/packages. |
| **Onboarding & First-Run Experience** | **2.4 / 5** | High activation cliff: strict VS Code-only support, Frigga entitlement wall after sign-in, and separate `claude` CLI setup requirement. |

---

## 1.2 Repository Selected for Exploration: Why `nestjs/nest`?

- **Repository URL:** `https://github.com/nestjs/nest`
- **Scale & Structure:** 10 publishable monorepo packages under `packages/*`, 30+ real NestJS sample apps under `sample/*` (REST, GraphQL, gRPC, WebSockets, TypeORM, Mongoose), and end-to-end tests under `integration/*`.
- **Why this repo is an ideal stress test for Code0:**
  1. **Rich internal dependency graph:** `@nestjs/core` depends on `@nestjs/common`, while adapters (`platform-express`, `platform-fastify`, `platform-ws`, `platform-socket.io`) and `testing` depend on both `core` and `common`.
  2. **Mixed paradigms (framework + HTTP apps):** Core packages are non-HTTP framework libraries (DI container, scanner, metadata reflection), whereas `sample/01-cats-app` defines standard NestJS HTTP controllers (`@Controller('cats')`), guards, pipes, and services—stress-testing Code0's `Functions` extractor on both supported and edge-case patterns.
  3. **Active, clean Git history:** Conventional commits (`fix(fastify)`, `feat(testing)`, `fix(microservices)`, `chore(release)`) with focused diffs ideal for evaluating `Git Tree`, inline blame, and workflow understanding.

---

## 1.3 Product Architecture Walkthrough (What Code0 Offers Today)

Code0 organizes its VS Code Activity Bar sidebar into **five primary tools** on a top strip plus **two persistent context panes**:

1. **Git Tree:** Visual branch/commit graph, staging, commit/fetch/pull/push/merge/rebase/stash, commit message search, file/line history, and editor inline blame (`code0: Toggle Inline Blame`).
2. **Chat:** Multi-session AI coding assistant operating across the open local repo and the organization's indexed repositories, supporting three execution modes: **Auto** (small edits ask per change; larger edits require plan), **Planned** (every change requires upfront plan approval), and **Normal** (confirm every edit, no plan).
3. **Functions:** Feature-level request flow tracer showing `ENTRY` → `GOES THROUGH` → services/collections/external repos, anchored to exact `file:line` locations.
4. **Tasks:** Organization-shared work items showing active plans (`Context`, `Decisions`, `Approach`, `Risks`, `Verification`), allowed shell commands, hedging-phrase warnings, and **Coffee Mode** (unattended execution after plan approval).
5. **Graph:** Cross-repository dependency graph toggling between `Modules` and `Files`, a folder-to-file `grouping` slider, repository filter dropdown, and `third-party` / `data` toggles, with solid edges (imports) and dashed edges (inferred service calls).
6. **Files Pane:** Lists all repositories known to the index—marking the active workspace as `open here` (live working tree with uncommitted edits, labeled `local`) and uncloned org repos as `indexed` (read-only `cloud` files openable directly in VS Code, with a `Locate` before `Clone` workflow).
7. **Session Usage Pane:** Daily token consumption bar chart with `7d` / `30d` / `90d` range toggles.

---

## 1.4 What Works Exceptionally Well (Product Strengths)

1. **Structural Safety via the Plan Gate (Not Prompt-Only Guardrails):**  
   Code0's best architectural decision is making safety an *extension-enforced invariant* rather than an LLM instruction. Before user approval, the agent can only write plans to `~/.code0/plans` (outside any Git repo). Upon approval, Code0 unlocks write permissions strictly for named repositories and exact declared commands (so approving `npm test` permits `npm test`—not `npm test && rm -rf /`), and never offers "Allow Always" for irreversible actions like `git push` or opening PRs.
2. **Hedging Detection Before Plan Approval:**  
   Surfacing explicit pre-approval warnings such as *"Worth checking before you approve: The plan contains unresolved decisions (1 hedging phrase found)"* directly combats the #1 failure mode of AI coding agents: silent guesswork during implementation.
3. **"Read Before You Clone" Multi-Repo Files Pane:**  
   Allowing developers to expand indexed cloud repositories, read files at their last indexed commit, and offering **Locate** before **Clone** prevents duplicate local checkouts and eliminates constant browser tab-switching to GitHub.
4. **All-in-One Visual Git Tree + Inline Blame:**  
   Consolidating commit graph navigation, branch drag-to-merge hints, diff inspection, and inline blame alongside AI tools reduces context switching for developers onboarding onto unfamiliar repos like `nestjs/nest`.
5. **Coffee Mode with Bounded Blast Radius:**  
   Decoupling human decision-making (approve plan + answer open questions) from mechanical execution (run edits + declared verification commands, while strictly prohibiting commits/pushes/publishes) hits a realistic sweet spot for developer autonomy.

---

## 1.5 Where Friction Occurs (Key Pain Points Identified)

1. **High Onboarding & Activation Cliff:**  
   Code0 requires VS Code 1.90+ (excluding popular VS Code forks like Cursor/Windsurf), a Frigga account with explicit CodeZero access (*"Without it, sign-in succeeds and then nothing else can"*), and a separately installed/authenticated `claude` CLI binary on `PATH` for agent turns. There is no built-in "Readiness Doctor" or instant local-only sandbox mode for first-time evaluators.
2. **Plan Approval Happens "Blind" to Architectural Blast Radius:**  
   Despite Code0 possessing both a rich **Dependency Graph** and **Functions** flow traces, the **Plan Gate** inside `Tasks` renders plans purely as text cards plus a command list. Reviewers cannot visually inspect *which downstream modules, repositories, or API endpoints* a proposed plan will impact—nor can they create an automatic one-click rollback checkpoint before engaging **Coffee Mode**.
3. **Functions Extractor Noise & Non-HTTP Fragility:**  
   In monorepos and library/extension repositories:
   - Unit test files (`*.test.ts` / `*.spec.ts`) can be misclassified as **`ENTRY` ("where requests arrive")**, polluting the signal of real production entry points.
   - Non-HTTP codebases or framework core packages (like `packages/core` in `nestjs/nest` or VS Code extensions without HTTP controllers) lack HTTP route surfaces, leading to confusing empty states or unhandled server errors rather than graceful fallback to public API exports, DI roots, or CLI/event entry points.
4. **Graph View Visual Overload ("Hairball Effect") & Toolbar Leakage:**  
   At monorepo or multi-repo scale (~400 nodes, 1,150+ edges), the force-directed graph truncates nodes (*"truncated to the most-connected"*), suffers overlapping labels, lacks a **focal-node N-hop isolation view** or **module-to-module path finder**, and exposes a mismatched `Search commit messages...` search bar at the top of the Graph canvas instead of symbol/module search.
5. **Monorepo Scope Noise (`packages/` vs. `sample/` vs. `integration/`):**  
   In `nestjs/nest`, treating `sample/*` and `integration/*` identically to `packages/*` inflates node counts and blurs core architectural boundaries. Developers need saved workspace scope profiles (e.g., *Core Packages Only*).
6. **Limited Session & Cost Observability:**  
   The `Session Usage` chart shows raw aggregate tokens (`7d`/`30d`/`90d`) without estimated dollar spend, cost per task/plan, or token efficiency metrics; meanwhile, `Chat` session titles truncate aggressively (`"The actual f..."`, `"New session"`), making it hard to resume past investigations.
7. **Flat Team Task Management & Missing Index Drift Signals:**  
   Team tasks lack filtering by status/repo/assignee or direct PR links, and `cloud` indexed files (`indexed · 7h ago`) do not warn when remote `origin/master` has diverged significantly since the last index snapshot.

> **Verification Note (Before Final Submission):** Open `c:\Frigga Cloud 1\explored-repo\nest` in VS Code with Code0 signed in, and optionally drop 2–3 live screenshots from your own VS Code window into `submission/screenshots/` to reinforce Section 1.5 with your exact local view.
