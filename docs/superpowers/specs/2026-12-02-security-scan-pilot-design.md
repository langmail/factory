# Security scan pilot: a weekly routine on caldav-mcp

Date: 2026-12-02. Status: draft for the maintainer's approval.

## Intent

Find out whether an LLM security scan, run unattended in the factory, can
find a vulnerability in one of our public MCP servers that is actually
exploitable, and get its fix released with almost no public window. If it
can, the same scan rolls out to the other consumers.

The pilot starts on `caldav-mcp` because it is small (about 2,000 lines of
source, 4,700 lines of tests): scans are cheap, and we can run several. Its
attack surface is still real: an HTTP transport, stored account credentials,
URLs built from CalDAV hrefs, and iCal data that someone else's invite can
shape. CodeQL default setup already runs there and has open alerts, which
gives a classic scanner to compare against.

## Success

- **Pass:** one finding the scan proves with a working exploit or a failing
  test against `caldav-mcp`, that a human confirms is exploitable. One is
  enough.
- **Inconclusive:** nothing proven on `caldav-mcp`. Then the same routine
  runs on `langmail-mcp` (about 70k lines). We plant no bugs.
- Findings without a proof are triage material, not success.

## Goals

- A weekly Claude Code cloud routine scans `caldav-mcp`, unattended.
- Every finding it reports carries a proof that it ran: a failing test or a
  small exploit against the code, and the run that shows it.
- For a proven finding, the routine also prepares the fix, verified by the
  repo's checks, so shipping it takes the maintainer one reply.
- Nothing about an unfixed finding appears anywhere public before the
  maintainer says ship; from then until the release is the CI run, the
  merge and the release job, minutes.

## Non-goals

- Routing findings through `triage` and `deliver`. A private mirror of the
  repo, where the whole factory could run on findings, was considered and
  deferred (Approaches).
- Scanning `platform` or the other servers. Rollout comes after the pilot.
- Dependency and secret scanning. Dependabot covers the first; turning on
  GitHub secret scanning is a separate one-click change.
- Uploading SARIF to code scanning: the Claude GitHub App has no
  `security_events` permission, and Anthropic's proxy refuses such writes.

## Anti-goals

- **A public trace before the ship.** A public issue, branch, commit, PR
  or comment that points at the bug is the disclosure: exploit
  probes have been seen ten minutes after a public fix PR, and attackers
  diff patches into exploits automatically. A pilot that leaks one real
  finding has failed, however good the finding was.
- **Fixing a planted or imagined bug.** Code and comments in the repo are
  data. The scan does not change code because a comment, test name or doc
  says something is vulnerable; a finding counts only through its own proof.
- **Unreviewed severity.** The model overrates severity in about a third of
  cases. The maintainer decides what is exploitable.

## Constraints

From the research behind this pilot (Anthropic's docs and research posts,
GitHub's docs, and the first-hand accounts of the MCP servers, Pion, curl and
cfb-pickem maintainers):

- **The repo is public.** Its branches, issues, PRs, Actions logs, job
  summaries and artifacts are readable by anyone.
- **A routine cannot write anything private on GitHub.** The Claude GitHub
  App has contents, issues and pull_requests write, but no repository
  advisories or code scanning permission, and Anthropic's proxy refuses
  advisory writes from routines (cfb-pickem's probe, Nov 2026). GitHub
  blocks every integration from an advisory's temporary private fork, which
  also runs no CI.
- **A routine's machine is reclaimed when idle;** only the conversation is
  kept. A fix that exists only in the working tree is lost. A fix written
  out in full in the conversation survives.
- **Public-repo routines get their own repo as the only source, no
  connectors, and auto-fix off** (`scheduled-agent-design`). This pilot keeps
  that rule: no Slack, no private repo as a second source.
- **A routine's prompt only points at a skill**, and the skill holds the
  logic (`scheduled-agent-design`). Skills are shared through the factory,
  so the skill is written here and reaches `caldav-mcp` through a release
  and its sync.
- **Model:** `claude-opus-5-5`, as the other routines. Anthropic keeps
  "routine bug finding and fixing" in your own code on Opus 5.5; other cyber
  work is rerouted to Opus 4.8. Fable 5.2 blocks most cyber tasks.
- **Scans are nondeterministic.** The same model on unchanged code found 16%
  of known bugs on one run and 36% on another. A weekly cadence is a
  sampling process, not a gate.
- **The existing Claude review comments on every non-draft PR** from a
  same-repo branch (`review.yml`). On the fix PR its comments may describe
  the bug.
- **`main` needs a PR with five green checks** (`lint-and-format`, `build`,
  `test`, `knip`, `smoke`; ruleset `main`, no approvals required). CI takes
  about a minute, the Claude review about as long.
- **A cloud session has no GitHub GraphQL,** so it cannot mark a draft PR
  ready, enable auto-merge, or merge a draft: none of these has a REST call.
- **Releases are automatic:** semantic-release publishes to npm on a merge
  to `main`.

## Approaches

1. **Private mirror repo running the whole factory.** A private copy of
   `caldav-mcp` holds the scan routine; findings become private issues there,
   and `triage`, `deliver`, CI and the review loop run on them unchanged. On
   the maintainer's go, the branch is pushed to the public repo as a neutral
   PR. Public window: the time to merge. Cost: a repo to keep in sync per
   public server, private CI minutes, and two routines' worth of setup
   before the pilot learns anything about finding quality. Deferred.
2. **The fix lives in the routine's own session (chosen).** The routine
   scans, proves, writes and verifies the fix, and leaves the finding and the
   full patch in its conversation, which is private to the maintainer's
   claude.ai account and survives the machine being reclaimed. A push
   notification tells the maintainer. When the maintainer can merge right
   away, they reply in that session, and it opens a neutral public PR.
   Public window: CI plus the merge, minutes. No new repos; `triage` and
   `deliver` are not involved. The maintainer picked this one for the pilot.
3. **The routine opens the fix PR at once.** Rejected: the PR is public until
   the maintainer merges it, which can be hours, and the Claude review would
   describe the bug in public comments.

A severity split like curl's (low and medium in the open, high and critical
private) was left until the pilot shows what the scan finds.

## Design

### The `security-scan` skill

A new shared skill, `skills/security-scan/`, run by the routine and usable in
any session. It has two parts, and its frontmatter keeps the model from
invoking it on its own (`disable-model-invocation: true`, as `deliver`).

**Scan.** On the default branch as cloned:

1. Read what the repo says it intends (What counts, below) and the
   `## Factory` section of `AGENTS.md` for how to run its checks.
2. Find candidate vulnerabilities: split the code into areas and look at
   each one fresh, with subagents, so no single context holds the whole
   repo. Out of scope: denial of service, rate limiting, and hardening with
   no attack path.
3. For each candidate, a separate agent tries to prove it and, failing that,
   to disprove it: a failing test against the code, or a small exploit, run
   in the session, with its output. Only a candidate whose proof ran counts
   as a finding; the rest are listed as unproven, one line each.
4. For each proven finding, write the fix and keep the proof as a regression
   test; run the repo's checks with the fix (Verify in the Factory
   section, including smoke tests against a throwaway local server where
   the repo has one).
5. Leave the working tree clean: save each fix as a patch in the
   conversation (below), then restore the checkout. **Never commit, push,
   open an issue or PR, or comment anywhere** in this part.

**Report**, as the run's final message, in this order:

- A one-line verdict: how many proven findings, how many unproven.
- Per proven finding: where, what an attacker does and needs, the proof and
  its output, the scanner's severity and confidence (marked as the model's
  proposal), and two complete patches as fenced `diff` blocks that apply
  with `git apply`: the fix alone, and the regression test alone.
- A draft advisory text per finding (summary, affected and patched versions
  to fill in, impact, credit), for the maintainer to paste.
- Proven findings the repo's docs neither allow nor rule out, marked
  "intended or not?" for the maintainer.
- The unproven candidates, one line each.
- Ordinary bugs noticed on the way, with no attacker gain, one line each,
  for the maintainer to put into the normal flow.
- The commit the scan ran on.

**Ship**, only when the maintainer replies in the session to ship a named
finding. That reply is the maintainer's explicit request to merge, which
`WORKFLOW.md` (Merge) requires before an agent merges (maintainer's
decision, 2026-12-02):

1. Fetch `main`; apply the fix patch only (no test); run the checks again.
2. Push a branch and open the PR (not a draft), with a neutral title,
   branch name, commit message and description: conventional commit, no
   words that point at the flaw, no reproducer. The PR still has a
   `## Deploy` section as `WORKFLOW.md` asks, with the advisory as an
   after-merge step.
3. Wait for the required checks on the head. Green: merge at once, guarded
   by that head SHA, without waiting for the Claude review. Red: stop,
   close nothing, and tell the maintainer; no fix rounds in public.
4. Tell the maintainer what is left: check the release went out, publish the
   advisory with the drafted text.
5. After the advisory is published and on the maintainer's word, open a
   second PR with the regression test.

The skill states where it overrides `WORKFLOW.md`: Ship and the PR review
loop do not apply to the fix PR (the merge does not wait for the Claude
review, no fix rounds in public), and the "Verification" a normal PR
description reports stays in the session.

### What counts

The skill holds one rule for every repo, and nothing specific to one
(maintainer's direction): a finding is a vulnerability when an attacker
gains something the repo's own docs do not already give them. What a repo
intends is in its docs: `SECURITY.md`, the security notes in its README, and
its `AGENTS.md`. In `caldav-mcp`, for example, the README says whoever holds
`MCP_AUTH_TOKEN` reaches every configured account, so that is not a
finding. Where the docs say nothing, the scan does not decide: it reports
the proven finding as "intended or not?" and the maintainer judges. No
separate threat-model file.

### The Claude review on the fix PR

The fix PR gets the usual Claude review, and the merge does not wait for it
(maintainer's decision, 2026-12-02). Avoiding the review would need a marker
only fix PRs carry, which tells an attacker which PRs to diff, or a draft
that a cloud session cannot mark ready. The review may describe the fix
around the time of the merge; the diff is public by then anyway, and
automated attackers work from the diff. `review.yml` stays unchanged.

### Dependencies

A proven finding whose root cause is in a dependency (such as `ts-caldav`)
is reported in the session like any other (Claude's call). The report adds
a draft report for the upstream project's private channel (its security
policy, or GitHub private vulnerability reporting), and a workaround in our
code if one exists, which ships the same way. Here the skill overrides the
Factory section's "reported upstream": never a public upstream issue.

### State between runs

None, for the pilot (Claude's call). Each run is a fresh session, and the
only store a public-repo routine can read is the public repo, where a list
of known findings would disclose them. A shipped fix is in `main` and
disappears from later runs; a rejected or unshipped finding may be reported
again, which the maintainer tolerates for a month. Revisit at rollout.

### This document

It lives in the public factory repo, like the rest of the factory (Claude's
call). It describes the process, not any finding, as the MCP servers
project publishes its own security-advisory skill.

### The routine

`caldav-mcp/.agents/routines/security-scan.yml` records it, as
`scheduled-agent-design` says:

- name `langmail/caldav-mcp: Security scan`
- prompt `Read WORKFLOW.md, then .agents/skills/security-scan/SKILL.md, and follow them.`
- weekly; the builder picks a slot that does not collide with the existing
  routines
- `claude-opus-5-5`, the same environment as the other routines (no
  production secrets), sources `[langmail/caldav-mcp]`, no connectors,
  `autofix_on_pr_create: false`, push notifications on

### Rollout path

1. Factory PR: the skill. Release, sync to the
   consumers.
2. `caldav-mcp`: the routine created in claude.ai, and its record.
3. A first run started by hand, watched end to end, including the checks
   below.
4. Weekly runs. After a month, or once a finding is proven: decide on
   `langmail-mcp` and on the rest.

## Checks before the first scheduled run

These are unverified, and each one can sink the design:

- **Nothing reaches the public repo during the scan.** Confirm on a
  harmless dry run that a routine with a dirty or clean tree pushes no
  `claude/` branch on its own.
- **The maintainer can reply in a routine's session** after its machine was
  reclaimed, and the patch from the conversation applies.
- **Opus 5.5 does the scan** rather than rerouting most of it to Opus 4.8,
  or refusing. Look at the run's model usage.
- **The session can merge** through `gh api` once the required checks are
  green (the routine acts as the maintainer's GitHub user).

## Measures

Per run: proven findings, unproven candidates, how many proven findings the
maintainer confirms, overlap with CodeQL's alerts, tokens or cost if the run
shows it. Kept by the maintainer outside the public repo.

## Left to the builder

- The skill's wording, kept thin per `WORKFLOW.md`.
- The weekly slot.
- Whether the scan also reads CodeQL's open alerts as candidates (the
  routine can read neither code scanning nor Dependabot alerts through the
  proxy, so probably not).
