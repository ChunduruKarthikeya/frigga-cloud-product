# 4. Three Feature Proposal Documents

This document details our **three highest-impact, highest-feasibility opportunities** from Section 3:
1. **Proposal 1 (Flagship — Expanded into Full PRD in Section 5):** Blast-Radius Plan Preview & Pre-Flight Safety Gate
2. **Proposal 2:** Universal Entry-Point & Test-Aware Feature Extractor (`Functions v2`)
3. **Proposal 3:** Focal Subgraph Explorer, Path Finder & Workspace Scope Profiles (`Graph v2`)

---
---

# Feature Proposal 1: Blast-Radius Plan Preview & Pre-Flight Safety Gate

> **Priority:** P0 (RICE: 96) · **Code0 Surfaces:** `Tasks`, Plan Gate, `Graph`, `Functions`, Coffee Mode  
> **Selected for Full PRD in Section 5**

## 1.1 Problem Statement
Code0's filesystem-enforced **Plan Gate** (`~/.code0/plans`) and **Coffee Mode** already lead the market in structural agent governance. However, when an engineer reviews an AI-generated plan inside `Tasks`, they still approve it **"architecturally blind"**:
- The Plan card lists prose (`Context`, `Decisions`, `Approach`, `Risks`, `Verification`) and shell commands, but **does not visualize which downstream modules, cross-repository consumers, or `Functions` request flows** will be affected by the files the plan intends to modify.
- Before triggering unattended **Coffee Mode**, there is **no automated Git checkpoint** (branch/stash snapshot) tied to the plan ID—leaving developers hesitant to walk away from multi-file refactors out of fear of messy manual rollbacks if verification fails.
- Meanwhile, Code0 *already owns* the exact cross-repo dependency graph and feature flow data needed to solve this—it simply lives in disconnected tabs (`Graph` and `Functions`).

## 1.2 Target Users
- **Senior / Staff Engineers & Tech Leads** reviewing multi-file or cross-repo AI plans before approving writes.
- **Mid-level Developers onboarding onto unfamiliar monorepos** (e.g., `nestjs/nest`) who cannot hold all downstream dependents in memory.
- **Engineering Teams adopting Coffee Mode** for unattended implementation of scoped tickets.

## 1.3 Proposed Solution
Upgrade the **Tasks / Plan Gate** review experience with a unified **Impact & Pre-Flight Safety Panel** that automatically computes and renders:
1. **Interactive Mini Blast-Radius Graph:** Extracts all target files/symbols declared in `~/.code0/plans/<plan>.md`, queries Code0's existing cross-repo index for 1-hop (direct) and 2-hop (transitive) dependents, and renders a compact, clickable subgraph right inside the Plan Gate—color-coded into **Direct Edits**, **Local Dependents**, and **Cross-Repo Consumers**.
2. **Impacted `Functions` Flows & Risk Score:** Lists every traced endpoint/feature flow touching the planned files (e.g., `POST /cats → RolesGuard → CatsService` or `NestFactory.create → NestContainer`) alongside a deterministic **Blast-Radius Tier** (`Low` / `Medium` / `High — Cross-Repo Contract`) and stale-index check.
3. **Pre-Flight Safety Gate & Auto-Checkpoint for Coffee Mode:** Before enabling Coffee Mode (or approving any Medium/High blast-radius plan), Code0 automatically creates a tagged local Git recovery point (`refs/code0/checkpoints/<task-id>`) without polluting remote branches, verifies no unresolved hedging warnings remain, and provides **One-Click Rollback** in the Tasks panel if verification fails or the developer dislikes the result.

## 1.4 User Workflow

```mermaid
flowchart TD
    A["Developer prompts agent in Chat (Planned / Auto mode)"] --> B["Agent writes structured plan to ~/.code0/plans"]
    B --> C["Code0 parses target files & symbols from plan"]
    C --> D["Query Cross-Repo Index + Functions Traces (local/backend)"]
    D --> E["Render Plan Gate: Text Plan + Blast-Radius Mini-Graph + Impacted Flows + Risk Tier"]
    E --> F{"Any unresolved hedging or High cross-repo risk?"}
    F -- "Yes" --> G["Highlight warnings; require explicit decision or scope trim"]
    G --> E
    F -- "No / Acknowledged" --> H["Developer clicks Approve (or Approve + Coffee Mode)"]
    H --> I["Auto-create Git Checkpoint (refs/code0/checkpoints/task-id)"]
    I --> J["Extension unlocks scoped writes & command allowlist"]
    J --> K["Agent executes edits + declared Verification commands"]
    K --> L{"Verification Passed & User Satisfied?"}
    L -- "Yes" --> M["Review clean diff in Git Tree & commit manually"]
    L -- "No" --> N["One-Click Rollback to Pre-Flight Checkpoint"]
```

## 1.5 Expected Benefits
- **Higher Plan Approval Velocity & Trust:** Cuts architectural plan review time by **40–50%** by replacing manual cross-file verification with visual blast-radius proof.
- **2x–3x Higher Coffee Mode Adoption:** Removing rollback anxiety unlocks unattended agent execution on non-trivial tasks.
- **Fewer Cross-Repo Regressions:** Surfaces breaking interface changes across uncloned org repos *before* a single line of code is written.
- **Unmatched Product Differentiation:** Tightly fuses Code0's three signature assets (`Graph` + `Functions` + `Plan Gate`) into a single cohesive workflow.

## 1.6 Technical Considerations & Dependencies
- **Plan File Metadata Schema:** Extend `~/.code0/plans` frontmatter (YAML header) to include machine-readable `target_files[]`, `target_symbols[]`, `target_repos[]`, and `verification_commands[]` so Blast-Radius computation is deterministic (not LLM-guessed).
- **Index Query API:** Requires a lightweight `POST /index/blast-radius` endpoint (or local graph query) returning 1–2 hop dependents and matching `Functions` flow IDs within `<500 ms` p95.
- **Git Checkpoint Mechanics:** Use `git stash create` + `git update-ref refs/code0/checkpoints/<task-id> <sha>` (plumbing commands that capture uncommitted working-tree state without mutating `HEAD`, index, or user stash list).
- **Security Invariant Preserved:** Extension host continues to own write-scope unlocking and checkpoint creation; the LLM agent never gains access to modify or delete checkpoint refs.

---
---

# Feature Proposal 2: Universal Entry-Point & Test-Aware Feature Extractor (`Functions v2`)

> **Priority:** P0 (RICE: 91) · **Code0 Surfaces:** `Functions`, Backend Indexer, `Files`

## 2.1 Problem Statement
Code0's **Functions** view promises to trace how a feature flows from its entry point through modules, services, and data collections with `file:line` proof. However, real-world exploration reveals two severe failure modes:
1. **Test-File False Positives:** Unit and integration test files (`*.test.ts`, `*.spec.ts`, `test/**`, `__tests__/**`) are frequently misclassified as **`ENTRY` ("where requests arrive")**, drowning real production entry points in test noise (especially in well-tested monorepos like `nestjs/nest`, where hundreds of spec files live alongside source modules).
2. **Non-HTTP Repository Fragility:** The current feature extractor assumes HTTP web-service routes/controllers. When a developer opens a non-HTTP codebase—such as a VS Code extension, CLI tool, SDK, event worker, or framework core package (`packages/core` in `nestjs/nest`)—`Functions` either returns nothing or surfaces unhandled `500 Internal Server Error` failures instead of meaningful execution flows.

## 2.2 Target Users
- **Backend, Platform & SDK Engineers** working on libraries, microservices (gRPC/Kafka/RabbitMQ/WebSockets), CLI tools, or IDE extensions.
- **Monorepo Contributors** navigating repos that mix production apps, shared packages, and extensive test suites.

## 2.3 Proposed Solution
Redesign Code0's feature extraction pipeline into a **Multi-Paradigm, Test-Aware Extractor (`Functions v2`)**:
1. **Strict Production vs. Test Classification:** Automatically exclude test files (`*.spec.*`, `*.test.*`, `**/test/**`, `**/__tests__/**`, `integration/**`) from `ENTRY` detection by default, relocating them into an optional **"Show Covering Tests"** overlay toggle so developers can inspect *which tests cover a flow* without polluting the entry column.
2. **Pluggable Multi-Paradigm Entry-Point Detectors:** Expand beyond HTTP routes to detect six entry archetypes, labeled clearly with paradigm badges:
   - `HTTP` (Express, Fastify, NestJS `@Controller`, FastAPI, Spring, Go `net/http`)
   - `RPC / Messaging` (gRPC `@GrpcMethod`, Kafka/RMQ/NATS consumers, WebSocket `@SubscribeMessage`)
   - `Public API / Export` (Barrel exports `index.ts`, `@publicApi` JSDoc tags like `NestFactoryStatic.create`)
   - `CLI / Cron / Job` (Commander/Yargs commands, scheduled tasks, scripts)
   - `IDE / Lifecycle Hook` (VS Code `activate()`, React root routes, framework plugins)
3. **Graceful Non-HTTP Empty State & Custom Entry Pinning:** Never return a raw `500` when zero HTTP routes exist. If auto-detection finds zero standard endpoints, fall back to Public Exports / Lifecycle Entry Points—and allow developers to right-click any exported function in VS Code and select **"Trace Flow from Here in Code0"**.

## 2.4 User Workflow

```mermaid
flowchart LR
    A["Repo Indexed (Monorepo / Service / Library)"] --> B["File Classifier separates Production vs. Test/Fixture files"]
    B --> C["Multi-Paradigm Detector scans AST"]
    C --> D["HTTP Routes"]
    C --> E["gRPC / WS / Queue Consumers"]
    C --> F["Public API Exports / CLI / activate()"]
    D & E & F --> G["Functions Panel with Paradigm Filter Pills + 'Show Tests' Toggle"]
    G --> H["Developer clicks any Flow -> Exact file:line trace"]
    H --> I["Optional: Right-click any symbol -> 'Trace Flow from Here'"]
```

## 2.5 Expected Benefits
- **>80% Reduction in `Functions` False Positives:** Removing test specs from `ENTRY` immediately makes traces trustworthy and scannable.
- **3x Wider Repository Compatibility:** Unlocks `Functions` for SDKs, core frameworks (`nestjs/nest`), event-driven microservices, CLI tools, and VS Code extensions.
- **Zero `500` Crash Experiences on Non-HTTP Repos:** Eliminates one of the sharpest trust-breaking errors during first-time evaluation.
- **Test-Coverage Insight Bonus:** Turning tests into an opt-in overlay helps developers immediately locate which spec files validate a given production flow.

## 2.6 Technical Considerations & Dependencies
- **AST / Tree-Sitter Extractor Rules:** Implement lightweight, declarative detector plugins per paradigm in the backend indexing worker, respecting `.gitignore` and configurable test glob overrides in `.code0/config.json`.
- **Graceful API Contract:** Update the Features backend endpoint to return `{ status: "ok", paradigms_detected: [...], flows: [], fallback_reason?: string }` with HTTP `200` even when `flows` is empty—never raising an unhandled exception on zero-route repos.
- **On-Demand Custom Entry Trace:** Leverage the existing call-graph/import index to compute BFS/DFS flow traces from any user-selected symbol in `<300 ms`.

---
---

# Feature Proposal 3: Focal Subgraph Explorer, Path Finder & Workspace Scope Profiles (`Graph v2`)

> **Priority:** P0 (RICE: 87) · **Code0 Surfaces:** `Graph`, `Files`, VS Code Editor Sync

## 3.1 Problem Statement
Code0's cross-repository **Graph** indexes rich structural relationships across an entire organization, yet becomes practically unusable on large monorepos or multi-repo teams:
- Displaying 400+ nodes and 1,150+ edges in a single force-directed layout creates a dense **"hairball"** with truncated nodes (*"truncated to the most-connected"*), overlapping labels, and high cognitive fatigue.
- In monorepos like `nestjs/nest`, `sample/*` and `integration/*` folders compete visually with `packages/*`, burying core architectural relationships (`@nestjs/core` → `@nestjs/common`, `platform-fastify` → `core`).
- The Graph canvas currently lacks **node/symbol search** (in fact, a `Search commit messages...` toolbar from Git Tree leaks above the Graph controls), and has no way to answer the two most common developer questions: *"What immediately touches the file I'm editing?"* and *"How does Module A reach Module B?"*

## 3.2 Target Users
- **Developers Debugging or Refactoring** inside 100+ file monorepos or 5+ microservice orgs.
- **New Hires Onboarding** who need bite-sized, progressive architectural views rather than an all-at-once galaxy map.
- **Architects / Tech Leads** tracing cross-service or cross-package coupling.

## 3.3 Proposed Solution
Transform `Graph` from a passive global overview into an interactive **Precision Exploration Canvas (`Graph v2`)**:
1. **Focal Node / N-Hop Ego-Graph Mode (Synced with Active Editor):** One-click **"Focus Active File"** button (or double-click any node) isolates only the selected node plus its **1-hop, 2-hop, or 3-hop** upstream callers ("Used By") and downstream dependencies ("Depends On") using a clean hierarchical left-to-right layout instead of a tangled force ball.
2. **Shortest Path Finder (`A → B`):** Dedicated two-box path query (*"From `platform-fastify` → To `core/router`"* ) that highlights the exact shortest import/service-call chains and dims unrelated nodes—showing hoverable evidence (`file:line`) on every solid and dashed (inferred) edge.
3. **Saved Monorepo & Multi-Repo Scope Profiles:** Replace flat repo-only dropdowns with composable **Scope Profiles** (e.g., *NestJS Core Packages: `packages/*`, exclude `*.spec.ts`, `sample/*`, `integration/*`*) stored locally or shared via `.code0/scopes.json`.
4. **Native Graph Search & Toolbar Cleanup:** Remove the leaked Git Tree `Search commit messages...` bar from the Graph view and replace it with an instant fuzzy **Search Nodes / Symbols / Repos** bar with keyboard navigation (`/` to focus, `Esc` to clear).

## 3.4 User Workflow

```mermaid
flowchart TD
    A["Developer opens packages/core/nest-factory.ts in VS Code"] --> B["Clicks 'Focus in Graph' (or opens Graph tab)"]
    B --> C["Graph defaults to 1-Hop Focal Layout (Upstream <- NestFactory -> Downstream)"]
    C --> D{"Developer Exploration Action"}
    D -- "Expand Radius" --> E["Slide Hops: 1 -> 2 -> 3 (progressive disclosure)"]
    D -- "Trace Coupling" --> F["Path Finder: platform-fastify -> nest-factory.ts"]
    D -- "Filter Noise" --> G["Select Scope Profile: 'Core Packages Only' (hides sample/ & tests)"]
    E & F & G --> H["Click any edge/node -> Jump to exact file:line or 'Ask Chat about this Subgraph'"]
```

## 3.5 Expected Benefits
- **Sub-5-Second Dependency Answers:** Cuts time-to-insight on "who depends on this module?" from minutes of manual grep/zooming to a single click.
- **Eliminates Graph Truncation Frustration:** Progressive disclosure (Focal 1–2 hops + Scope Profiles) keeps visible canvases under 15–40 crisp, readable nodes with zero label overlap.
- **Seamless Editor ↔ Graph ↔ Chat Synergy:** Adding *"Ask Chat about this Subgraph"* feeds an exact, minimal architectural context window into Code0 Chat—improving answer accuracy while cutting token spend.

## 3.6 Technical Considerations & Dependencies
- **Client-Side Graph Engine:** Keep global/filtered layouts responsive (`60 fps` pan/zoom) by running **ELK.js / Dagre** hierarchical layout for Focal Subgraphs (<80 nodes) and WebGL/Canvas rendering (e.g., Sigma.js / Cytoscape canvas) for Global Overview mode.
- **Editor Sync via VS Code Extension API:** Subscribe to `vscode.window.onDidChangeActiveTextEditor` (debounced 250ms) to pass active file URI to the Graph webview when "Follow Editor" toggle is enabled.
- **Toolbar State Isolation:** Decouple per-tool header components in the React webview shell so `Git Tree`'s commit search never mounts inside `Graph` or `Functions`.
- **Zero Breaking Backend Changes:** N-hop ego queries and shortest-path BFS can execute instantaneously client-side on the cached org adjacency list (for graphs <5,000 nodes) or via a simple backend graph-traversal query for larger enterprises.
