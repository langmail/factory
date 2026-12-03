// Checks the shared labels, WORKFLOW.md and the reusable workflows that every consumer
// calls. Run with `node --test scripts/*.test.mjs`.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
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
const shared = ["WORKFLOW.md", ...skills];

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
});

test("deliver keeps a finding issue out of its public PR", () => {
  const deliver = read("skills/deliver/SKILL.md").replace(/\s+/g, " ");
  assert.ok(deliver.includes("Fix PR: "), "no Fix PR comment line");
  assert.ok(deliver.includes("names no issue"), "no rule that the PR names no issue");
  // Acceptance criteria and the regression test describe the flaw.
  assert.match(deliver, /description carries neither the brief's acceptance criteria nor the regression test/);
  // A commit type that releases nothing would leave the advisory waiting forever.
  assert.match(deliver, /commit type is one the scanned repository's Factory section's \*\*Release\*\* releases/);
});

test("security is a consumer", () => {
  assert.ok(JSON.parse(read("factory.json")).consumers.includes("security"));
});

// A fix in a public repository goes public at the PR, before its release:
// the review must not spell out the flaw it closes.
test("the review never states security impact", () => {
  const review = read(".github/workflows/review.yml").replace(/\s+/g, " ");
  assert.match(review, /Never state what the code before the change allowed an attacker to do/);
});
