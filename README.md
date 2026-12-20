# Frigga Cloud — Product Management Intern Challenge (CodeZero AI IDE / Code0)

**Candidate:** Chunduru Venkata Udaya Karthikeya  
**Product Evaluated:** CodeZero AI IDE (`frigga.code0` — VS Code Extension)  
**Test Repository Used:** [`nestjs/nest`](https://github.com/nestjs/nest) (TypeScript backend framework monorepo, v12.7.2+, `master` at commit `f91d8be`)

---

## Testing Setup: Why `nestjs/nest`?

To evaluate **CodeZero AI IDE (Code0)** under realistic, production-scale conditions rather than a toy project, I tested the extension locally against the official **NestJS** backend framework repository ([`github.com/nestjs/nest`](https://github.com/nestjs/nest)).

- **Why this repo:** NestJS is a mature TypeScript monorepo containing **10 core framework packages** (`packages/core`, `packages/common`, `packages/microservices`, `packages/platform-fastify`, `packages/platform-express`, `packages/testing`, `packages/websockets`, etc.), **30+ sample applications** (`sample/*`), and full integration suites (`integration/*`). This made it ideal for stress-testing Code0's **Git Tree**, **Inline Blame**, **Multi-Repo Files Index**, **Functions (Feature Flow Tracing)**, **Dependency Graph**, and **Tasks / Plan Gate**.
- **Why the NestJS repo is not committed here:** During local testing, `nestjs/nest` was cloned into `explored-repo/nest/`. To keep this repository lightweight and avoid pushing an embedded third-party Git repository, `explored-repo/` and `frigga-git/` are intentionally excluded via `.gitignore`. All commit hashes, file paths, and line numbers referenced in the submission were independently verified against `nestjs/nest` at commit `f91d8be`.

---

## Contents of the `submission/` Folder

All deliverables, exploration logs, wireframes, and report build tooling live inside [`submission/`](./submission/):

| File / Folder | Description |
|---|---|
| [`submission/01_Product_Experience_Report.md`](./submission/01_Product_Experience_Report.md) | **Section 1 — Product Experience Report:** Hands-on evaluation of Code0 across vision, Git Tree, Files Pane, Agent Governance (Plan Gate & Coffee Mode), Dependency Graph, Functions, and onboarding friction. |
| [`submission/02_Code0_Usage_Reflection.md`](./submission/02_Code0_Usage_Reflection.md) | **Section 2 — Code0 Usage Reflection:** 5 documented real-world workflows run on `nestjs/nest` with independent verification against source files and native Git CLI commands. |
| [`submission/03_Problem_Research_and_Opportunities.md`](./submission/03_Problem_Research_and_Opportunities.md) | **Section 3 — Research, Opportunities & Roadmap:** Developer pain-point analysis, 12 prioritized opportunities for Code0, RICE scoring matrix, impact/feasibility quadrant, and phased roadmap. |
| [`submission/04_Feature_Proposals.md`](./submission/04_Feature_Proposals.md) | **Section 4 — Three Feature Proposals:** Detailed engineering & product specs for (1) *Blast-Radius Plan Preview & Pre-Flight Safety Gate*, (2) *Universal Entry-Point & Test-Aware Extractor (`Functions v2`)*, and (3) *Focal Subgraph Explorer & Scope Profiles (`Graph v2`)*. |
| [`submission/05_PRD_Flagship_Feature.md`](./submission/05_PRD_Flagship_Feature.md) | **Section 5 — Flagship PRD:** Full Product Requirements Document for **Blast-Radius Plan Preview & Pre-Flight Safety Gate** (functional requirements, security boundaries, Git checkpoint plumbing, architecture flows, telemetry, rollout plan, and acceptance criteria). |
| [`submission/wireframes/`](./submission/wireframes/) | **Custom VS Code UI Wireframes (SVG):**<br>• `wireframe_1_plan_gate_blast_radius.svg` — Blast-Radius Plan Preview inside Tasks / Plan Gate<br>• `wireframe_2_preflight_coffee_mode.svg` — Pre-Flight Safety Gate Modal before Coffee Mode<br>• `wireframe_3_rollback_and_audit.svg` — Post-Execution Verification Audit & One-Click Rollback |
| [`submission/00_Exploration_Notes.md`](./submission/00_Exploration_Notes.md) | Structured 5-task hands-on testing checklist used while evaluating Code0 on `nestjs/nest`. |
| [`submission/task-1.md`](./submission/task-1.md) | Raw verification log and native Git commands from Task 1 (Git Tree & Inline Blame on `nestjs/nest`). |
| [`submission/build_submission_html.js`](./submission/build_submission_html.js) | Script that compiles Sections 1–5, architecture diagrams, and SVG wireframes into a single print-ready HTML/PDF submission document. |

---

## Reproducing the Local Test Environment

If you want to replicate the exact exploration setup locally:

```bash
# 1. Clone the NestJS repository used for Code0 testing
git clone https://github.com/nestjs/nest.git explored-repo/nest

# 2. (Optional) Compile the combined HTML report from the Markdown deliverables
node submission/build_submission_html.js
```

Open `explored-repo/nest` in **VS Code** with the **CodeZero AI IDE (`frigga.code0`)** extension enabled to walk through the workflows documented in [`00_Exploration_Notes.md`](./submission/00_Exploration_Notes.md) and [`02_Code0_Usage_Reflection.md`](./submission/02_Code0_Usage_Reflection.md).
