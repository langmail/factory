# Langmail factory

The skills, workflow and review rules that every [Langmail](https://langmail.me) software repo shares, such as [caldav-mcp](https://github.com/langmail/caldav-mcp), [carddav-mcp](https://github.com/langmail/carddav-mcp), [imap-mcp](https://github.com/langmail/imap-mcp) and [langmail-mcp](https://github.com/langmail/langmail-mcp). The repos that take them are listed in `factory.json` (`consumers`).

`docs/verification.md` describes how every repo shows that a change works, from git hooks to agent evals, and links the files that hold each repo's checks.

`research/` holds the research behind some skills, kept as written and never synced to the repos; a skill links it by its URL on `main` where a reader wants the evidence.

## Rules

- **Fix the factory, not the issue.** This is the rule the factory exists for. When work in a consumer comes out wrong, fix what made it here (a skill, `WORKFLOW.md`, a reusable workflow, a review rule), so no consumer makes that mistake again, and then run the same work through the fixed process. A fix made only in one consumer's copy is lost at the next sync, and that repo's skills check fails on it. The rule itself is in `WORKFLOW.md` (Rules, Fix the factory).
- This repo is public, and so are six of its consumers. Nothing here may name what is private to Langmail's platform repo; `scripts/leak-check.sh` checks the obvious cases. A fact about one repo goes in that repo's `AGENTS.md`, under `## Factory`.
- The sync job holds a token that can write to every consumer. Code it runs comes only from this repo and from actions pinned by commit; third-party npm code (the skills CLI) runs only in jobs without secrets.
- Keep skills thin: state only what a model cannot know or infer about our repos and tools.
- Commits follow conventional commits, and changes go through pull requests.

## How a change reaches the repos

- Every shared skill lives in `skills/<name>/`, our own and third-party ones alike, so the PR here shows the text every repo will run. A third-party skill keeps its upstream `LICENSE`, and `factory.json` (`upstream`) records the commit it was copied from: to update it, copy the newer upstream folder in.
- A merge to `main` changes nothing downstream. A tag `vX.Y.Z` on `main` starts `.github/workflows/sync.yml`, which opens a PR in each consumer and merges it once all its checks are green, with no further review. So the PR here is the only review a change gets: review it for every consumer.
- Consumers get the skills in `.agents/skills/<name>/`, with a `.claude/skills/<name>` symlink, pinned by commit in their `skills-lock.json`, `labels.yml` as `.github/labels.yml` and `WORKFLOW.md` and `PRIO.md` at their root. Their CI calls `.github/workflows/skills-check.yml`, which fails on any hand edit to a copy.
- `WORKFLOW.md` is every repo's workflow and its generic agent rules. What it needs to know about one repo it reads from the `## Factory` section of that repo's root `AGENTS.md`, whose entries its last section lists; `skills-check.yml` fails a repo that lacks one. Add a new entry to every consumer's `AGENTS.md` before the release that lists it, or its sync PR fails; a renamed entry stays under both names there until that release is in.
- `PRIO.md` says which problems are for now, and so which get an issue; a repo's Factory **Priorities** entry adds to it.
- Keep `WORKFLOW.md` and `PRIO.md` as a markdown formatter writes them (`_emphasis_`, padded tables): a consumer's pre-commit formatter rewrites a copy otherwise, and the check then fails.
- Consumers call the reusable workflows in `.github/workflows/` from thin caller files, pinned to the release commit, which the sync moves: `review.yml` (Claude review), `claude.yml` (@claude), `triage-on-comment.yml`, `labels.yml` (label sync), `skills-check.yml`, `deploy-steps.yml` (an open _before merge_ step), `close-parents.yml` (closes a parent issue once its sub-issues are done) and `secret-scan.yml` (gitleaks over a PR's commits). A caller every consumer needs as it is lives in `callers/`, and the sync copies it into each consumer's `.github/workflows/`, so a new one reaches every repo with the release. The review format every repo's PR review loop reads is in `review.yml`; a repo's `REVIEW.md` says only what matters in that repo.
- A new consumer starts with a PR of its own that does what the sync would: `scripts/install.mjs` and `scripts/apply.mjs` at the latest release, the callers another consumer has, its `AGENTS.md` Factory section and a `REVIEW.md`, so its first sync PR finds every check in place. Before the release that lists it in `consumers`, the `langmail-factory-sync` App needs access to it, or that release's sync job fails for it.
- A skill a consumer should lose goes to `retired` in `factory.json`, and the next sync removes it.
- The sync replaces a shared skill's whole folder in each consumer. What belongs to one repo, such as the record of a routine that runs a shared skill, lives outside it (`.agents/routines/`, `scheduled-agent-design` skill).
- We copy skills into each repo, and use no Claude Code plugin, because cloud sessions and routines load only what is committed in the repo they clone.
- `.claude/agents/` holds subagents this repo uses itself; the sync carries none of them to consumers. Each keeps its upstream license beside it: `high-signal-researcher` is from `unvibe-org/skills@9bb7c87582418afb59447a4ececda3355fa89f8a`.

## License

MIT, except the third-party skills, which keep their upstream `LICENSE`.
