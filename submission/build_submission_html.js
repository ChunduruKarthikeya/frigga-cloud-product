"use strict";

const fs = require("node:fs");
const path = require("node:path");

const SUBMISSION_DIR = process.argv[2]
  ? path.resolve(process.argv[2])
  : __dirname;

const SVG_FONT_SANS = "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const SVG_FONT_MONO = "'Geist Mono', 'Cascadia Code', Consolas, monospace";

// Clean offline-safe vector SVGs corresponding to the Mermaid diagrams in the Markdown files
const SVG_DIAGRAMS = {
  quadrantChart: `
<svg viewBox="0 0 920 500" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="${SVG_FONT_SANS}">
  <rect x="0" y="0" width="920" height="500" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="460" y="34" font-size="16" font-weight="700" fill="#0f172a" text-anchor="middle">Code0 Opportunity Prioritization Matrix (User Impact vs. Technical Feasibility)</text>

  <!-- Quadrant Backgrounds -->
  <rect x="90" y="56" width="385" height="190" fill="#fffbeb"/>
  <rect x="475" y="56" width="385" height="190" fill="#ecfdf5"/>
  <rect x="90" y="246" width="385" height="190" fill="#f8fafc"/>
  <rect x="475" y="246" width="385" height="190" fill="#eff6ff"/>

  <!-- Grid Border & Axes -->
  <rect x="90" y="56" width="770" height="380" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="475" y1="56" x2="475" y2="436" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <line x1="90" y1="246" x2="860" y2="246" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>

  <!-- Quadrant Titles -->
  <text x="108" y="78" font-size="11.5" font-weight="700" fill="#b45309">STRATEGIC BETS (High Impact, Lower Feasibility)</text>
  <text x="842" y="78" font-size="11.5" font-weight="700" fill="#047857" text-anchor="end">DO FIRST (High Impact, High Feasibility)</text>
  <text x="108" y="424" font-size="11.5" font-weight="700" fill="#64748b">DEFER / REVISIT</text>
  <text x="842" y="424" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="end">QUICK WINS (Moderate Impact, High Feasibility)</text>

  <!-- Axis Labels -->
  <text x="475" y="470" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">Low Feasibility  ←――――――――――――――――――――→  High Feasibility</text>
  <text x="34" y="246" font-size="12" font-weight="700" fill="#334155" text-anchor="middle" transform="rotate(-90 34 246)">Low Impact  ←――――――――――→  High Impact</text>

  <!-- Plotted Points (x in [90..860], y in [436..56]) -->
  <!-- P0 Top 3 Highlighted -->
  <circle cx="675" cy="76" r="9" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
  <text x="688" y="80" font-size="11" font-weight="700" fill="#1e3a8a">OPP-01 Blast-Radius Plan Gate (PRD)</text>

  <circle cx="706" cy="108" r="8" fill="#059669" stroke="#065f46" stroke-width="1.5"/>
  <text x="718" y="112" font-size="10.5" font-weight="700" fill="#065f46">OPP-02 Functions v2</text>

  <circle cx="722" cy="138" r="8" fill="#059669" stroke="#065f46" stroke-width="1.5"/>
  <text x="734" y="142" font-size="10.5" font-weight="700" fill="#065f46">OPP-03 Focal Graph</text>

  <circle cx="752" cy="166" r="6.5" fill="#0d9488"/>
  <text x="762" y="170" font-size="10" fill="#0f172a">OPP-04 Setup Doctor</text>

  <circle cx="655" cy="184" r="6" fill="#0d9488"/>
  <text x="645" y="188" font-size="10" fill="#0f172a" text-anchor="end">OPP-05 Drift Radar</text>

  <circle cx="568" cy="204" r="6" fill="#0d9488"/>
  <text x="578" y="208" font-size="10" fill="#0f172a">OPP-06 Flow-Aware Git</text>

  <circle cx="520" cy="226" r="5.5" fill="#64748b"/>
  <text x="530" y="230" font-size="9.5" fill="#334155">OPP-09 Team Tasks</text>

  <!-- Quick Wins -->
  <circle cx="768" cy="284" r="6" fill="#3b82f6"/>
  <text x="758" y="288" font-size="10" fill="#1e3a8a" text-anchor="end">OPP-07 FinOps Usage v2</text>

  <circle cx="798" cy="316" r="6" fill="#3b82f6"/>
  <text x="788" y="320" font-size="10" fill="#1e3a8a" text-anchor="end">OPP-08 Auto-Titled Sessions</text>

  <!-- Strategic Bets -->
  <circle cx="382" cy="134" r="6.5" fill="#d97706"/>
  <text x="370" y="138" font-size="10" fill="#92400e" text-anchor="end">OPP-10 BYO-Agent Routing</text>

  <circle cx="412" cy="186" r="6" fill="#d97706"/>
  <text x="400" y="190" font-size="10" fill="#92400e" text-anchor="end">OPP-12 Arch Guardrails</text>

  <circle cx="490" cy="264" r="5.5" fill="#64748b"/>
  <text x="500" y="268" font-size="9.5" fill="#334155">OPP-11 Onboarding Tours</text>
</svg>`,

  proposal1_flow: `
<svg viewBox="0 0 920 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="${SVG_FONT_SANS}">
  <defs><marker id="arr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#2563eb"/></marker></defs>
  <rect x="0" y="0" width="920" height="175" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <g font-size="10.5" text-anchor="middle">
    <rect x="16" y="42" width="126" height="66" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
    <text x="79" y="66" font-weight="700" fill="#1e3a8a">1. Draft Plan</text>
    <text x="79" y="83" fill="#475569" font-size="9.2" font-family="${SVG_FONT_MONO}">~/.code0/plans</text>
    <text x="79" y="96" fill="#475569" font-size="9.5">+ YAML targets</text>

    <line x1="142" y1="75" x2="168" y2="75" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arr1)"/>

    <rect x="170" y="42" width="136" height="66" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
    <text x="238" y="66" font-weight="700" fill="#1e3a8a">2. Blast Radius</text>
    <text x="238" y="83" fill="#475569" font-size="9.5">1-2 Hop Graph &amp;</text>
    <text x="238" y="96" fill="#475569" font-size="9.5">Functions Flows</text>

    <line x1="306" y1="75" x2="332" y2="75" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arr1)"/>

    <rect x="334" y="42" width="136" height="66" rx="7" fill="#fffbeb" stroke="#d97706" stroke-width="1.3"/>
    <text x="402" y="66" font-weight="700" fill="#92400e">3. Pre-Flight Gate</text>
    <text x="402" y="83" fill="#475569" font-size="9.5">Risk Tier, Hedging</text>
    <text x="402" y="96" fill="#475569" font-size="9.5">&amp; Allowlist Lock</text>

    <line x1="470" y1="75" x2="496" y2="75" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arr1)"/>

    <rect x="498" y="42" width="136" height="66" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
    <text x="566" y="66" font-weight="700" fill="#065f46">4. Git Checkpoint</text>
    <text x="566" y="83" fill="#475569" font-size="9" font-family="${SVG_FONT_MONO}">refs/code0/check-</text>
    <text x="566" y="96" fill="#475569" font-size="9" font-family="${SVG_FONT_MONO}">points/task-id</text>

    <line x1="634" y1="75" x2="660" y2="75" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arr1)"/>

    <rect x="662" y="42" width="118" height="66" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
    <text x="721" y="66" font-weight="700" fill="#1e3a8a">5. Coffee Mode</text>
    <text x="721" y="83" fill="#475569" font-size="9.5">Scoped Edits +</text>
    <text x="721" y="96" fill="#475569" font-size="9.5">Run Verification</text>

    <line x1="780" y1="75" x2="804" y2="75" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arr1)"/>

    <rect x="806" y="30" width="98" height="40" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="855" y="49" font-weight="700" fill="#065f46" font-size="9.5">Pass → Git Tree</text>
    <text x="855" y="62" fill="#475569" font-size="8.5">Manual Commit</text>

    <rect x="806" y="80" width="98" height="40" rx="6" fill="#fef2f2" stroke="#dc2626"/>
    <text x="855" y="99" font-weight="700" fill="#991b1b" font-size="9.5">Fail → Rollback</text>
    <text x="855" y="112" fill="#475569" font-size="8.5">1-Click Restore</text>
  </g>
  <text x="460" y="152" font-size="10" fill="#64748b" text-anchor="middle">Extension Host strictly enforces steps 3–4 outside LLM control; commits/pushes remain manual.</text>
</svg>`,

  proposal2_flow: `
<svg viewBox="0 0 920 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="${SVG_FONT_SANS}">
  <defs><marker id="arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
  <rect x="0" y="0" width="920" height="175" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <g font-size="10.5" text-anchor="middle">
    <rect x="18" y="50" width="142" height="68" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="89" y="76" font-weight="700" fill="#1e3a8a">1. Repo Indexed</text>
    <text x="89" y="94" fill="#475569" font-size="9.5">Monorepo / Library</text>
    <text x="89" y="107" fill="#475569" font-size="9.5">/ Microservice</text>

    <line x1="160" y1="84" x2="188" y2="84" stroke="#059669" stroke-width="1.5" marker-end="url(#arr2)"/>

    <rect x="190" y="50" width="160" height="68" rx="7" fill="#fffbeb" stroke="#d97706"/>
    <text x="270" y="74" font-weight="700" fill="#92400e">2. Test/Prod Filter</text>
    <text x="270" y="92" fill="#475569" font-size="9.5">Exclude *.spec.ts from</text>
    <text x="270" y="106" fill="#475569" font-size="9.5">ENTRY (opt-in overlay)</text>

    <line x1="350" y1="84" x2="378" y2="84" stroke="#059669" stroke-width="1.5" marker-end="url(#arr2)"/>

    <rect x="380" y="20" width="196" height="36" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="478" y="42" font-weight="600" fill="#065f46" font-size="10">HTTP / GraphQL Controllers</text>

    <rect x="380" y="66" width="196" height="36" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="478" y="88" font-weight="600" fill="#065f46" font-size="10">gRPC / WS / Queue Consumers</text>

    <rect x="380" y="112" width="196" height="36" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="478" y="134" font-weight="600" fill="#065f46" font-size="10">Public API / CLI / activate()</text>

    <line x1="576" y1="84" x2="606" y2="84" stroke="#059669" stroke-width="1.5" marker-end="url(#arr2)"/>

    <rect x="608" y="42" width="292" height="84" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
    <text x="754" y="66" font-weight="700" fill="#1e3a8a">3. Functions v2 Panel</text>
    <text x="754" y="85" fill="#475569" font-size="9.5">Paradigm Filter Pills + Exact file:line Proof</text>
    <text x="754" y="101" fill="#475569" font-size="9.5">Zero 500 errors + Right-Click 'Trace from Here'</text>
    <text x="754" y="116" fill="#059669" font-size="9.5" font-weight="600">Optional 'Show Covering Tests' Overlay</text>
  </g>
</svg>`,

  proposal3_flow: `
<svg viewBox="0 0 920 170" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="${SVG_FONT_SANS}">
  <defs><marker id="arr3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#4f46e5"/></marker></defs>
  <rect x="0" y="0" width="920" height="170" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <g font-size="10.5" text-anchor="middle">
    <rect x="18" y="48" width="166" height="68" rx="7" fill="#eef2ff" stroke="#4f46e5"/>
    <text x="101" y="74" font-weight="700" fill="#312e81">1. Open File in VS Code</text>
    <text x="101" y="92" fill="#475569" font-size="9.2" font-family="${SVG_FONT_MONO}">packages/core/</text>
    <text x="101" y="105" fill="#475569" font-size="9.2" font-family="${SVG_FONT_MONO}">nest-factory.ts</text>

    <line x1="184" y1="82" x2="212" y2="82" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#arr3)"/>

    <rect x="214" y="48" width="184" height="68" rx="7" fill="#eef2ff" stroke="#4f46e5"/>
    <text x="306" y="72" font-weight="700" fill="#312e81">2. Focal 1-Hop Ego Graph</text>
    <text x="306" y="90" fill="#475569" font-size="9.5">Upstream ← Focus → Downstream</text>
    <text x="306" y="104" fill="#475569" font-size="9.5">Clean ELK/Dagre Layout (15-40 nodes)</text>

    <line x1="398" y1="82" x2="426" y2="82" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#arr3)"/>

    <rect x="428" y="18" width="212" height="36" rx="6" fill="#ffffff" stroke="#6366f1"/>
    <text x="534" y="40" font-weight="600" fill="#312e81" font-size="10">Hop Slider: 1 → 2 → 3 Hops</text>

    <rect x="428" y="64" width="212" height="36" rx="6" fill="#ffffff" stroke="#6366f1"/>
    <text x="534" y="86" font-weight="600" fill="#312e81" font-size="10">Shortest Path: Fastify → Router</text>

    <rect x="428" y="110" width="212" height="36" rx="6" fill="#ffffff" stroke="#6366f1"/>
    <text x="534" y="132" font-weight="600" fill="#312e81" font-size="10">Scope Profile: Core Packages Only</text>

    <line x1="640" y1="82" x2="668" y2="82" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#arr3)"/>

    <rect x="670" y="44" width="230" height="76" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
    <text x="785" y="70" font-weight="700" fill="#065f46">3. Actionable Output</text>
    <text x="785" y="89" fill="#475569" font-size="9.5">Jump to exact file:line on click</text>
    <text x="785" y="104" fill="#047857" font-size="9.5" font-weight="600">or 'Ask Chat about this Subgraph'</text>
  </g>
</svg>`,

  prd_journey: `
<svg viewBox="0 0 920 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="${SVG_FONT_SANS}">
  <rect x="0" y="0" width="920" height="205" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="460" y="28" font-size="13.5" font-weight="700" fill="#0f172a" text-anchor="middle">End-to-End Developer Journey: Blast-Radius Plan Preview &amp; Pre-Flight Safety Gate</text>

  <!-- 4 Phases -->
  <g>
    <rect x="20" y="46" width="206" height="140" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="123" y="68" font-size="11.5" font-weight="700" fill="#1e3a8a" text-anchor="middle">1. Understand &amp; Draft</text>
    <text x="34" y="92" font-size="10" fill="#334155">• Prompt refactor in Chat</text>
    <text x="34" y="112" font-size="10" fill="#334155">• Agent writes plan to</text>
    <text x="42" y="126" font-size="9.2" fill="#1d4ed8" font-family="${SVG_FONT_MONO}">~/.code0/plans</text>
    <text x="34" y="148" font-size="10" fill="#334155">• YAML targets parsed</text>
    <text x="123" y="174" font-size="9.5" font-weight="700" fill="#059669" text-anchor="middle">Confidence: High (4.5/5)</text>

    <rect x="244" y="46" width="206" height="140" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="347" y="68" font-size="11.5" font-weight="700" fill="#065f46" text-anchor="middle">2. Visual Impact Review</text>
    <text x="258" y="92" font-size="10" fill="#334155">• Open Blast Radius tab</text>
    <text x="258" y="112" font-size="10" fill="#334155">• Inspect 1–2 hop subgraph</text>
    <text x="258" y="132" font-size="10" fill="#334155">• Click cross-repo cloud file</text>
    <text x="258" y="152" font-size="10" fill="#334155">• Verify 0 hedging phrases</text>
    <text x="347" y="174" font-size="9.5" font-weight="700" fill="#059669" text-anchor="middle">Confidence: Peak (5/5)</text>

    <rect x="468" y="46" width="206" height="140" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="571" y="68" font-size="11.5" font-weight="700" fill="#92400e" text-anchor="middle">3. Pre-Flight &amp; Run</text>
    <text x="482" y="92" font-size="10" fill="#334155">• Confirm 4-point Safety Gate</text>
    <text x="482" y="112" font-size="10" fill="#334155">• Auto-snapshot Git ref</text>
    <text x="482" y="132" font-size="10" fill="#334155">• Scoped writes unlocked</text>
    <text x="482" y="152" font-size="10" fill="#334155">• Coffee Mode runs Vitest</text>
    <text x="571" y="174" font-size="9.5" font-weight="700" fill="#059669" text-anchor="middle">Confidence: Safe (5/5)</text>

    <rect x="692" y="46" width="208" height="140" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="796" y="68" font-size="11.5" font-weight="700" fill="#4c1d95" text-anchor="middle">4. Audit &amp; Recovery</text>
    <text x="706" y="92" font-size="10" fill="#334155">• Review Pass/Fail checks</text>
    <text x="706" y="112" font-size="10" fill="#334155">• Confirm 100% Gate Audit</text>
    <text x="706" y="132" font-size="10" fill="#334155">• Commit in Git Tree OR</text>
    <text x="706" y="152" font-size="10" fill="#334155">• 1-Click Checkpoint Rollback</text>
    <text x="796" y="174" font-size="9.5" font-weight="700" fill="#059669" text-anchor="middle">Confidence: Total Control (5/5)</text>
  </g>
</svg>`,

  prd_sequence: `
<svg viewBox="0 0 920 350" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="${SVG_FONT_SANS}">
  <defs>
    <marker id="seqArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#1e293b"/></marker>
    <marker id="seqBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#2563eb"/></marker>
    <marker id="seqGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker>
  </defs>
  <rect x="0" y="0" width="920" height="350" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Actors -->
  <g font-size="11" font-weight="700" text-anchor="middle">
    <rect x="20" y="16" width="116" height="34" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="78" y="37" fill="#1e3a8a">Developer</text>

    <rect x="176" y="16" width="132" height="34" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="242" y="37" fill="#0f172a">Webview (Tasks)</text>

    <rect x="348" y="16" width="164" height="34" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <text x="430" y="37" fill="#065f46">Extension Host (Trusted)</text>

    <rect x="552" y="16" width="118" height="34" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="611" y="37" fill="#0f172a">Index API</text>

    <rect x="700" y="16" width="90" height="34" rx="6" fill="#fffbeb" stroke="#d97706"/>
    <text x="745" y="37" fill="#92400e">Local Git</text>

    <rect x="814" y="16" width="90" height="34" rx="6" fill="#fef2f2" stroke="#dc2626"/>
    <text x="859" y="37" fill="#991b1b">Agent CLI</text>
  </g>

  <!-- Lifelines -->
  <g stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 4">
    <line x1="78" y1="50" x2="78" y2="334"/>
    <line x1="242" y1="50" x2="242" y2="334"/>
    <line x1="430" y1="50" x2="430" y2="334"/>
    <line x1="611" y1="50" x2="611" y2="334"/>
    <line x1="745" y1="50" x2="745" y2="334"/>
    <line x1="859" y1="50" x2="859" y2="334"/>
  </g>

  <!-- Sequence Messages -->
  <g font-size="10" fill="#1e293b">
    <line x1="859" y1="78" x2="434" y2="78" stroke="#1e293b" stroke-width="1.4" marker-end="url(#seqArr)"/>
    <text x="646" y="72" text-anchor="middle">1. Write ~/.code0/plans/task-842.md (YAML targets)</text>

    <line x1="430" y1="108" x2="607" y2="108" stroke="#2563eb" stroke-width="1.4" marker-end="url(#seqBlue)"/>
    <text x="520" y="102" text-anchor="middle" fill="#1d4ed8">2. POST /index/blast-radius (hops=2)</text>

    <line x1="611" y1="136" x2="434" y2="136" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#seqBlue)"/>
    <text x="520" y="130" text-anchor="middle" fill="#1d4ed8">3. Subgraph + Cross-Repo + Flows + Risk Tier</text>

    <line x1="430" y1="162" x2="246" y2="162" stroke="#1e293b" stroke-width="1.4" marker-end="url(#seqArr)"/>
    <text x="338" y="156" text-anchor="middle">4. Render Blast-Radius Preview</text>

    <line x1="78" y1="190" x2="426" y2="190" stroke="#059669" stroke-width="1.6" marker-end="url(#seqGreen)"/>
    <text x="252" y="184" text-anchor="middle" font-weight="700" fill="#065f46">5. Approve + Confirm Pre-Flight Safety Gate (Coffee Mode)</text>

    <line x1="430" y1="220" x2="741" y2="220" stroke="#059669" stroke-width="1.6" marker-end="url(#seqGreen)"/>
    <text x="586" y="214" text-anchor="middle" font-weight="700" fill="#065f46">6. git stash create → refs/code0/checkpoints/task-842</text>

    <line x1="430" y1="248" x2="855" y2="248" stroke="#1e293b" stroke-width="1.4" marker-end="url(#seqArr)"/>
    <text x="646" y="242" text-anchor="middle">7. Unlock exact target_files &amp; verification allowlist</text>

    <line x1="859" y1="276" x2="246" y2="276" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#seqArr)"/>
    <text x="552" y="270" text-anchor="middle">8. Execute edits + Vitest checks → Render Verification Audit Card</text>

    <rect x="52" y="290" width="716" height="36" rx="5" fill="#fef2f2" fill-opacity="0.7" stroke="#fca5a5"/>
    <line x1="78" y1="312" x2="741" y2="312" stroke="#dc2626" stroke-width="1.5" marker-end="url(#seqArr)"/>
    <text x="410" y="306" text-anchor="middle" font-weight="700" fill="#991b1b">9. [Optional] One-Click Rollback → Host restores exact pre-run working tree</text>
  </g>
</svg>`,
};

const MERMAID_ORDER = [
  "quadrantChart",
  "proposal1_flow",
  "proposal2_flow",
  "proposal3_flow",
  "prd_journey",
  "prd_sequence",
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeSvgFonts(svgRaw) {
  return svgRaw
    .replace(
      /font-family="[^"]*(?:Segoe UI|Inter|Roboto|sans-serif)[^"]*"/gi,
      `font-family="${SVG_FONT_SANS}"`
    )
    .replace(
      /font-family="[^"]*(?:Consolas|Cascadia|monospace)[^"]*"/gi,
      `font-family="${SVG_FONT_MONO}"`
    );
}

function renderImage(altEscaped, srcEscaped) {
  const relPath = srcEscaped.replace(/&amp;/g, "&");
  const svgPath = path.join(SUBMISSION_DIR, relPath);
  if (fs.existsSync(svgPath) && path.extname(svgPath).toLowerCase() === ".svg") {
    const svgRaw = normalizeSvgFonts(fs.readFileSync(svgPath, "utf8"));
    return `<figure class="wireframe-box">${svgRaw}<figcaption>${altEscaped}</figcaption></figure>`;
  }
  return `<figure class="wireframe-box"><img src="${srcEscaped}" alt="${altEscaped}" /><figcaption>${altEscaped}</figcaption></figure>`;
}

function inlineFormat(rawText) {
  // 1. Protect inline code spans so asterisks/brackets inside code are never mangled
  const codeTokens = [];
  let text = rawText.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  // 2. Escape remaining HTML safely
  text = escapeHtml(text);

  // 3. Images: ![alt](src)
  text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) =>
    renderImage(alt, src)
  );

  // 4. External links: [label](https://...)
  text = text.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );

  // 5. Bold + Italic, Bold, Italic
  text = text.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "<em>$1</em>");

  // 6. Restore protected inline code spans
  text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)]);

  return text;
}

function splitTableRow(row) {
  return row
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cell.replace(/\\\|/g, "|").trim());
}

function parseTableAlignments(cells) {
  return cells.map((c) => {
    const t = c.replace(/\s+/g, "");
    if (t.startsWith(":") && t.endsWith(":")) return "center";
    if (t.endsWith(":")) return "right";
    return "left";
  });
}

function mdToHtml(md, mermaidState) {
  const lines = md.replace(/\r\n?/g, "\n").split("\n");
  const out = [];
  let i = 0;
  let inUl = false;
  let inOl = false;
  let inTable = false;
  let tableRows = [];

  function closeLists() {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      out.push("</ol>");
      inOl = false;
    }
  }

  function flushTable() {
    if (!inTable) return;
    const htmlTbl = ['<div class="table-wrap"><table>'];
    let alignments = [];

    if (tableRows.length >= 2) {
      const sepCells = splitTableRow(tableRows[1]);
      if (sepCells.every((c) => /^:?-+:?$/.test(c.replace(/\s+/g, "")))) {
        alignments = parseTableAlignments(sepCells);
      }
    }

    tableRows.forEach((row, idx) => {
      const cells = splitTableRow(row);
      if (idx === 1 && cells.every((c) => /^:?-+:?$/.test(c.replace(/\s+/g, "")))) {
        return;
      }
      const tag = idx === 0 ? "th" : "td";
      const rendered = cells
        .map((c, colIdx) => {
          const align = alignments[colIdx];
          const style = align && align !== "left" ? ` style="text-align:${align}"` : "";
          return `<${tag}${style}>${inlineFormat(c)}</${tag}>`;
        })
        .join("");

      if (idx === 0) {
        htmlTbl.push(`<thead><tr>${rendered}</tr></thead><tbody>`);
      } else {
        htmlTbl.push(`<tr>${rendered}</tr>`);
      }
    });

    htmlTbl.push("</tbody></table></div>");
    out.push(htmlTbl.join(""));
    inTable = false;
    tableRows = [];
  }

  while (i < lines.length) {
    const line = lines[i];
    const stripped = line.trim();

    // Fenced code blocks (convert Mermaid blocks to crisp inline vector SVGs)
    if (stripped.startsWith("```")) {
      closeLists();
      flushTable();
      const lang = stripped.slice(3).trim().toLowerCase();
      const blockLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        blockLines.push(lines[i]);
        i += 1;
      }
      if (lang === "mermaid") {
        const key = MERMAID_ORDER[mermaidState.count];
        mermaidState.count += 1;
        if (key && SVG_DIAGRAMS[key]) {
          out.push(`<div class="diagram-box">${SVG_DIAGRAMS[key]}</div>`);
        } else {
          out.push(`<pre><code>${escapeHtml(blockLines.join("\n"))}</code></pre>`);
        }
      } else {
        const cls = lang ? ` class="lang-${escapeHtml(lang)}"` : "";
        out.push(`<pre><code${cls}>${escapeHtml(blockLines.join("\n"))}</code></pre>`);
      }
      i += 1;
      continue;
    }

    // Markdown table row
    if (
      stripped.startsWith("|") &&
      stripped.endsWith("|") &&
      stripped.slice(1, -1).includes("|")
    ) {
      closeLists();
      inTable = true;
      tableRows.push(stripped);
      i += 1;
      continue;
    } else {
      flushTable();
    }

    // Blank line
    if (!stripped) {
      closeLists();
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(stripped)) {
      closeLists();
      out.push("<hr />");
      i += 1;
      continue;
    }

    // Headings
    const hm = stripped.match(/^(#{1,6})\s+(.*)$/);
    if (hm) {
      closeLists();
      const lvl = hm[1].length;
      out.push(`<h${lvl}>${inlineFormat(hm[2])}</h${lvl}>`);
      i += 1;
      continue;
    }

    // Blockquotes -> Callout box
    if (stripped.startsWith(">")) {
      closeLists();
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>+\s?/, ""));
        i += 1;
      }
      out.push(
        `<div class="callout">${quoteLines.map((q) => inlineFormat(q)).join("<br />")}</div>`
      );
      continue;
    }

    // Unordered list / Task checkbox list
    const um = stripped.match(/^[-*]\s+(.*)$/);
    if (um) {
      if (inOl) {
        out.push("</ol>");
        inOl = false;
      }
      if (!inUl) {
        out.push("<ul>");
        inUl = true;
      }
      let item = um[1];
      let prefix = "";
      let liClass = "";
      if (/^\[ \]\s*/.test(item)) {
        item = item.replace(/^\[ \]\s*/, "");
        prefix = '<span class="chk" aria-hidden="true">☐</span> ';
        liClass = ' class="task-item"';
      } else if (/^\[x\]\s*/i.test(item)) {
        item = item.replace(/^\[x\]\s*/i, "");
        prefix = '<span class="chk done" aria-hidden="true">☑</span> ';
        liClass = ' class="task-item"';
      }
      out.push(`<li${liClass}>${prefix}${inlineFormat(item)}</li>`);
      i += 1;
      continue;
    }

    // Ordered list
    const om = stripped.match(/^\d+\.\s+(.*)$/);
    if (om) {
      if (inUl) {
        out.push("</ul>");
        inUl = false;
      }
      if (!inOl) {
        out.push("<ol>");
        inOl = true;
      }
      out.push(`<li>${inlineFormat(om[1])}</li>`);
      i += 1;
      continue;
    }

    // Standalone image line
    if (/^!\[[^\]]*\]\([^)]+\)$/.test(stripped)) {
      closeLists();
      out.push(inlineFormat(stripped));
      i += 1;
      continue;
    }

    // Paragraph
    closeLists();
    const para = [stripped];
    i += 1;
    while (i < lines.length) {
      const nxt = lines[i].trim();
      if (
        !nxt ||
        nxt.startsWith("#") ||
        nxt.startsWith("|") ||
        nxt.startsWith(">") ||
        nxt.startsWith("```") ||
        /^[-*]\s+/.test(nxt) ||
        /^\d+\.\s+/.test(nxt) ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(nxt) ||
        /^!\[[^\]]*\]\([^)]+\)$/.test(nxt)
      ) {
        break;
      }
      para.push(nxt);
      i += 1;
    }
    out.push(`<p>${inlineFormat(para.join(" "))}</p>`);
  }

  closeLists();
  flushTable();
  return out.join("\n");
}

function build() {
  const sections = [
    ["01_Product_Experience_Report.md", "section-1"],
    ["02_Code0_Usage_Reflection.md", "section-2"],
    ["03_Problem_Research_and_Opportunities.md", "section-3"],
    ["04_Feature_Proposals.md", "section-4"],
    ["05_PRD_Flagship_Feature.md", "section-5"],
  ];

  const mermaidState = { count: 0 };
  const bodyParts = sections.map(([fname, secId]) => {
    const filePath = path.join(SUBMISSION_DIR, fname);
    const mdText = fs.readFileSync(filePath, "utf8");
    return `<section id="${secId}" class="doc-section">\n${mdToHtml(mdText, mermaidState)}\n</section>`;
  });

  const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Frigga Cloud PM Intern Challenge — Code0 Submission (Chunduru Venkata Udaya Karthikeya)</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  :root {
    --font-sans: "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    --font-mono: "Geist Mono", "Cascadia Code", Consolas, monospace;
    --ink: #0f172a;
    --ink-muted: #475569;
    --border: #e2e8f0;
    --accent: #2563eb;
    --accent-dark: #1e3a8a;
  }

  @page {
    size: A4;
    margin: 15mm 14mm 16mm 14mm;
  }

  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: var(--font-sans);
    color: var(--ink);
    background: #ffffff;
    line-height: 1.56;
    font-size: 10.1pt;
    margin: 0;
    padding: 0;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  }

  .page-container {
    max-width: 960px;
    margin: 0 auto;
    padding: 24px 30px 48px;
  }

  @media print {
    .page-container { max-width: none; padding: 0; }
    .doc-section { page-break-before: always; break-before: page; }
    .cover-page { page-break-after: always; break-after: page; min-height: 258mm; }
    h1, h2, h3, h4 { page-break-after: avoid; break-after: avoid; }
    table, figure, .diagram-box, .callout, pre { page-break-inside: avoid; break-inside: avoid; }
  }

  /* Cover Page */
  .cover-page {
    min-height: 92vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 38px 40px;
    border: 1.5px solid var(--border);
    border-radius: 14px;
    background: linear-gradient(180deg, #090d16 0%, #172033 42%, #ffffff 42%, #ffffff 100%);
    margin-bottom: 32px;
  }
  .cover-top {
    color: #f8fafc;
    padding-bottom: 24px;
  }
  .cover-badge {
    display: inline-block;
    background: var(--accent);
    color: #ffffff;
    font-size: 8.5pt;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 18px;
  }
  .cover-title {
    font-size: 26pt;
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.14;
    margin: 0 0 12px 0;
    color: #ffffff;
    border: none;
    padding: 0;
  }
  .cover-sub {
    font-size: 11.4pt;
    font-weight: 400;
    color: #cbd5e1;
    margin: 0;
    max-width: 680px;
    line-height: 1.5;
  }
  .cover-sub code {
    background: rgba(255, 255, 255, 0.12);
    color: #f8fafc;
    border-color: rgba(255, 255, 255, 0.2);
  }
  .cover-meta {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px 24px;
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    padding: 18px 22px;
    margin-top: 26px;
  }
  .meta-item label {
    display: block;
    font-size: 7.8pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: #64748b;
    margin-bottom: 3px;
  }
  .meta-item span {
    font-size: 10pt;
    font-weight: 600;
    color: var(--ink);
  }
  .toc-box {
    margin-top: 22px;
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 18px 22px;
    background: #ffffff;
  }
  .toc-box h3 {
    margin: 0 0 10px 0;
    font-size: 10pt;
    font-weight: 700;
    color: var(--accent-dark);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .toc-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .toc-list li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 7px 0;
    border-bottom: 1px dashed var(--border);
    font-size: 9.8pt;
  }
  .toc-list li:last-child { border-bottom: none; }
  .toc-list a {
    color: var(--ink);
    text-decoration: none;
  }
  .toc-list a:hover {
    color: var(--accent);
  }
  .toc-tag {
    flex-shrink: 0;
    font-size: 8.2pt;
    font-weight: 600;
    color: var(--accent);
    background: #eff6ff;
    padding: 2px 9px;
    border-radius: 999px;
  }
  .cover-footer {
    margin-top: 22px;
    font-size: 8.8pt;
    color: #64748b;
    border-top: 1px solid var(--border);
    padding-top: 12px;
    display: flex;
    justify-content: space-between;
  }

  /* Typography */
  h1 {
    font-size: 18.5pt;
    font-weight: 800;
    letter-spacing: -0.025em;
    color: var(--ink);
    border-bottom: 2.5px solid var(--accent);
    padding-bottom: 6px;
    margin: 10px 0 14px 0;
  }
  h2 {
    font-size: 13pt;
    font-weight: 700;
    letter-spacing: -0.015em;
    color: var(--accent-dark);
    margin: 22px 0 8px 0;
    padding-bottom: 4px;
    border-bottom: 1px solid var(--border);
  }
  h3 {
    font-size: 11pt;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: var(--ink);
    margin: 15px 0 6px 0;
  }
  h4 {
    font-size: 10.1pt;
    font-weight: 700;
    color: #334155;
    margin: 12px 0 4px 0;
  }
  p { margin: 6px 0 10px 0; }
  ul, ol { margin: 6px 0 11px 0; padding-left: 22px; }
  li { margin-bottom: 4.5px; }
  li.task-item {
    list-style: none;
    margin-left: -18px;
  }
  a {
    color: var(--accent);
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
  code {
    font-family: var(--font-mono);
    font-size: 8.6pt;
    background: #f1f5f9;
    color: var(--ink);
    padding: 1.5px 5px;
    border-radius: 4px;
    border: 1px solid var(--border);
  }
  pre {
    background: #0f172a;
    color: #e2e8f0;
    padding: 12px 15px;
    border-radius: 8px;
    overflow-x: auto;
    margin: 12px 0 15px;
    font-size: 8.6pt;
    line-height: 1.5;
  }
  pre code {
    background: transparent;
    color: inherit;
    border: none;
    padding: 0;
    font-size: inherit;
  }
  hr {
    border: none;
    border-top: 1px solid var(--border);
    margin: 18px 0;
  }

  /* Tables */
  .table-wrap {
    margin: 12px 0 18px 0;
    overflow-x: auto;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.9pt;
    font-variant-numeric: tabular-nums;
  }
  thead th {
    background: #0f172a;
    color: #ffffff;
    font-weight: 600;
    text-align: left;
    padding: 8px 10px;
    border-bottom: 1px solid #0f172a;
  }
  tbody td {
    padding: 7px 10px;
    border-top: 1px solid #e2e8f0;
    border-right: 1px solid #e2e8f0;
    vertical-align: top;
  }
  tbody td:last-child { border-right: none; }
  tbody tr:nth-child(even) { background: #f8fafc; }

  /* Callouts, Diagrams, Wireframes */
  .callout {
    background: #eff6ff;
    border-left: 4px solid var(--accent);
    padding: 11px 15px;
    border-radius: 0 8px 8px 0;
    margin: 12px 0 14px;
    font-size: 9.5pt;
    color: #1e293b;
  }
  .diagram-box {
    margin: 14px 0 18px 0;
    text-align: center;
  }
  .diagram-box svg {
    display: block;
    width: 100%;
    height: auto;
  }
  .wireframe-box {
    margin: 16px 0 20px 0;
    padding: 10px;
    background: #0f172a;
    border-radius: 10px;
    border: 1px solid #334155;
    text-align: center;
  }
  .wireframe-box svg,
  .wireframe-box img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 6px;
  }
  .wireframe-box figcaption {
    color: #cbd5e1;
    font-size: 8.7pt;
    margin-top: 8px;
    font-style: italic;
  }
  .chk {
    font-weight: 700;
    color: var(--accent);
    margin-right: 3px;
  }
  .chk.done {
    color: #059669;
  }
</style>
</head>
<body>
<div class="page-container">

  <div class="cover-page">
    <div class="cover-top">
      <div class="cover-badge">Frigga Cloud · Product Management Intern Challenge</div>
      <h1 class="cover-title">CodeZero AI IDE (Code0)<br />Product Exploration, Strategy &amp; Flagship PRD</h1>
      <p class="cover-sub">A developer-first product critique, 12-opportunity prioritized roadmap, three engineering feature proposals, and a complete PRD with user flows &amp; UI wireframes for CodeZero AI IDE (<code>frigga.code0</code>).</p>
    </div>

    <div>
      <div class="cover-meta">
        <div class="meta-item"><label>Candidate</label><span>Chunduru Venkata Udaya Karthikeya</span></div>
        <div class="meta-item"><label>Target Role</label><span>Product Management Intern — Frigga Cloud</span></div>
        <div class="meta-item"><label>Product Evaluated</label><span>CodeZero AI IDE (<code>frigga.code0</code>)</span></div>
        <div class="meta-item"><label>Explored Public Repository</label><span><a href="https://github.com/nestjs/nest" target="_blank" rel="noopener noreferrer">github.com/nestjs/nest</a> (v12.7.2+, commit <code>f91d8be</code>)</span></div>
      </div>

      <div class="toc-box">
        <h3>Submission Contents &amp; Rubric Mapping</h3>
        <ul class="toc-list">
          <li><a href="#section-1"><strong>Section 1.</strong> Product Experience Report &amp; Architecture Critique</a><span class="toc-tag">Product Understanding (15%)</span></li>
          <li><a href="#section-2"><strong>Section 2.</strong> Code0 Usage Reflection — 5 Verified Examples</a><span class="toc-tag">AI Exploration &amp; Proof</span></li>
          <li><a href="#section-3"><strong>Section 3.</strong> Developer Research, 12 Opportunities, RICE Matrix &amp; Roadmap</a><span class="toc-tag">Research (15%) + Roadmap (10%)</span></li>
          <li><a href="#section-4"><strong>Section 4.</strong> Three Feature Proposals (Blast-Radius Gate, Functions v2, Graph v2)</a><span class="toc-tag">Innovation (20%) + Impact (15%)</span></li>
          <li><a href="#section-5"><strong>Section 5.</strong> Complete Flagship PRD — Blast-Radius Plan Preview &amp; Pre-Flight Safety Gate</a><span class="toc-tag">Docs (15%) + Feasibility (10%)</span></li>
        </ul>
      </div>
    </div>

    <div class="cover-footer">
      <span>Prepared for Frigga Cloud Labs · Evaluation Submission</span>
      <span>Includes Interactive Flows &amp; 3 Custom VS Code UI Wireframes</span>
    </div>
  </div>

  ${bodyParts.join("\n")}

</div>
</body>
</html>
`;

  const outHtml = path.join(SUBMISSION_DIR, "Code0_PM_Challenge_Submission.html");
  fs.writeFileSync(outHtml, fullHtml, "utf8");
  const size = fs.statSync(outHtml).size;
  console.log(
    `Wrote ${outHtml} (${size.toLocaleString()} bytes), mermaid diagrams converted: ${mermaidState.count}`
  );
}

build();