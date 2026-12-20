# 3. Problem Identification, Research & 12 Prioritized Product Opportunities

---

## 3.1 Developer Challenges in Unfamiliar & Large Codebases

Engineering productivity research (Stack Overflow Developer Survey, GitHub Octoverse, and Microsoft Developer Velocity studies) consistently highlights that developers spend **50–70% of their time reading, navigating, and understanding existing code** rather than writing new code. When working in unfamiliar, monorepo, or multi-repository systems (such as `nestjs/nest` or enterprise microservice fleets), six recurring pain points dominate:

1. **Blast-Radius Blindness ("What will this change break?")**  
   In distributed and multi-package codebases, modifying a shared interface, DTO, middleware, or utility function can silently break downstream services or packages that aren't even checked out locally. Traditional IDE "Find All References" stops at the workspace boundary.
2. **Visual & Cognitive Overload at Scale ("The Hairball Problem")**  
   Static dependency graphs quickly explode past 300+ nodes and 1,000+ edges once sample apps, tests, and transitive dependencies are included—making global graphs visually impressive for demos but nearly unusable for day-to-day debugging or refactoring.
3. **Opaque Execution Paths Across Abstraction Layers**  
   Modern frameworks rely heavily on decorators, dependency injection (`NestContainer`, `DependenciesScanner`), dynamic modules, message brokers, and RPC boundaries. Static grep cannot reconstruct how an incoming request or event actually travels from entry point to persistence layer.
4. **Trust Deficit in Autonomous AI Coding Agents**  
   Developers hesitate to let AI agents edit production repositories—especially in unattended modes—because plans are reviewed as long Markdown walls of text without visual impact proof, freshness guarantees against cross-repo drift, or instant rollback checkpoints.
5. **High Onboarding Latency & Stale Documentation**  
   Architecture diagrams and READMEs drift out of sync within weeks of being written. New hires spend days piecing together tribal knowledge across Git history, Slack, and PRs.
6. **Tool Fragmentation & Governance Friction**  
   Switching between Git clients, GitHub web search, observability tools, AI chat, and task boards fragments focus—while rigid local setup prerequisites (CLI binaries, org permissions, untracked token costs) block self-serve adoption across engineering teams.

---

## 3.2 12 Product Improvement Opportunities for Code0

Each opportunity below maps directly to a real developer pain point and a concrete gap in CodeZero AI IDE's current product surface (`Git Tree`, `Chat`, `Functions`, `Tasks` / Plan Gate / Coffee Mode, `Graph`, `Files`, and `Session Usage`).

| ID | Opportunity Title | Code0 Surface | Core Problem Solved | Impact (1–5) | Feasibility (1–5) | RICE Score* | Priority Tier |
|---|---|---|---|:---:|:---:|:---:|---|
| **OPP-01** | **Blast-Radius Plan Preview & Pre-Flight Safety Gate** | `Tasks` + `Graph` + `Functions` + Coffee Mode | Developers approve AI plans "blind" via plain text without seeing visual cross-repo impact, affected API flows, or having a one-click rollback checkpoint before Coffee Mode executes. | **5.0** | **4.0** | **96** | **P0 — Flagship (PRD)** |
| **OPP-02** | **Universal Entry-Point & Test-Aware Feature Extractor (Functions v2)** | `Functions` + Backend Index | `Functions` misclassifies test files (`*.test.ts`) as `ENTRY` points and breaks/empties on non-HTTP repos (libraries, VS Code extensions, CLI/gRPC/queue workers, `nestjs/nest` core packages). | **4.8** | **4.2** | **91** | **P0 — Proposal #2** |
| **OPP-03** | **Focal Subgraph Explorer, Path Finder & Workspace Scope Profiles (Graph v2)** | `Graph` + `Files` | Large graphs (400+ nodes, 1,150+ edges) degenerate into unreadable hairballs; monorepos mix `packages/`, `sample/`, and `integration/`; Graph toolbar leaks `Search commit messages...`. | **4.6** | **4.3** | **87** | **P0 — Proposal #3** |
| **OPP-04** | **Guided Setup Doctor & Local-Only Sandbox Mode** | Onboarding + Extension Host | Strict activation cliff (Frigga entitlement wall + `claude` CLI prerequisite + VS Code-only check) causes silent drop-off before first value; users cannot test Git Tree + local AST graph frictionlessly. | **4.5** | **4.5** | **84** | **P1 — Quick Win** |
| **OPP-05** | **Index Freshness & Cross-Repo Drift Radar** | `Files` + `Chat` + `Tasks` | `cloud` indexed files (`indexed · 7h ago`) can silently diverge from `origin/main` or active PRs, causing agents to draft plans against stale cross-repo contracts. | **4.3** | **4.0** | **74** | **P1 — Next** |
| **OPP-06** | **Flow-Aware Git Tree & Semantic PR Diffs** | `Git Tree` + `Functions` | Viewing a commit or branch diff in `Git Tree` only shows line changes, not which `Functions` request flows or downstream cross-repo consumers are affected. | **4.2** | **3.6** | **66** | **P1 — Next** |
| **OPP-07** | **FinOps & Agent Efficiency Dashboard (Session Usage v2)** | `Session Usage` | Daily raw token bars (`92k tokens / 7d`) give engineering managers and developers no estimated dollar cost, cost-per-approved-plan, or budget guardrail alerts. | **3.8** | **4.6** | **65** | **P1 — Quick Win** |
| **OPP-08** | **Auto-Titled, Searchable & Branch-Linked Chat Sessions** | `Chat` | Session list truncates titles (`"The actual f..."`, `"New session"`), making it frustrating to find prior architectural investigations or link them to active branches/tasks. | **3.6** | **4.8** | **64** | **P1 — Quick Win** |
| **OPP-09** | **Collaborative Plan Reviews & Team Tasks Lifecycle** | `Tasks` | Team tasks appear as an unfiltered flat list with no status workflow (`Draft` / `In Review` / `Approved` / `Blocked`), assignee filters, inline plan comments, or GitHub/Jira PR links. | **4.1** | **3.4** | **58** | **P2 — Next** |
| **OPP-10** | **Pluggable BYO-Agent & Smart Model Routing Layer** | Agent Runtime + `Chat` | Hard dependency on a local `claude` binary blocks teams standardized on GitHub Copilot CLI, Codex, OpenRouter, or local enterprise LLMs—and wastes frontier tokens on simple lookups. | **4.4** | **2.8** | **54** | **P2 — Later** |
| **OPP-11** | **Living Architecture Onboarding Tours (Shareable Subgraphs)** | `Graph` + `Functions` | New hires cannot save or replay curated architectural walkthroughs anchored to live `file:line` nodes that automatically flag stale steps when code changes. | **3.9** | **3.3** | **49** | **P2 — Later** |
| **OPP-12** | **Architectural Guardrails & Circular-Dependency Linter** | `Graph` + Plan Gate | Teams in complex DI/layered codebases (like `nestjs/nest`) cannot define boundary rules (e.g., `@nestjs/common` must never import `@nestjs/core`) to block architectural regressions pre-commit. | **4.0** | **2.9** | **46** | **P2 — Later** |

*\*RICE Methodology: `Reach (1–10) × Impact (1–5) × Confidence (0.5–1.0) ÷ Effort (person-weeks)`, normalized to a 0–100 priority index.*

---

## 3.3 Detailed Problem Breakdown for All 12 Opportunities

1. **OPP-01 — Blast-Radius Plan Preview & Pre-Flight Safety Gate:**  
   *Problem solved:* Eliminates "blind plan approval." Today, Code0's Plan Gate protects *which files/commands* can run, but does not visually prove *what downstream modules, cross-repo services, or `Functions` flows* will be impacted—nor does it snapshot a Git rollback checkpoint before Coffee Mode executes unattended edits.
2. **OPP-02 — Universal Entry-Point & Test-Aware Feature Extractor (Functions v2):**  
   *Problem solved:* Eliminates false positives and non-HTTP failures in `Functions`. Filters out `*.test.ts`/`*.spec.ts`/fixtures from `ENTRY` nodes and adds multi-paradigm detectors (HTTP, GraphQL, gRPC/Queues, CLI commands, Library Public Exports, Extension Activation) so repositories like `nestjs/nest` (`packages/core`) or VS Code extensions map cleanly instead of crashing or showing noise.
3. **OPP-03 — Focal Subgraph Explorer, Path Finder & Workspace Scope Profiles (Graph v2):**  
   *Problem solved:* Eliminates the "400-node hairball" in `Graph`. Lets developers isolate a 1–3 hop ego-graph around any active editor file/symbol, compute shortest dependency paths between any two modules/repos, save monorepo scope presets (`packages/*` excluding `sample/*`), and replace the leaked `Search commit messages...` bar with native Graph symbol/node search.
4. **OPP-04 — Guided Setup Doctor & Local-Only Sandbox Mode:**  
   *Problem solved:* Eliminates first-run abandonment caused by silent entitlement walls, missing `claude` binary, or unindexed workspaces. Adds a 1-screen Setup Doctor diagnosing VS Code version, Frigga auth, repo index status, and AI provider readiness, plus an instant **Local AST Mode** so evaluators immediately experience Git Tree + local Graph value in <60 seconds.
5. **OPP-05 — Index Freshness & Cross-Repo Drift Radar:**  
   *Problem solved:* Prevents AI hallucinations and broken contracts caused by stale cloud indexes. Compares indexed commit SHAs against live remote heads before a plan is generated and displays inline `Stale (14 commits behind)` badges with one-click re-index triggers.
6. **OPP-06 — Flow-Aware Git Tree & Semantic PR Diffs:**  
   *Problem solved:* Bridges raw Git diffs and system behavior. Selecting any commit or branch in `Git Tree` highlights impacted `Functions` flows and cross-repo consumers so reviewers immediately see *behavioral impact*, not just green/red line counts.
7. **OPP-07 — FinOps & Agent Efficiency Dashboard (Session Usage v2):**  
   *Problem solved:* Gives developers and engineering leads cost predictability. Converts raw token bars into estimated USD cost by model/provider, tracks tokens per approved plan, and supports soft daily/monthly team budget thresholds.
8. **OPP-08 — Auto-Titled, Searchable & Branch-Linked Chat Sessions:**  
   *Problem solved:* Solves session amnesia. Auto-generates concise 5–7 word semantic titles after the first user turn, links sessions to the active Git branch/Task ID, and adds instant full-text search and pinning in the Chat rail.
9. **OPP-09 — Collaborative Plan Reviews & Team Tasks Lifecycle:**  
   *Problem solved:* Turns Code0's shared `Tasks` list into an actionable team workflow by adding lifecycle states (`Draft`, `Needs Review`, `Approved`, `Running`, `Verified`), filter pills, inline review comments on plan sections, and automatic PR link-back.
10. **OPP-10 — Pluggable BYO-Agent & Smart Model Routing Layer:**  
    *Problem solved:* Removes single-vendor CLI lock-in (`claude` binary) by standardizing Code0's tool-call and Plan Gate wrapper across Claude Code, OpenRouter, GitHub Copilot CLI, Codex, and OpenAI-compatible enterprise endpoints, with automatic tier routing (fast/cheap model for Q&A, frontier model for planning).
11. **OPP-11 — Living Architecture Onboarding Tours (Shareable Subgraphs):**  
    *Problem solved:* Fixes documentation rot during developer onboarding. Tech leads save an ordered sequence of `Graph` nodes + `Functions` traces + short notes into `.code0/tours/` (versioned in Git), which auto-detects when cited `file:line` targets shift.
12. **OPP-12 — Architectural Guardrails & Circular-Dependency Linter:**  
    *Problem solved:* Prevents silent architectural decay in large monorepos (e.g., layer inversions or circular dependencies in NestJS DI modules). Lets teams codify allowed/forbidden dependency edges and surfaces violations directly in `Graph` and the Plan Gate.

---

## 3.4 Prioritization Matrix (User Impact vs. Technical Feasibility)

```mermaid
quadrantChart
    title Code0 Opportunity Prioritization (Impact vs. Feasibility)
    x-axis Low Feasibility --> High Feasibility
    y-axis Low Impact --> High Impact
    quadrant-1 Do First (High Impact, High Feasibility)
    quadrant-2 Strategic Bets (High Impact, Lower Feasibility)
    quadrant-3 Defer / Revisit
    quadrant-4 Quick Wins (Moderate Impact, High Feasibility)
    "OPP-01 Blast-Radius Plan Gate": [0.76, 0.96]
    "OPP-02 Functions v2 Extractor": [0.80, 0.91]
    "OPP-03 Focal Graph & Scopes": [0.82, 0.86]
    "OPP-04 Setup Doctor & Sandbox": [0.86, 0.82]
    "OPP-05 Index Drift Radar": [0.74, 0.76]
    "OPP-06 Flow-Aware Git Tree": [0.62, 0.73]
    "OPP-07 FinOps Usage v2": [0.88, 0.62]
    "OPP-08 Auto-Titled Sessions": [0.92, 0.56]
    "OPP-09 Team Tasks Lifecycle": [0.56, 0.70]
    "OPP-10 BYO-Agent Routing": [0.38, 0.80]
    "OPP-11 Living Onboarding Tours": [0.52, 0.63]
    "OPP-12 Arch Guardrails": [0.42, 0.67]
```

---

## 3.5 Phased Product Roadmap (Now / Next / Later)

| Horizon | Timeframe | Theme | Included Opportunities | Strategic Outcome |
|---|---|---|---|---|
| **NOW (Q1)** | Weeks 1–8 | **Trust, Signal & First-Run Activation** | **OPP-01** (Blast-Radius Plan Gate), **OPP-02** (Functions v2), **OPP-03** (Focal Graph & Scopes), **OPP-04** (Setup Doctor), **OPP-08** (Auto-Titled Sessions) | Eliminate top UX friction, fix visual/extractor noise, and establish Code0's unbeatable "Visual Plan Governance" moat. |
| **NEXT (Q2)** | Weeks 9–16 | **Team Velocity & Operational Observability** | **OPP-05** (Index Drift Radar), **OPP-06** (Flow-Aware Git Tree), **OPP-07** (FinOps Usage v2), **OPP-09** (Team Tasks Lifecycle) | Expand adoption from individual power users to multi-repo engineering teams and engineering managers. |
| **LATER (Q3+)** | Weeks 17–26 | **Enterprise Platform & Ecosystem** | **OPP-10** (Pluggable BYO-Agent Routing), **OPP-11** (Living Onboarding Tours), **OPP-12** (Architectural Guardrails) | Unlock enterprise-wide standardization across heterogeneous AI stacks and enforce architectural health automatically. |

---

## 3.6 Selection Rationale for Top 3 Proposals & Flagship PRD

We selected **OPP-01, OPP-02, and OPP-03** as our three Feature Proposals because they occupy the top-right **Do First** quadrant and directly reinforce Code0's core **Understand → Plan → Build** loop:
- **OPP-01 (Selected for Full PRD):** Uniquely combines *three* existing Code0 superpowers (`Graph` + `Functions` + `Plan Gate / Coffee Mode`) into a signature capability no competitor can trivially copy—directly driving enterprise trust, plan approval velocity, and safe Coffee Mode adoption.
- **OPP-02 (Proposal #2):** Immediately fixes observed product reliability bugs in `Functions` (test-file false positives & non-HTTP crashes), unlocking value for every library, CLI, worker, and framework repo.
- **OPP-03 (Proposal #3):** Transforms `Graph` from a passive overview visualization into a daily precision debugging and navigation instrument for monorepos and multi-repo orgs.
