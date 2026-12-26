export const GITHUB_URL = 'https://github.com/HarshKumar100/NightShift';

export const PIPELINE_STEPS = [
  {
    step: '01',
    name: 'Scout',
    description:
      'Hosted on Omega (with plain-JS fallback), Scout fetches open issues from the SonarCloud Web API (/api/issues/search, paginated) or bundled sample issues in demo mode.',
  },
  {
    step: '02',
    name: 'Filter',
    description:
      'Drops anything outside the trust guardrails before it is considered. Nothing above allowed severities is ever attempted.',
  },
  {
    step: '03',
    name: 'Rank',
    description:
      'Highest severity first, then cheapest effort first—a pure function that never touches disk, so a stop still leaves finished work.',
  },
  {
    step: '04',
    name: 'Fix',
    description:
      'One issue at a time. The Omega-hosted Fixer runs Tirion CLI headless against that single file in live mode, or deterministic rewrites in demo mode.',
  },
  {
    step: '05',
    name: 'Verify',
    description:
      'The Omega-hosted Verifier runs your own test command (VERIFY_COMMAND) after every single fix. Behaviour is proven, never assumed.',
  },
  {
    step: '06',
    name: 'Revert',
    description:
      'If tests fail, the change is rolled back automatically via git, logged with the failure reason, and the crew moves on.',
  },
  {
    step: '07',
    name: 'Checkpoint',
    description:
      'Writes run state atomically to checkpoint.json after every issue so a killed process resumes cleanly with --resume.',
  },
  {
    step: '08',
    name: 'Stop',
    description:
      'Halts cleanly on the fix budget, time budget, empty queue, or OS signal—whichever comes first.',
  },
  {
    step: '09',
    name: 'Report',
    description:
      'Generates report.md and a self-contained report.html with fixed, failed, skipped issues, budget consumed, and next-run advice.',
  },
];

export const GUARDRAILS = [
  {
    title: 'Smallest Possible Change',
    tag: 'Prompt & Scope',
    description:
      'Change only the target file, make the minimal edit that clears the issue, never reformat unrelated lines, and never rename public symbols.',
  },
  {
    title: 'Severity Trust Ladder',
    tag: 'MINOR & MAJOR Default',
    description:
      'CRITICAL and BLOCKER are refused outright unless ALLOW_UNSAFE_SEVERITIES=true is explicitly set alongside ALLOWED_SEVERITIES.',
  },
  {
    title: 'One File Per Fix',
    tag: 'MAX_FILES_PER_FIX=1',
    description:
      'If a fix touches any file outside the issue’s file, the entire change is reverted immediately and recorded as blocked (out-of-scope).',
  },
  {
    title: 'Behaviour Proven by Tests',
    tag: 'VERIFY_COMMAND',
    description:
      'Your test suite runs after every single fix. Any non-zero exit code automatically reverts the file and continues to the next issue.',
  },
  {
    title: 'Hard Budget Stops',
    tag: 'Fix & Time Caps',
    description:
      'MAX_FIXES_PER_RUN, MAX_MINUTES_PER_RUN, and MAX_FILES_PER_FIX enforce strict boundaries so the agent stops cleanly and reports.',
  },
  {
    title: 'Append-Only Audit Log',
    tag: 'audit.jsonl',
    description:
      'Every timestamp, issue key, file, action, result, and duration is appended to JSONL. No line is ever rewritten. Secrets stay in .env.',
  },
];

export const DEMO_OUTPUT = `> nightshift@1.0.0 demo
> node src/index.mjs --demo

Run:      20261226-021934-c9aa
Run dir:  .../NightShift/runs/20261226-021934-c9aa
Mode:     demo
Verify:   node --test sample-target/test/order-utils.test.mjs
Budget:   3 fixes, 20 minutes, 1 file(s) per fix

Agents:   Omega crew (@future-agi/omega@1.12.0)

Scouted:  8 fetched, 6 in scope, 2 skipped by guardrails

-> AXk9Q01demoS3504a MAJOR javascript:S3504 sample-target/order-utils.mjs:7  rank #1: severity MAJOR, effort 5min
   fixed and verified by "node --test sample-target/test/order-utils.test.mjs" (8.0s)
-> AXk9Q02demoS3504b MAJOR javascript:S3504 sample-target/order-utils.mjs:10  rank #2: severity MAJOR, effort 5min
   fixed and verified by "node --test sample-target/test/order-utils.test.mjs" (8.0s)
-> AXk9Q03demoS1172 MAJOR javascript:S1172 sample-target/price-calc.mjs:6  rank #3: severity MAJOR, effort 10min
   fixed and verified by "node --test sample-target/test/order-utils.test.mjs" (8.0s)

=== Run summary ===
Stop reason:  budget
Fixed:        3
Failed:       0
Skipped:      5
Pending:      0
Budget used:  3/3 fixes, 0.47 minutes
Report:       .../runs/20261226-021934-c9aa/report.md
Report:       .../runs/20261226-021934-c9aa/report.html
Checkpoint:   .../runs/20261226-021934-c9aa/checkpoint.json
Audit log:    .../runs/20261226-021934-c9aa/audit.jsonl (17 records)`;

export const DIFF_OUTPUT = `$ git diff -- sample-target

--- a/sample-target/order-utils.mjs
+++ b/sample-target/order-utils.mjs
@@ -4,7 +4,7 @@
-var ORDER_STATUS = 'OPEN';
+let ORDER_STATUS = 'OPEN';

-  var total = 0;
+  let total = 0;

--- a/sample-target/price-calc.mjs
+++ b/sample-target/price-calc.mjs
@@ -6,1 +6,1 @@
-export function roundToCents(value, digits) {
+export function roundToCents(value) {`;

export const FAILURE_MATRIX = [
  {
    situation: 'Fix makes the tests fail',
    action: 'Reverts the file (git-backed), records failed with test failure reason, continues.',
  },
  {
    situation: 'Fix touches a file outside the issue',
    action: 'Reverts the whole change, records blocked (out-of-scope), continues.',
  },
  {
    situation: 'Fix makes no change on disk',
    action: 'Records failed (no-change) and moves to the next issue.',
  },
  {
    situation: 'Fix changes > MAX_FILES_PER_FIX',
    action: 'Reverts all edits, records blocked (too-many-files), continues.',
  },
  {
    situation: 'Tirion is missing or times out',
    action: 'Records failed (TIRION_BIN not found / timeout), continues.',
  },
  {
    situation: 'Process is killed mid-run',
    action: 'Atomic checkpoint.json remains intact; re-run with --resume to continue.',
  },
];

export const CONFIG_HIGHLIGHTS = [
  { key: 'SONAR_TOKEN', def: '(required)', desc: 'SonarCloud API token. Never echoed or written to audit logs.' },
  { key: 'SONAR_PROJECT_KEY', def: '(required)', desc: 'Your SonarCloud project key to fetch open issues for.' },
  { key: 'OMEGA_BACKEND', def: 'google', desc: 'Configured Omega backend hosting Scout, Fixer & Verifier.' },
  { key: 'ALLOWED_SEVERITIES', def: 'MINOR,MAJOR', desc: 'Severities the crew may attempt.' },
  { key: 'ALLOW_UNSAFE_SEVERITIES', def: 'false', desc: 'Must be true to allow CRITICAL / BLOCKER.' },
  { key: 'MAX_FIXES_PER_RUN', def: '3', desc: 'Hard stop on fixes per run (1–50).' },
  { key: 'MAX_MINUTES_PER_RUN', def: '20', desc: 'Hard stop on wall-clock runtime.' },
  { key: 'VERIFY_COMMAND', def: 'npm test', desc: 'Your test command, executed after every fix.' },
];

export const REPO_LAYOUT = [
  { path: 'src/index.mjs', role: 'CLI: --demo, --dry-run, --resume, budgets, exit codes' },
  { path: 'src/scout.mjs', role: 'SonarCloud Web API fetch with pagination & demo source' },
  { path: 'src/rank.mjs', role: 'Pure severity-then-effort ranking function' },
  { path: 'src/fixer.mjs', role: 'Tirion headless (live) / deterministic rewrites (demo)' },
  { path: 'src/verifier.mjs', role: 'Runs VERIFY_COMMAND, reverts via git on failure' },
  { path: 'src/omega-agent.mjs', role: 'Omega Scout/Fixer/Verifier with plain-JS fallback' },
  { path: 'src/checkpoint.mjs', role: 'Atomic save/load & resume state' },
  { path: 'src/audit.mjs', role: 'Append-only JSONL audit log' },
  { path: 'src/report.mjs', role: 'Generates report.md & self-contained report.html' },
];
