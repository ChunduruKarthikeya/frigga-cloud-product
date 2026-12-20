# 2. Code0 Usage Reflection — 5 Documented Examples & Independent Verification

**Extension Evaluated:** CodeZero AI IDE (`frigga.code0`)  
**Explored Repository:** [`https://github.com/nestjs/nest`](https://github.com/nestjs/nest) (`master` branch, checked out locally at `c:\Frigga Cloud 1\explored-repo\nest`)

Below are **five concrete workflows** illustrating how Code0 was applied to understand `nestjs/nest`'s architecture, commit history, module dependencies, feature flows, and safe planning workflow—including what Code0 accelerated and what was independently verified directly in source code and Git CLI.

---

## Example 1 — Tracing Recent Bug Fixes & Ownership Across Framework Adapters (`Git Tree` + Inline Blame)

- **What I Was Trying to Accomplish:**  
  Rapidly understand recent engineering velocity and identify which framework packages (`platform-fastify`, `testing`, `microservices`, `websockets`) had active bug fixes and breaking-change risk in the latest v12.7.2+ cycle.
- **How I Used Code0:**  
  Opened the **Git Tree** tool from CodeZero's top strip, browsed the commit graph along `origin/master`, filtered commit messages for recent `fix(` and `feat(` commits, and enabled **`code0: Toggle Inline Blame`** while inspecting `packages/core/nest-factory.ts` and `packages/testing/testing-module.ts`.
- **What Code0 Helped With:**  
  Provided an immediate visual timeline of recent maintenance areas without running terminal `git log` commands—highlighting targeted changes in Fastify middleware exclusion (`f91d8be`), testing adapter type inference (`ff26038`), gRPC unary stream completion (`e7cd2e7`), and WebSockets interceptor error handling (`363eab6`). Inline blame accelerated understanding of who authored specific overload signatures.
- **What I Independently Verified:**  
  Ran `git log -n 8 --oneline` in PowerShell and opened `packages/testing/testing-module.ts` (lines 30–33) and `packages/core/nest-factory.ts` (lines 60–63) directly in VS Code. Confirmed:
  - Commit `f91d8be`: `fix(fastify): run middleware on the root path excluded from the prefix (#18953)`
  - Commit `ff26038`: `feat(testing): infer app type from adapter (#18941)` — verified exact conditional type `ApplicationFromAdapter<TAdapter>` mirrored in both `nest-factory.ts:60-63` and `testing-module.ts:30-33`.
  - Commit `e7cd2e7`: `fix(microservices): let the stream of a unary grpc call complete (#18940)`
- **Product Friction / Takeaway:**  
  `Git Tree` excels at commit-level inspection, but clicking a commit like `ff26038` only shows a raw file diff—it does not show *which downstream modules or dependent packages* are affected by changing a shared type signature.

---

## Example 2 — Mapping Cross-Package Architecture in a TypeScript Monorepo (`Graph`)

- **What I Was Trying to Accomplish:**  
  Map the dependency hierarchy across the 10 packages in `nestjs/nest` (`packages/*`) to confirm whether `@nestjs/common` is truly a leaf dependency and how `platform-fastify`, `testing`, and `core` depend on one another.
- **How I Used Code0:**  
  Opened the **Graph** view (`code0: Open Repository Graph`), toggled between **Modules** and **Files** granularity, adjusted the **grouping** slider from `folders` toward `files`, and tested the `third-party` and `data` visibility checkboxes.
- **What Code0 Helped With:**  
  Visually surfaced the high-centrality "hub" role of `packages/core` and `packages/common` and made high-degree modules immediately recognizable via node sizing (`size = connections`) and directional arrows (`arrow points at what is depended on`).
- **What I Independently Verified:**  
  Directly inspected TypeScript import headers across three core files:
  - `packages/core/nest-factory.ts` (lines 1–42): Confirmed imports from `@nestjs/common`, `@nestjs/common/internal`, `./injector/container.js`, `./scanner.js`, `./inspector/graph-inspector.js`, and `./nest-application.js`.
  - `packages/testing/testing-module.ts` (lines 1–28): Confirmed `@nestjs/testing` depends on both `@nestjs/common` and `@nestjs/core` (`AbstractHttpAdapter`, `NestApplication`, `NestContainer`, `GraphInspector`).
  - `packages/platform-fastify/adapters/fastify-adapter.ts` (lines 1–60): Confirmed third-party dependency boundary on `fastify`, `@fastify/cors`, `@fastify/middie`, `light-my-request`, and `path-to-regexp` alongside `@nestjs/common`.
- **Product Friction / Takeaway:**  
  At full-repo scale (including `sample/*` and `integration/*`), the force-directed graph quickly degrades into a dense cluster with truncated nodes and overlapping labels. Finding the exact dependency path from `platform-fastify` to `core/router` required manual zooming/panning because there is no **Focal Node N-Hop Mode**, no **Shortest Path** tool, and no **Workspace Scope Filter** (`packages/*` only).

---

## Example 3 — Tracing an HTTP Request Flow End-to-End (`Functions`)

- **What I Was Trying to Accomplish:**  
  Trace how a real NestJS HTTP request enters a controller, passes through guards/pipes, and invokes business logic—using `sample/01-cats-app`—while also seeing how Code0 behaves on non-HTTP framework packages like `packages/core`.
- **How I Used Code0:**  
  Opened the **Functions** tab to inspect detected feature groups, entry points (`ENTRY` — "where requests arrive"), intermediate layers (`GOES THROUGH`), and `file:line` jump links.
- **What Code0 Helped With:**  
  Demonstrated the high value of **evidence-backed flow graphs** (each node tied to source `file:line`) compared to generic LLM summaries that often guess file paths. When HTTP controllers are present, mapping `Controller → Guard/Pipe → Service` gives a new developer a fast mental model of request execution.
- **What I Independently Verified:**  
  Manually traced `sample/01-cats-app` line-by-line in VS Code:
  - `sample/01-cats-app/src/app.module.ts` (lines 5–8): Root `AppModule` imports `[CoreModule, CatsModule]`.
  - `sample/01-cats-app/src/cats/cats.controller.ts` (lines 9–33): `@UseGuards(RolesGuard)` and `@Controller('cats')` expose `@Post()` (`@Roles(['admin'])`), `@Get()`, and `@Get(':id')` with `ParseIntPipe`, delegating to `CatsService`.
  - `sample/01-cats-app/src/cats/cats.service.ts` (lines 4–15): `@Injectable()` service storing `Cat[]` in memory (`create()` and `findAll()`).
  - Also verified that `packages/core` itself has **zero HTTP `@Controller` endpoints**—it is a DI/bootstrap library whose entry point is `NestFactoryStatic.create()` (`packages/core/nest-factory.ts:85-140`).
- **Product Friction / Takeaway:**  
  Exposed two critical product gaps in `Functions`: (1) test files (`*.test.ts` / `*.spec.ts`) can surface falsely under `ENTRY` nodes, creating high noise in heavily tested repos like `nestjs/nest`; and (2) non-HTTP packages/repos lack a dedicated **Library / Export / Bootstrap Entry-Point** extractor, causing poor or error-prone fallback behavior when no HTTP routes exist.

---

## Example 4 — Understanding Core Bootstrap Architecture & Development Scripts (`Chat` + `Files`)

- **What I Was Trying to Accomplish:**  
  Understand the exact startup sequence when a NestJS app calls `NestFactory.create(AppModule)`—specifically how the HTTP adapter, DI container (`NestContainer`), module scanner (`DependenciesScanner`), and instance loader (`InstanceLoader`) interact—and verify how tests/builds are run locally.
- **How I Used Code0:**  
  Used the **Files** pane (`open here` working tree) alongside **Chat** (asking for an architectural explanation of `NestFactory.create` with exact file citations and testing how **Planned** mode stages a scoped doc/test update into `~/.code0/plans` before modifying repository files).
- **What Code0 Helped With:**  
  Synthesized multi-file interactions across `nest-factory.ts`, `container.ts`, `scanner.ts`, and `instance-loader.ts` much faster than manually following "Go to Definition" hops across 15+ files, while **Planned** mode ensured zero unintended edits to `nestjs/nest` during exploratory questioning.
- **What I Independently Verified:**  
  Opened and verified every cited component directly in source code:
  - `packages/core/nest-factory.ts` (lines 116–140): Confirmed `create()` resolves the HTTP adapter (`createHttpAdapter()`), instantiates `ApplicationConfig`, `NestContainer`, and `GraphInspector`, and invokes `this.initialize(...)`.
  - `packages/core/injector/container.ts` (lines 33–60): Confirmed `NestContainer` owns `ModulesContainer`, `SerializedGraph`, and `ModuleCompiler` (selecting `DeepHashedModuleOpaqueKeyFactory` vs. `ByReferenceModuleOpaqueKeyFactory`).
  - `packages/core/injector/instance-loader.ts` (lines 25–59): Confirmed two-phase initialization—`createPrototypes(modules)` followed by parallel `createInstances(modules)` and `graphInspector.inspectModules(modules)`.
  - `package.json` (lines 20–45): Verified actual development workflow commands—`npm run build` (`tsc -b -v packages`), `npm test` (`vitest run`), `npm run test:integration` (`vitest run --config vitest.config.integration.mts`), and `npm run lint` (`oxlint packages integration`).
- **Product Friction / Takeaway:**  
  While **Chat** and the **Plan Gate** provide strong textual explanations and safe write gating, Chat requires a separately configured `claude` CLI on `PATH`, session history titles truncate harshly, and there is no one-click **"Open Referenced Files in Graph"** button to visually ground an AI explanation.

---

## Example 5 — Evaluating Safe Agent Governance & Observability (`Tasks`, Plan Gate & `Session Usage`)

- **What I Was Trying to Accomplish:**  
  Assess whether an engineering team lead could safely review an AI-generated implementation plan for a core NestJS change (e.g., modifying `NestApplication` middleware resolution or adding a test in `packages/testing`), verify allowed verification commands, and monitor AI token consumption.
- **How I Used Code0:**  
  Inspected the **Tasks** panel structure (plan summary, `Context / Decisions / Approach / Risks / Verification` sections, hedging-phrase warning banner, explicit command allowlist, team vs. personal task toggles, and **Coffee Mode**) alongside the **Session Usage** panel (`7d` / `30d` / `90d` token chart).
- **What Code0 Helped With:**  
  Made the exact execution boundary transparent before any code is touched: an approver can audit the declared shell commands (e.g., verifying it only runs `npm test` / `npm run lint` from `package.json`) and see unresolved decision warnings before clicking Approve.
- **What I Independently Verified:**  
  Cross-referenced Code0's documented Plan Gate rules (`frigga-git/code-zero/README.md`, lines 58–90) against `nestjs/nest`'s actual `package.json` scripts (lines 20–54). Confirmed that dangerous scripts exist in `package.json` (e.g., `npm run publish`, `npm run clean`, `npm run test:docker:down`), making Code0's exact-command allowlist and refusal to auto-approve irreversible commands (`git push`, PR creation) genuinely high-value for real monorepos.
- **Product Friction / Takeaway:**  
  Two major governance gaps surfaced: (1) before approving a plan or enabling **Coffee Mode**, the reviewer still lacks a **visual Blast-Radius preview** and an **automatic pre-execution Git checkpoint** for safe one-click undo; and (2) `Session Usage` reports raw tokens without dollar cost, per-task attribution, or team budget alerts.

---

## Summary Verification Matrix

| # | Code0 Surface | Goal | Ground-Truth Source Independently Verified | Key Opportunity Uncovered |
|---|---|---|---|---|
| 1 | `Git Tree` & Inline Blame | Audit recent commits & ownership | `git log -n 8`, `nest-factory.ts:60-63`, `testing-module.ts:30-33` | Flow-Aware Diffs / Impact Links in Git Tree |
| 2 | `Graph` | Map 10-package monorepo dependencies | `nest-factory.ts:1-42`, `testing-module.ts:1-28`, `fastify-adapter.ts:1-60` | Focal Subgraph (N-Hop), Path Finder & Scope Profiles |
| 3 | `Functions` | Trace HTTP flow & test non-HTTP core | `cats.controller.ts:9-33`, `cats.service.ts:4-15`, `app.module.ts:5-8` | Multi-Paradigm Entry Extractor + Test Exclusion |
| 4 | `Chat` & `Files` | Trace `NestFactory.create` & scripts | `nest-factory.ts:116-140`, `container.ts:33-60`, `instance-loader.ts:25-59`, `package.json:20-45` | Setup Doctor, Chat-to-Graph Sync & Session Auto-Titles |
| 5 | `Tasks`, Plan Gate & `Session Usage` | Audit plan safety, commands & cost | `README.md:58-90`, `package.json:20-54` | **Blast-Radius Plan Preview & Pre-Flight Safety Gate (Flagship PRD)** |
