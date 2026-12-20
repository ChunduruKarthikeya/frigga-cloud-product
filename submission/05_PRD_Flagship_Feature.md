# 5. Product Requirements Document (PRD): Blast-Radius Plan Preview & Pre-Flight Safety Gate

| Metadata | Details |
|---|---|
| **Feature Name** | Blast-Radius Plan Preview & Pre-Flight Safety Gate |
| **Product** | CodeZero AI IDE (`frigga.code0` — VS Code Extension & Code0 Backend Index) |
| **Author** | Chunduru Venkata Udaya Karthikeya (PM Intern Candidate) |
| **Status** | Proposed — Q1 P0 Flagship Initiative (RICE Score: 96) |
| **Target Surfaces** | `Tasks` (Plan Gate), `Graph` (Mini Subgraph), `Functions` (Flow Impact), Coffee Mode, Extension Host Git Plumbing |

---

## 5.1 Problem Statement & Objectives

### Problem Statement
CodeZero's signature architectural moat is the combination of (1) a **cross-repository code index** (`Graph` + `Functions`), (2) an **extension-enforced Plan Gate** (`~/.code0/plans` + exact command allowlist), and (3) **Coffee Mode** for unattended execution after approval.

Today, however, these capabilities operate in **isolated silos**:
- When reviewing an AI-generated plan in `Tasks`, developers only see prose sections (`Context`, `Decisions`, `Approach`, `Risks`, `Verification`), hedging warnings, and shell commands. They have **no immediate visual visibility** into *which local modules, uncloned organization repositories, or `Functions` request flows* depend on the files the plan will modify.
- Before handing off execution to **Coffee Mode**, Code0 creates **no automatic, non-destructive Git rollback checkpoint**. If an unattended run touches 8 files and fails verification—or introduces subtle regressions—the developer must manually untangle uncommitted edits from their prior working tree state.

This creates a high-friction **trust gap**: senior engineers spend excessive time manually verifying plan impact before clicking Approve, and hesitant developers avoid Coffee Mode on multi-file tasks.

### Objectives (Goals)
1. **Eliminate Blind Plan Approval:** Automatically surface a deterministic, interactive **1–2 hop Blast-Radius Subgraph**, **Impacted `Functions` Flows**, and a **Risk Tier (`Low` / `Medium` / `High`)** directly inside the Plan Gate before code is written.
2. **Make Coffee Mode Reversibly Safe:** Introduce an extension-enforced **Pre-Flight Safety Gate** that snapshots exact pre-run working tree state into a private Git checkpoint ref (`refs/code0/checkpoints/<task-id>`) and offers **One-Click Rollback** post-run.
3. **Preserve Code0's Local-First & Security Invariants:** Keep source files local, never let the LLM agent forge or bypass blast-radius checks or checkpoints, and never auto-commit or auto-push.

### Non-Goals (Out of Scope for v1)
- Automatically editing or opening PRs in *uncloned* downstream cross-repo consumers (v1 surfaces cross-repo consumers as read-only awareness & compatibility alerts).
- Replacing the full-screen `Graph` tab (v1 embeds a focused mini-subgraph with a one-click *"Open Full Graph"* link).
- Automated semantic runtime/load testing in CI (v1 runs only the exact local verification commands declared in the approved plan).

---

## 5.2 Target Personas & User Stories

### Persona 1: Aarav — Senior Backend / Platform Engineer ("The Gatekeeper")
- **Context:** Maintains a multi-package TypeScript monorepo (`nestjs/nest`-style) plus 6 downstream microservices indexed in Frigga Cloud. Uses Code0 in **Planned** mode.
- **Pain:** Reviewing AI plans takes 10–15 minutes of manual "Find All References" across repos to verify no downstream API contract breaks.

### Persona 2: Priya — Product Engineer Onboarding onto an Unfamiliar Repo ("The Builder")
- **Context:** Joined 3 weeks ago; relies on Code0 `Chat` and `Functions` to ship bug fixes safely without deep tribal knowledge.
- **Pain:** Afraid to use **Coffee Mode** because she cannot easily tell what a refactor affects or cleanly undo an unattended edit run if tests fail.

### Persona 3: Marcus — Engineering Team Lead ("The Reviewer")
- **Context:** Reviews shared team plans in Code0's `Tasks` pane before teammates execute complex refactors.
- **Pain:** Plain-text plans hide transitive coupling; needs an instant risk summary and audit trail proving the agent stayed strictly within approved scope.

### Core User Stories

| ID | Persona | User Story | Priority |
|---|---|---|---|
| **US-1** | Aarav | As a senior engineer reviewing a plan in `Tasks`, I want to see a visual 1–2 hop Blast-Radius graph of all local and cross-repo dependents of the planned files so I can spot breaking contract risks in seconds. | P0 |
| **US-2** | Aarav | As a plan reviewer, I want to see which `Functions` request/API flows traverse the planned files—with clickable `file:line` jumps—so I know which end-to-end product behaviors need verification. | P0 |
| **US-3** | Aarav | As a reviewer seeing a High-Risk cross-repo consumer, I want to trim specific files out of the plan scope ("Trim Scope") or explicitly acknowledge compatibility before approving. | P0 |
| **US-4** | Priya | As a developer launching Coffee Mode, I want Code0 to automatically capture a non-destructive Git recovery checkpoint of my current working tree so I can step away confidently. | P0 |
| **US-5** | Priya | As a developer returning to a failed verification check after Coffee Mode, I want a One-Click Rollback button that restores my exact pre-run working tree (including my prior unstaged edits) without touching my Git stash or branch history. | P0 |
| **US-6** | Marcus | As a team lead auditing completed runs, I want a post-execution summary comparing *Planned vs. Actual* files touched and verification command outcomes so I can verify 100% Plan Gate compliance. | P1 |

---

## 5.3 Functional & Non-Functional Requirements

### Functional Requirements (FR)

#### A. Deterministic Plan Manifest Parsing
- **FR-1.1:** Plans written to `~/.code0/plans/<slug>.md` MUST include a lightweight machine-readable YAML frontmatter block generated by the agent tool (`target_repos`, `target_files`, `target_symbols`, `verification_commands`).
- **FR-1.2:** If a legacy plan lacks frontmatter, the Extension Host MUST fall back to regex/AST extraction of file paths cited in the Markdown plan and flag `"Partial Blast Radius (inferred from text)"`.

#### B. Blast-Radius Computation & Risk Tiering
- **FR-2.1:** Upon opening a plan in `Tasks`, Code0 computes a deterministic **Blast-Radius Payload** combining:
  - **Direct Edits:** Exact files/symbols targeted by the plan.
  - **Local Dependents (1-hop & 2-hop):** Upstream callers/importers within the open repository.
  - **Cross-Repo Consumers:** Indexed files in other org repositories importing or calling the target symbols/routes (marked `cloud` / read-only).
  - **Impacted `Functions` Flows:** All traced feature flows intersecting `target_files` (filtering out test files by default).
- **FR-2.2:** Assign a deterministic **Blast-Radius Risk Tier**:
  - **Low (Green):** ≤3 local files edited, ≤5 local dependents, 0 cross-repo consumers.
  - **Medium (Amber):** 4–10 local files edited, OR 6–20 local dependents, OR 1–2 cross-repo consumers.
  - **High (Red):** >10 local files edited, OR ≥3 cross-repo consumers, OR modifies public auth/migration/entry-point files, OR cross-repo cloud index is stale (>24h / >10 commits behind).
- **FR-2.3:** Clicking any node in the mini Blast-Radius graph MUST open the corresponding `local` or `cloud` file directly at the exact `file:line` anchor in VS Code.

#### C. Pre-Flight Safety Gate & Git Checkpoint
- **FR-3.1:** Clicking **`Approve + Coffee Mode`** (or approving any **High Risk** plan) opens the **Pre-Flight Safety Gate Modal** displaying 4 mandatory checks:
  1. Write Scope Lock (exact repos & file count)
  2. Exact Verification Command Allowlist (highlighting blocked irreversible actions)
  3. Cross-Repo & Hedging Warning Acknowledgment (checkbox required if High Risk or unresolved hedging phrases > 0)
  4. Automatic Git Recovery Checkpoint target ref
- **FR-3.2:** Immediately prior to unlocking write permissions, the Extension Host creates a non-destructive Git checkpoint using plumbing commands (`git stash create` → `git update-ref refs/code0/checkpoints/<task-id>-<timestamp> <tree-sha>`)—capturing `HEAD` + staged + unstaged local changes without mutating `HEAD`, user stash stack, or remotes.
- **FR-3.3:** If the working tree is clean, record `HEAD` SHA directly into the checkpoint metadata JSON (`~/.code0/checkpoints/<task-id>.json`).

#### D. Post-Execution Verification Audit & One-Click Rollback
- **FR-4.1:** After Coffee Mode completes (or stops on verification failure), `Tasks` displays a **Verification & Gate Audit Card**:
  - Pass/Fail status, duration, and exit code for every declared verification command (with expandable failure log and clickable `file:line` jump).
  - **Planned vs. Actual Diff Table** confirming 0 out-of-scope write attempts.
- **FR-4.2:** Clicking **`One-Click Rollback`** prompts a 1-click confirmation and atomically restores the workspace to the captured `refs/code0/checkpoints/<task-id>` snapshot—leaving all pre-run user edits intact and discarding only the agent's changes.
- **FR-4.3:** Checkpoints auto-prune after 14 days (configurable via `code0.checkpointRetentionDays`) and can be manually deleted from the Tasks card.

### Non-Functional Requirements (NFR)
- **Performance / Latency:** Blast-Radius calculation p95 latency **≤500 ms** for repos up to 5,000 indexed files (cached per `(plan_hash, index_sha)`). Mini-graph render time **≤200 ms** at 60 fps.
- **Local-First Privacy:** Local file contents and uncommitted diffs NEVER leave the user's machine. Only normalized file paths / symbol IDs are queried against the backend index for cross-repo consumers.
- **Security Invariant:** Checkpoint creation, write-scope unlocking, and rollback execution live **exclusively in the VS Code Extension Host**. The AI agent has zero tool access to `refs/code0/checkpoints/*` or the Pre-Flight Gate state.
- **Graceful Degradation:** If the backend index is temporarily unreachable or the repo is unindexed, the Plan Gate MUST degrade cleanly to **Local-Only Blast Radius** (via local import parsing) with an explicit `"Cross-repo index offline"` banner—never blocking the developer from approving or coding.
- **Accessibility & Theming:** Full VS Code Dark, Light, and High-Contrast theme token support (`--vscode-*` CSS variables) plus keyboard navigation (`Tab` / `Enter` / `Esc`) across Pre-Flight modal and graph nodes.

---

## 5.4 User Journey & System Architecture Diagrams

### End-to-End User Journey

```mermaid
journey
    title Engineer Journey: Planning & Safely Executing a Multi-File Change in Code0
    section 1. Understand & Draft
      Ask Chat to plan adapter type refactor: 4: Engineer
      Agent writes structured plan to ~/.code0/plans: 5: Code0 Agent
    section 2. Visual Impact Review
      Open Tasks -> Blast Radius & Flows tab: 5: Engineer
      Inspect 1-2 hop graph & cross-repo consumer: 5: Engineer
      Verify 0 hedging phrases & fresh cloud index: 4: Engineer
    section 3. Pre-Flight & Execution
      Click Approve + Coffee Mode -> Review Pre-Flight Modal: 5: Engineer
      Extension auto-creates Git checkpoint ref: 5: Code0 Host
      Agent edits 2 scoped files & runs Vitest checks: 4: Code0 Agent
    section 4. Audit & Recovery
      Return to Verification Audit card (1 test fail): 3: Engineer
      Inspect diff in Git Tree OR One-Click Rollback: 5: Engineer
```

### Technical Sequence & Security Boundary Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Developer (VS Code)
    participant Webview as Code0 React Webview (Tasks)
    participant Host as Code0 Extension Host (Trusted)
    participant Index as Code0 Index API (Local/Backend)
    participant Git as Local Git Plumbing
    participant Agent as Claude Code CLI (Sandboxed)

    Dev->>Agent: Prompt refactor in Planned Mode
    Agent->>Host: Write ~/.code0/plans/task-842.md (with YAML targets)
    Host->>Index: POST /index/blast-radius (target_files, hops=2)
    Index-->>Host: Local dependents + Cross-repo consumers + Functions flows + Risk tier
    Host-->>Webview: Render Blast-Radius Subgraph & Impacted Flows
    Dev->>Webview: Click "Approve + Coffee Mode" -> Confirm Pre-Flight Gate
    Webview->>Host: approvalConfirmed(taskId, coffeeMode=true)
    Host->>Git: git stash create + update-ref refs/code0/checkpoints/task-842
    Git-->>Host: Checkpoint SHA stored safely
    Host->>Agent: Unlock write scope (exact files) + exact verification allowlist
    Agent->>Host: Apply scoped edits + run declared commands
    Host-->>Webview: Render Verification Audit + Planned-vs-Actual Gate Compliance
    opt Developer triggers Rollback
        Dev->>Webview: Click "One-Click Rollback"
        Webview->>Host: rollbackCheckpoint(taskId)
        Host->>Git: Restore exact pre-run tree from refs/code0/checkpoints/task-842
        Git-->>Dev: Workspace cleanly restored
    end
```

---

## 5.5 UI Wireframes & Screen Specifications

### Screen 1: Blast-Radius Plan Preview inside `Tasks` / Plan Gate
*Replaces "blind text approval" with an inline KPI strip, clickable 3-column mini Blast-Radius Subgraph (`Direct Edits` → `Local Dependents` → `Cross-Repo Consumers`), and verified `Functions` flow cards.*

![Wireframe 1 — Blast-Radius Plan Preview inside Tasks / Plan Gate](wireframes/wireframe_1_plan_gate_blast_radius.svg)

**Key UI Interactions:**
- **Sub-tabs (`Plan Text` | `Blast Radius & Flows` | `Commands (3)`):** Keeps the existing plan review clean while placing visual impact one click away (default-open for Medium/High Risk plans).
- **1-Hop / 2-Hop Toggle & Node Click:** Clicking `org/api-gateway (src/main.ts:14)` opens the read-only indexed cloud file directly in VS Code so the reviewer can confirm call-site compatibility immediately.
- **Trim Scope Button:** Lets the reviewer uncheck a risky file directly in the plan before approval, sending a structured scope-reduction instruction back to the agent.

---

### Screen 2: Pre-Flight Safety Gate Modal (Before Coffee Mode)
*A 4-point extension-enforced checklist that makes write scope, verification allowlists, cross-repo risks, and the automatic Git checkpoint explicit before unattended execution begins.*

![Wireframe 2 — Pre-Flight Safety Gate Modal](wireframes/wireframe_2_preflight_coffee_mode.svg)

**Key UI Interactions:**
- **Mandatory Risk Acknowledgment:** For Medium/High cross-repo impact (or >0 hedging phrases), the primary CTA stays disabled until the reviewer checks the explicit confirmation box (or resolves the hedging question).
- **Non-Destructive Checkpoint Transparency:** Displays the exact private Git ref (`refs/code0/checkpoints/task-842-...`) and explicitly guarantees zero commits, pushes, or PRs while unattended.

---

### Screen 3: Post-Execution Verification Audit & One-Click Rollback
*Provides complete accountability when the developer returns from Coffee Mode—combining verification command logs, Planned-vs-Actual gate compliance, and instant safe recovery.*

![Wireframe 3 — Post-Execution Verification Audit & One-Click Rollback](wireframes/wireframe_3_rollback_and_audit.svg)

**Key UI Interactions:**
- **Actionable Failure Triage:** Clicking `→ Jump to packages/testing/testing-module.ts:32` navigates straight to the failing line; clicking **`Fix Failure in New Plan`** seeds a tightly scoped follow-up plan with the exact test output.
- **One-Click Rollback:** Restores the exact pre-run working tree in `<2 seconds`, proving to the user that Coffee Mode carries zero irreversible downside.

---

## 5.6 Implementation Milestones (8-Week Delivery Plan)

| Milestone | Timeline | Scope & Deliverables | Key Dependencies & Risks |
|---|---|---|---|
| **M1 — Plan Manifest & Blast-Radius API** | Weeks 1–2 | Define `~/.code0/plans` YAML frontmatter schema; build `POST /index/blast-radius` endpoint returning 1–2 hop local/cross-repo dependents, matching `Functions` flow IDs, and Risk Tier; add fallback text-path parser. | Requires index service schema alignment; mitigate latency risk via cached adjacency lookups (`<500 ms`). |
| **M2 — Blast-Radius UI in `Tasks` Panel** | Weeks 3–4 | Build React mini-subgraph component (ELK/Dagre 3-column layout), KPI strip, Impacted Flows card, `file:line` navigation (local & cloud), and `Trim Scope` flow. | Must follow VS Code theme tokens; test on 10-package monorepos (`nestjs/nest`) to ensure zero label clipping. |
| **M3 — Git Checkpoint Engine & Pre-Flight Modal** | Weeks 5–6 | Implement trusted Extension Host Git plumbing (`git stash create` + `refs/code0/checkpoints/*`), Pre-Flight Safety Gate modal, Verification Audit card, and One-Click Rollback + 14-day auto-pruning. | Edge cases: untracked files (`git add -N` / temporary index), submodules, Windows path separators (`\`). Add comprehensive cross-OS unit/integration tests. |
| **M4 — Closed Beta, Telemetry & GA Launch** | Weeks 7–8 | Roll out behind feature flag (`code0.blastRadiusPlanGate`) to internal Frigga org + 15 design-partner teams; instrument metrics, tune Risk Tier thresholds, document in `README.md`, GA release. | Monitor false-positive High-Risk fatigue; adjust threshold weights based on beta override rates. |

---

## 5.7 Success Metrics & Acceptance Criteria

### Metrics Framework

| Metric Category | Metric | Baseline (Est.) | 90-Day Target | How Measured |
|---|---|---|---|---|
| **North Star** | **Safe Coffee Mode Completion Rate** (% of Coffee Mode runs finishing with verified diff & accepted without manual git cleanup) | ~45% | **≥75%** | Extension telemetry (anonymized event counts) |
| **Adoption** | **Coffee Mode Activation Rate** (% of approved Multi-File plans executed via Coffee Mode) | ~18% | **≥40%** | Plan approval event (`mode=coffee`) |
| **Efficiency** | **Median Plan Review Time** (plan created → approved/rejected for ≥3-file plans) | ~6.5 min | **≤3.5 min (-45%)** | Timestamp delta in `Tasks` panel |
| **Safety / Quality** | **Cross-Repo Contract Breakage Rate** (reverts/hotfixes within 48h caused by unflagged cross-repo changes) | Unmeasured / high | **-50% reduction** | Post-merge revert tracking / beta surveys |
| **Recovery Trust** | **One-Click Rollback Success Rate** (% of triggered rollbacks restoring clean pre-run tree with 0 data loss) | N/A | **≥99.9%** | Extension Host rollback exit telemetry |
| **Guardrail** | **Blast-Radius API p95 Latency** | N/A | **≤500 ms** | Backend APM / Output channel timing |
| **Guardrail** | **False-Positive High-Risk Override Rate** (% of High-Risk plans approved with zero edits in <10s) | N/A | **<20%** | Pre-Flight modal interaction timing |

### Release Acceptance Criteria (Definition of Done)
- [ ] **AC-1 (Visual Accuracy):** On `nestjs/nest`, creating a plan modifying `packages/core/nest-factory.ts` accurately displays `packages/testing/testing-module.ts` and `packages/core/nest-application.ts` as local dependents within `<500 ms` and navigates to exact `file:line` on click.
- [ ] **AC-2 (Security Boundary):** Automated security test proves the LLM agent cannot execute `git update-ref` on `refs/code0/checkpoints/*` or bypass the Pre-Flight Gate to write outside approved `target_files`.
- [ ] **AC-3 (Lossless Rollback):** Automated cross-OS tests (Windows + macOS + Linux) verify that One-Click Rollback discards all agent edits (including newly created files) while preserving 100% of the developer's pre-existing staged, unstaged, and untracked files.
- [ ] **AC-4 (Graceful Offline Fallback):** Disconnecting the backend index API still renders a working local-only Blast-Radius preview with a non-blocking offline indicator and allows normal plan approval.
- [ ] **AC-5 (Zero Performance Regression):** Opening `Tasks` with Blast-Radius enabled adds `<15 MB` webview memory overhead and zero UI jank across a 500-file workspace.
