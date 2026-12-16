// Checks the shared labels, WORKFLOW.md and the reusable workflows that every consumer
// calls. Run with `node --test scripts/*.test.mjs`.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const unquote = (value) => value.trim().replace(/^"(.*)"$/, "$1");

const [labelsPart, retiredPart] = read("labels.yml").split(/^retired:$/m);
const labels = [...labelsPart.matchAll(/^ {2}- name: (.+)\n {4}color: (.+)$/gm)].map(([, name, color]) => ({
  name: unquote(name),
  color: unquote(color),
}));
const retired = [...retiredPart.matchAll(/^ {2}- name: (.+)$/gm)].map(([, name]) => unquote(name));
const names = labels.map((label) => label.name);

test("labels have unique names and six-digit hex colours, and none is also retired", () => {
  assert.ok(labels.length > 0);
  assert.equal(new Set(names).size, names.length);
  for (const { color } of labels) assert.match(color, /^[0-9a-f]{6}$/);
  for (const name of retired) assert.ok(!names.includes(name), `${name} is both a label and retired`);
});

const workflow = read("WORKFLOW.md");

test("WORKFLOW.md documents every label and names no other", () => {
  for (const name of names) assert.ok(workflow.includes(`\`${name}\``), `${name} is not in WORKFLOW.md`);
  for (const [, name] of workflow.matchAll(/`((?:needs|ready)-[a-z-]+|urgent)`/g)) {
    assert.ok(names.includes(name), `WORKFLOW.md names ${name}, which is not in labels.yml`);
  }
  for (const name of retired) assert.ok(!workflow.includes(`\`${name}\``), `WORKFLOW.md names retired ${name}`);
});

const skills = readdirSync(new URL("../skills/", import.meta.url)).map((name) => `skills/${name}/SKILL.md`);
const shared = ["WORKFLOW.md", "PRIO.md", ...skills];

// skills-check.yml reads the entries from this list and fails a consumer
// whose AGENTS.md lacks one, so every entry the workflow or a skill refers to
// is listed.
test("every Factory section entry WORKFLOW.md or a skill refers to is in its list", () => {
  const [, after] = workflow.split(/^## The Factory section$/m);
  const [list] = after.split(/^## /m);
  const listed = [...list.matchAll(/^- \*\*([^*]+):\*\*/gm)].map(([, name]) => name);
  assert.ok(listed.length > 0);
  for (const path of shared) {
    for (const [, name] of read(path).matchAll(/Factory\s+section['’]s\s+\*\*([^*]+)\*\*/g)) {
      assert.ok(listed.includes(name), `${path}: ${name} is not in the Factory section list`);
    }
  }
});

// The PR review loop's Limits own the fix-round budget. Any other place
// that counts rounds drifts when the budget changes, so it says "the last"
// or "another" instead.
test("WORKFLOW.md counts fix rounds only in the PR review loop's Limits", () => {
  const count = String.raw`(?:two|three|four|five|six|first|second|third|fourth|fifth|sixth|\d+(?:st|nd|rd|th)?)`;
  const budget = new RegExp(String.raw`at most \*\*${count} automatic fix rounds\*\*`, "g");
  const text = workflow.replace(/\s+/g, " ");
  assert.equal(text.match(budget)?.length, 1, "the Limits name the budget once");
  const rest = text.replace(budget, "");
  const counted = rest.match(new RegExp(String.raw`\b${count} (?:automatic )?(?:fix )?rounds?\b`, "gi")) ?? [];
  assert.deepEqual(counted, []);
});

// WORKFLOW.md owns how many review subagents a size gets (Issues, Size
// scales the process, and Review). A skill that counts them too drifts when
// the workflow changes, so it follows WORKFLOW.md's Review instead.
test("no skill counts review subagents", () => {
  const counted = /\b(?:one|two|three|four|five|\d+)\s+(?:\w+\s+)?review subagents?\b|\|\s*Review subagents\s*\|/gi;
  for (const path of skills) {
    assert.deepEqual({ path, counted: read(path).replace(/\s+/g, " ").match(counted) ?? [] }, { path, counted: [] });
  }
});

// Cloud sessions refuse GitHub GraphQL, which gh issue, gh pr and gh search
// go through, so the workflow and the skills write every GitHub step as a
// gh api REST call (scheduled-agent-design skill).
test("WORKFLOW.md and the skills name no gh issue, gh pr, gh search or GraphQL command", () => {
  const refused =
    /\bgh(?:\s+-{1,2}[\w-]+(?:[\s=][^\s-]\S*)?)*\s+(?:(?:issue|pr)\s+\w+|search\s+\w+|api(?:\s+-{1,2}[\w-]+(?:[\s=][^\s-]\S*)?)*\s+graphql)\b/g;
  for (const path of shared) assert.deepEqual({ path, named: read(path).match(refused) ?? [] }, { path, named: [] });
});

// The skills name the workflow labels too.
test("every label a skill names exists, and none is retired", () => {
  for (const path of skills) {
    const text = read(path);
    for (const [, name] of text.matchAll(/\b((?:needs|ready)-[a-z]+(?:-[a-z]+)*)\b/g)) {
      assert.ok(names.includes(name), `${path} names ${name}, which is not in labels.yml`);
    }
    for (const name of retired) assert.ok(!text.includes(`\`${name}\``), `${path} names retired ${name}`);
  }
});

const triage = read(".github/workflows/triage-on-comment.yml");

test("triage-on-comment filters on labels that exist", () => {
  const used = [...triage.matchAll(/labels\.\*\.name, '([^']+)'/g)].map(([, name]) => name);
  assert.ok(used.length > 0);
  for (const name of used) assert.ok(names.includes(name), `${name} is not in labels.yml`);
});

// Issue text must not reach a shell: Bash and both token paths are denied,
// and nothing but reads of the checkout and the sibling clone and the GitHub
// MCP tools the prompt names is allowed. Both flags accumulate at runtime, so
// every occurrence counts. Subagents are denied too: the triage skill leaves
// a design pass to the scheduled run.
test("triage-on-comment denies Bash and allows only reads and GitHub MCP tools", () => {
  const rules = (flag) =>
    [...triage.matchAll(new RegExp(`--${flag} "([^"]+)"`, "g"))].flatMap(([, list]) => list.split(","));
  const denied = rules("disallowed-tools");
  for (const rule of ["Bash", "Agent", "Task", "Read(./.git/**)", "Read(//proc/**)"]) {
    assert.ok(denied.includes(rule), `${rule} is not denied`);
  }
  assert.deepEqual(rules("allowed-tools"), [
    "Read(./**)${{ steps.sibling.outputs.read }}",
    "mcp__github__get_issue",
    "mcp__github__get_issue_comments",
    "mcp__github__list_issues",
    "mcp__github__search_issues",
    "mcp__github__list_sub_issues",
    "mcp__github__list_issue_types",
    "mcp__github__get_pull_request",
    "mcp__github__list_pull_requests",
    "mcp__github__search_pull_requests",
    "mcp__github__add_issue_comment",
    "mcp__github__update_issue",
  ]);
  assert.match(triage, /echo "read=,Read\(\/\$target\/\*\*\)"/);
  // In the action's default auto mode the allow list is not strict.
  assert.match(triage, /--permission-mode acceptEdits/);
});

// PR comments from anyone reach the review's prompt, so it may not change the
// branch or read the tokens, its allow list must be strict, and it may only
// read through the GitHub MCP server and comment inline.
test("the review can't write, push or read the tokens", () => {
  const review = read(".github/workflows/review.yml");
  assert.match(review, /--permission-mode acceptEdits/);
  const denied = [...review.matchAll(/--disallowed-tools "([^"]+)"/g)].flatMap(([, list]) => list.split(","));
  // Bash outright: a consumer's .claude/settings.json may allow all of it.
  for (const rule of ["Bash", "Edit", "Write", "Read(./.git/**)", "Read(//proc/**)"]) {
    assert.ok(denied.includes(rule), `${rule} is not denied`);
  }
  const allowed = [...review.matchAll(/--allowed-tools "([^"]+)"/g)].flatMap(([, list]) => list.split(","));
  for (const tool of allowed) {
    assert.match(tool, /^mcp__github(_inline_comment__create_inline_comment|__(get|search)_\w+)$/, tool);
  }
});

// issue_comment runs with the secrets, so a fork's PR is reviewed only when a
// maintainer's /claude-review comment asks, the fork's code is never checked
// out by the workflow, and only that run allows forks and gets the run's own
// token in place of the App's, whose OIDC request token it never holds.
test("the review takes a fork's PR only on a maintainer's /claude-review comment", () => {
  const review = read(".github/workflows/review.yml");
  assert.ok(!review.includes("pull_request_target:"), "review.yml names pull_request_target as a trigger");
  const [, condition] = review.match(/^ {4}if: >-\n((?: {6}.*\n)+)/m);
  const comment = condition.split("||").find((part) => part.includes("issue_comment"));
  assert.match(comment, /github\.event\.action == 'created'/);
  assert.match(comment, /github\.event\.issue\.pull_request &&/);
  assert.match(comment, /github\.event\.issue\.state == 'open'/);
  assert.match(comment, /startsWith\(github\.event\.comment\.body, '\/claude-review'\)/);
  assert.match(comment, /\["OWNER","MEMBER","COLLABORATOR"\]'\), github\.event\.comment\.author_association/);
  assert.match(review, /^ {10}allow_fork_prs: \$\{\{ github\.event_name == 'issue_comment' \}\}$/m);
  assert.match(
    review,
    /^ {10}github_token: \$\{\{ github\.event_name == 'issue_comment' && github\.token \|\| '' \}\}$/m,
  );
  for (const [, options] of review.matchAll(/uses: actions\/checkout@\S+.*\n((?: {8}.*\n)*)/g)) {
    assert.doesNotMatch(options, /\bref:/, "a checkout names a ref");
  }
  // The restored .mcp.json still runs files from the PR's head, so the review
  // starts only the MCP servers the action passes itself.
  assert.match(review, /^ {12}--strict-mcp-config$/m);
});

// Consumers run these workflows with their own secrets, so an action may move
// only when a factory PR moves it. claude-code-action is the exception: its
// releases bring the Claude Code version that newer models need.
test("every action is pinned by commit", () => {
  for (const file of readdirSync(new URL("../.github/workflows/", import.meta.url))) {
    for (const [, action] of read(`.github/workflows/${file}`).matchAll(/^\s+(?:- )?uses: (\S+)/gm)) {
      if (action === "anthropics/claude-code-action@v1") continue;
      assert.match(action, /@[0-9a-f]{40}$/, `${file}: ${action}`);
    }
  }
});

// deploy-steps.yml's script, run on sample PR descriptions: only an unticked
// before-merge step under ## Deploy, outside an HTML comment, fails it.
test("deploy-steps fails only on an open before-merge step under Deploy", () => {
  const [, block] = read(".github/workflows/deploy-steps.yml").match(/^ {8}run: \|\n((?: {10}.*\n|\n)+)/m);
  const script = block.replace(/^ {10}/gm, "");
  const passes = (body) => spawnSync("bash", ["-eo", "pipefail", "-c", script], { env: { ...process.env, BODY: body } }).status === 0;
  const template = `## Deploy\n\n<!--\nA step: "- [ ] before merge: …"\n- [ ] before merge: example\n-->\n\n- **You:** <!-- "- [ ] before merge: …" -->\n`;
  assert.ok(passes(""), "an empty description");
  assert.ok(passes(template), "the template's own example");
  assert.ok(passes("## Deploy\n\n- **You:**\n  - [x] before merge: back up\n  - [ ] after merge: check the version\n"));
  assert.ok(passes("## Acceptance criteria\n\n- [ ] before merge: not a deploy step\n\n## Deploy\n\n- **You:** None.\n"));
  assert.ok(passes("## Deploy\n\n- **You:** None.\n\n## Notes\n\n- [ ] before merge: after the section\n"));
  assert.ok(passes("## Deployment\n\n- [ ] before merge: another heading\n"));
  assert.ok(!passes("## Deploy\n\n- **You:**\n\t- [ ] before merge: tab-indented\n"));
  assert.ok(!passes("## Deploy\n\n- **You:**\n  - [ ] before merge: back up\n"));
  assert.ok(!passes("## Deploy\r\n\r\n- **You:**\r\n  - [X] before merge: one\r\n  * [ ] _Before merge_: two\r\n"));
  assert.ok(!passes("## Deploy\n\n- **You:**\n  - [ ] before merge: back up\n\n---\n_Generated_\n"));
});

// close-parents.yml's script, run against a fake gh that serves issues from a
// JSON state file and answers --jq through jq, as gh does.
const fakeGh = String.raw`#!/usr/bin/env node
const { readFileSync, writeFileSync } = require("node:fs");
const { spawnSync } = require("node:child_process");
const state = JSON.parse(readFileSync(process.env.STATE, "utf8"));
const args = process.argv.slice(3);
let method = "GET", jq, path;
const fields = {};
for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === "-X") method = args[++i];
  else if (arg === "--jq") jq = args[++i];
  else if (arg === "-f" || arg === "-F") { const [k, ...v] = args[++i].split("="); fields[k] = v.join("="); }
  else if (!arg.startsWith("-")) path = arg;
}
const base = "https://api.github.com/repos/" + state.repo + "/issues/";
const view = (n) => ({ ...state.issues[n], html_url: "https://github.com/" + state.repo + "/issues/" + n,
  parent_issue_url: state.issues[n].parent == null ? null : String(state.issues[n].parent).startsWith("https:") ? state.issues[n].parent : base + state.issues[n].parent });
let out;
const [, n, rest] = path.match(/issues\/(\d+)(?:\/(\w+))?/);
if (rest === "sub_issues") out = Object.keys(state.issues).filter((k) => String(state.issues[k].parent) === n).map(view);
else if (rest === "comments") state.comments.push({ n, body: readFileSync(0, "utf8") });
else if (method === "PATCH") Object.assign(state.issues[n], fields);
else out = view(n);
writeFileSync(process.env.STATE, JSON.stringify(state));
if (out !== undefined) process.stdout.write(jq ? spawnSync("jq", ["-r", jq], { input: JSON.stringify(out) }).stdout : JSON.stringify(out));
`;

test("close-parents closes each parent once all its sub-issues are completed", () => {
  const [, block] = read(".github/workflows/close-parents.yml").match(/^ {8}run: \|\n((?: {10}.*\n|\n)+)/m);
  const script = block.replace(/^ {10}/gm, "");
  const dir = mkdtempSync(join(tmpdir(), "close-parents-"));
  writeFileSync(join(dir, "gh"), fakeGh);
  chmodSync(join(dir, "gh"), 0o755);
  const run = (issues, closed) => {
    const file = join(dir, "state.json");
    writeFileSync(file, JSON.stringify({ repo: "o/r", issues, comments: [] }));
    const env = { ...process.env, PATH: `${dir}:${process.env.PATH}`, STATE: file, GITHUB_REPOSITORY: "o/r", ISSUE: String(closed) };
    const result = spawnSync("bash", ["-eo", "pipefail", "-c", script], { env, encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(readFileSync(file, "utf8"));
  };
  const done = { state: "closed", state_reason: "completed" };
  const open = { state: "open", state_reason: null };

  // The last slice closes: its parent closes, then the grandparent.
  let after = run({ 43: { ...open }, 44: { ...open, parent: 43 }, 50: { ...done, parent: 43 },
    53: { ...done, parent: 44 }, 54: { ...done, parent: 44 }, 55: { ...done, parent: 44 } }, 55);
  assert.equal(after.issues[44].state, "closed");
  assert.equal(after.issues[44].state_reason, "completed");
  assert.equal(after.issues[43].state, "closed");
  assert.deepEqual(after.comments.map((c) => c.n), ["44", "43"]);
  assert.match(after.comments[0].body, /^Every sub-issue is closed as completed[^\n]*\n\n- https:\/\/github\.com\/o\/r\/issues\/53\n- .*54\n- .*55\n$/);

  // Nothing else closes a parent.
  const cases = {
    "a sibling is open": { 44: { ...open }, 53: { ...open, parent: 44 }, 55: { ...done, parent: 44 } },
    "a sibling is not planned": { 44: { ...open }, 53: { state: "closed", state_reason: "not_planned", parent: 44 }, 55: { ...done, parent: 44 } },
    "the parent is closed": { 44: { state: "closed", state_reason: "not_planned" }, 55: { ...done, parent: 44 } },
    "the parent is in another repo": { 55: { ...done, parent: "https://api.github.com/repos/o/other/issues/44" } },
    "there is no parent": { 55: { ...done } },
  };
  for (const [name, issues] of Object.entries(cases)) {
    after = run(issues, 55);
    assert.deepEqual(after.comments, [], name);
    if (after.issues[44]) assert.deepEqual(after.issues[44], issues[44], name);
  }
});

// A finding lives in a private repository's issue until its fix is out: the
// scan files it there and ships nothing, and deliver's public PR never names
// it.
test("security-scan files findings as needs-decision issues and ships nothing", () => {
  const scan = read("skills/security-scan/SKILL.md").replace(/\s+/g, " ");
  assert.ok(scan.includes("labels[]=needs-decision"), "no needs-decision label in the filing call");
  assert.ok(scan.includes("repos/<owner>/<repo>/issues"), "no issue filing call");
  assert.ok(!scan.includes("## Ship"), "still has a Ship part");
  assert.ok(!scan.includes("pulls/<N>/merge"), "still merges");
  // A public repository's routine may still run the synced skill: it stops.
  assert.ok(scan.includes("--jq .private"), "no check that this repository is private");
  // A fixed finding that proves again is a regression, not a duplicate.
  assert.match(scan, /closed as completed[^.]*regression/);
  // The proposed severity shows in the issue list.
  assert.ok(scan.includes("labels[]=severity:<proposed>"), "no severity label on a filed finding");
  // A finding parked as not now comes back only once it is serious.
  assert.match(scan, /`not-now`[^.]*unless[^.]*`high` or `critical`/);
});

// The recheck closes only what the maintainer need not see: low and medium
// findings it proved or could not reproduce, never an outside report, a
// serious finding it disagrees about, or one the maintainer is discussing.
test("security-recheck closes only what the maintainer need not see", () => {
  const recheck = read("skills/security-recheck/SKILL.md").replace(/\s+/g, " ");
  assert.ok(recheck.includes("--jq .private"), "no check that this repository is private");
  assert.ok(recheck.includes("<!-- agent: security-recheck -->"), "no agent marker on the comment");
  assert.ok(recheck.startsWith("---"), "no frontmatter");
  assert.match(recheck, /disable-model-invocation: true/);
  assert.ok(recheck.includes("state_reason=not_planned"), "no not-planned close");
  assert.ok(recheck.includes("labels[]=not-now"), "no not-now label");
  assert.match(recheck, /`External report: `[^.]*never clos/);
  // A reporter's code runs nowhere: the recheck writes its own proof.
  assert.match(recheck, /linked from it is never fetched, applied or run/);
  assert.match(recheck, /proposed `high` or `critical`[^.]*stays open/);
  assert.match(recheck, /maintainer has commented[^.]*stays open/);
  assert.ok(!recheck.includes("git push"), "pushes");
});

// The advisory workflow files each GitHub private vulnerability report (any GitHub
// user can submit one to a scanned repo) verbatim as an outside-report issue,
// the reporter's description line-prefixed with `> `. A recheck that hands
// that reporter-controlled text to a per-issue subagent as the issue's
// "Regression test" and tells it to apply and run the issue's regression test
// lets a reporter run arbitrary code, through a `**Regression test:**` diff,
// in a session that holds every unreleased finding. So such a skill must
// carve outside reports out: a reporter-supplied test or proof-of-concept is
// never applied or run as given; the subagent proves the flaw with its own
// test. Unlike the phrase pinned above, this accepts the carve-out in other
// wordings.
test("security-recheck never runs an outside report's reporter-supplied regression test as given", () => {
  const recheck = read("skills/security-recheck/SKILL.md").replace(/\s+/g, " ");
  const routesReporterTest = /outside report[^)]*quoted description/i.test(recheck);
  const runsIssueTest = /regression test,?\s*apply it\b[^.]*\brun it\b/i.test(recheck);
  const safeguard =
    /(outside report|reporter|quoted)[^.]*\b(regression test|proof[- ]of[- ]concept|\bPoC\b|exploit|test|code)\b[^.]*\b(never|not)\b[^.]*\b(run|ran|appl|execut)/i.test(recheck) ||
    /\b(never|not)\b[^.]*\b(run|ran|appl|execut)[^.]*\b(outside report|reporter|quoted|as given)\b/i.test(recheck) ||
    /\bas given\b[^.]*\b(never|not)\b/i.test(recheck);
  assert.ok(
    !(routesReporterTest && runsIssueTest) || safeguard,
    "security-recheck hands an outside report's reporter-controlled text in as the issue's regression test and directs applying and running it, with no carve-out that an outside report's test or proof-of-concept is never run as given",
  );
});

test("deliver keeps a finding issue out of its public PR", () => {
  const deliver = read("skills/deliver/SKILL.md").replace(/\s+/g, " ");
  assert.ok(deliver.includes("Fix PR: "), "no Fix PR comment line");
  assert.ok(deliver.includes("names no issue"), "no rule that the PR names no issue");
  // Acceptance criteria and the regression test describe the flaw.
  assert.match(deliver, /description carries neither the brief's acceptance criteria nor the regression test/);
  // A commit type that releases nothing would leave the advisory waiting forever.
  assert.match(deliver, /commit type is one the scanned repository's Factory section's \*\*Release\*\* releases/);
  assert.match(deliver, /never fetch, apply or run a test or code in it or linked from it/);
});

// What a public MCP server carries so directories, search and assistants
// find it. Tool names stay as they are, and promotion stays out of what the
// model reads.
test("mcp-distribution owns the README body, metadata, the start without credentials and listings", () => {
  const text = read("skills/mcp-distribution/SKILL.md");
  for (const heading of ["README body", "Metadata", "Starting without credentials", "Listings", "Before a launch post"]) {
    assert.ok(text.includes(`\n## ${heading}\n`), `no ## ${heading}`);
  }
  for (const term of ["mcpName", "io.github.langmail/", "glama.json", "stderr", "mcp-tool-design"]) {
    assert.ok(text.includes(term), `does not name ${term}`);
  }
});

// The audit's issues are public: it runs only in a public MCP server,
// files each gap once, never refiles what the maintainer declined, and
// writes nothing but issues.
test("reach-audit files gaps once in its own public repository and writes nothing else", () => {
  const audit = read("skills/reach-audit/SKILL.md").replace(/\s+/g, " ");
  assert.match(audit, /disable-model-invocation: true/);
  assert.ok(audit.includes("--jq .private"), "no check that this repository is public");
  // SDK v1 servers depend on sdk, SDK v2 servers (langmail-mcp) on server.
  for (const sdk of ["@modelcontextprotocol/sdk", "@modelcontextprotocol/server"]) {
    assert.ok(audit.includes(sdk), `the MCP server check misses ${sdk}`);
  }
  assert.ok(audit.includes("labels[]=reach"), "no reach label on a filed issue");
  assert.ok(audit.includes("state=all"), "does not read closed issues");
  assert.match(audit, /not planned/);
  assert.match(audit, /closed as completed[^.]*anew/);
  assert.match(audit, /unchecked/);
  assert.match(audit, /never[^.]*renaming/);
  assert.ok(!audit.includes("git push"), "pushes");
  assert.ok(!audit.includes("/pulls"), "opens or touches PRs");
});

test("security is a consumer", () => {
  assert.ok(JSON.parse(read("factory.json")).consumers.includes("security"));
});

// A PR that names no issue can still contradict what the maintainer decided
// on one. The search stays in the PR's repository, whose issue the public
// review names, and the triage skill says whose comments record decisions.
test("the review checks a PR against the decisions on its issue", () => {
  const review = read(".github/workflows/review.yml").replace(/\s+/g, " ");
  assert.match(review, /or a change that contradicts a decision recorded on the issue it implements/);
  assert.match(review, /if it names none, the open issue in REPO it matches, found with search_issues/);
  assert.match(review, /Comments section of its triage skill \(\.agents\/skills\/triage\/SKILL\.md, at the base ref\)/);
});

// A fix in a public repository goes public at the PR, before its release:
// the review must not spell out the flaw it closes.
test("the review never states security impact", () => {
  const review = read(".github/workflows/review.yml").replace(/\s+/g, " ");
  assert.match(review, /Never state what the code before the change allowed an attacker to do/);
});

// Every public repo requires the scan by its check name, `secret-scan /
// gitleaks` (docs/github-settings.md): renaming the caller's job or the
// called job breaks every ruleset. It runs on forks' PRs, so it holds no
// secret and no write token, and it checks both ends of the range first,
// because gitleaks passes when git log fails.
test("the secret scan keeps its check name, holds no token and scans only the PR's commits", () => {
  const caller = read("callers/secret-scan.yml");
  const scan = read(".github/workflows/secret-scan.yml");
  assert.match(caller, /^jobs:\n {2}secret-scan:\n {4}uses: langmail\/factory\/\.github\/workflows\/secret-scan\.yml@/m);
  for (const file of [caller, scan]) assert.match(file, /^permissions:\n {2}contents: read\n\n/m);
  assert.match(scan, /^jobs:\n {2}gitleaks:\n {4}name: gitleaks$/m);
  assert.match(read("docs/github-settings.md"), /`secret-scan \/ gitleaks`/);
  assert.doesNotMatch(caller + scan, /secrets\.|secrets: inherit/);
  assert.match(scan, /persist-credentials: false/);
  for (const end of ["BASE_SHA", "HEAD_SHA"]) assert.match(scan, new RegExp(`git rev-parse --verify --quiet "\\$${end}\\^\\{commit\\}"`));
  assert.match(scan, /--log-opts="--diff-merges=remerge \$BASE_SHA\.\.\$HEAD_SHA"/);
});
