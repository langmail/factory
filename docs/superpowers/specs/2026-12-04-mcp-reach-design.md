# MCP reach: a distribution standard and a reach audit

## Why

Langmail's four public MCP servers (caldav-mcp, carddav-mcp, imap-mcp,
langmail-mcp) should reach as many users as they can, and lead them to the
hosted Langmail product. An audit on 2026-12-04 against
`research/mcp-server-marketing/playbook.md` found the same gaps in all four:
READMEs below the header, metadata, servers that exit without credentials (so
Glama cannot list their tools, which in turn keeps them off the awesome list
and the Docker catalog), and stale or missing listings outside the repos.

The factory already has `readme-header` (README header, About, topics,
manifest description) and `mcp-tool-design` (tool shape, descriptions,
annotations). They did not prevent the gaps, for two reasons:

1. **Coverage.** Nothing covers the README body, starting without
   credentials, `server.json` and npm metadata beyond the one-liner, or which
   listings a server keeps.
2. **Convergence.** A skill applies when someone edits that area. Nothing
   brings an existing repository up to a standard, and nothing notices when a
   listing outside the repository goes stale.

Following "fix the factory", the fix is in the factory, and the four
repositories then go through the fixed process.

## Goals

- One owning file for what a public Langmail MCP server carries so that
  directories, search engines and AI assistants find it and its visitors can
  install it or move to hosted Langmail.
- A routine in each public MCP server repository that compares the
  repository and its listings with that standard and files an issue for each
  gap, without filing the same gap twice.
- The research behind both kept in the factory, so a later change can check
  its sources.

## Non-goals

- Changing tool names. Existing names stay as they are, without a server or
  protocol prefix, even where they differ from langmail-mcp's
  (`create_event` in caldav-mcp, `create_calendar_event` in langmail-mcp).
  The maintainer decided this on 2026-12-04.
- Moving the registry namespace from `io.github.langmail/…` to the domain.
  A move creates second entries that the copying directories keep (our call).
- A CI check in each repository (option 2, not chosen).
- Fixing the four repositories in this change. That happens through the
  issues the routine files after the release.
- Posting in communities. The routine never posts anywhere outside its own
  repository's issues.
- The daily GitHub traffic snapshot: a separate PR, since a CI change goes in
  a PR of its own.

## Anti-goals

- A skill that restates the research. Skills stay thin: only what a model
  cannot know about our repositories and the MCP directories.
- An audit that files a flood of overlapping issues, or files again what the
  maintainer closed as not planned.
- Anything that names what is private to the platform repo, or a person.

## Approaches

1. **Standard only:** a new skill plus updates to `readme-header`, then one
   issue per repository by hand. Cheapest; nothing notices drift.
2. **Standard plus a CI check** in each MCP repository. Catches regressions
   inside the repository, not stale listings outside it.
3. **Standard plus a reach-audit routine** that reruns the audit and files
   issues, external listings included.

Chosen: 1 and 3, by the maintainer. Most drift is outside the repositories
(stale directory entries, unclaimed Glama listings, a registry entry stuck at
an old version), which a CI check cannot see.

## Design

### `research/mcp-server-marketing/` (new folder, kept as written)

`playbook.md` and `notes/` from the research. Not synced to consumers. The
skills link to it by its GitHub URL on `main` where a reader wants the
evidence. The AGENTS.md overview gains one line saying what `research/` is.

### `skills/mcp-distribution/` (new skill)

Triggered when writing or reviewing, in a public Langmail MCP server
repository: the README below the header, `server.json`, `package.json`
metadata, how the server starts, a directory listing or a launch post. It
owns:

- **README body**, in order after the `readme-header` header: install per
  client (Claude Desktop, Claude Code, Cursor, VS Code, others) with the
  config JSON in collapsible blocks, and the VS Code and Cursor install
  buttons at the top of that section; configuration as a table with
  per-provider presets; security and permissions (what it can change or send,
  access levels, where credentials go, prompt injection, how to verify the
  npm package); supported providers as a table with a status each; tools
  (generated where the repository generates them); example prompts; an FAQ
  that includes self-hosted vs hosted Langmail; links to the sibling servers.
- **Metadata** that `readme-header` does not own: npm `keywords` (protocol,
  providers, clients, `mcp`, `mcp-server`, `model-context-protocol`),
  `homepage`, and `server.json` `title`, `websiteUrl`, environment variables
  and, for langmail-mcp, a remote entry for the hosted endpoint.
- **Starting without credentials:** the server answers `initialize` and
  `tools/list` with no account configured, and each tool call then fails
  with an error that says what to set. Directories (Glama, Docker) list tools
  by starting the server this way. The hint at hosted Langmail goes to the
  startup log on stderr, never into tool descriptions or tool output: Claude's
  directory rejects promotion there, and the model is not the audience (our
  call, from the research).
- **Listings** each server keeps, and what each needs: the official MCP
  Registry (published from CI), Glama (claimed by the org, its badge in the
  README), punkpeye/awesome-mcp-servers (needs the Glama badge), the Docker
  MCP Catalog, the other directories that copy the registry or crawl GitHub,
  protocol communities (jmap.io, Stalwart), and for the hosted endpoint only,
  Anthropic's connector directory. The three self-hosted protocol servers do
  not qualify for that directory on their own, because it takes only servers
  that call the submitter's own service.
- **Before a launch post:** what has to be true first (the standard is met,
  security notes are written, the questions from the earlier JMAP MCP Show HN
  have answers) and the rules of the places we post (Show HN, the
  r/selfhosted weekly thread with its AI-involvement note).
- `references/sources.md` with the sources its claims rest on, like
  `mcp-tool-design`'s.

### `readme-header` (changed)

- Topics: up to 20, each a word someone searches for (protocols, providers,
  clients, `mcp`, `mcp-server`, `model-context-protocol`), instead of 5 to 10.
- For an MCP server, the one-liner starts with the protocol and "MCP server"
  (for example "CalDAV MCP server: …"), the words people search for. It keeps
  its 100-character limit.
- The homepage field, which no skill owns today: the hosted Langmail with
  `?ref=<repo>`, matching the header's links.
- Install buttons are not header badges: they belong to the install section
  that `mcp-distribution` owns. One line in `readme-header` points there.

### `mcp-tool-design` (changed)

One line under naming: tool names carry no server or protocol prefix, and
existing tool names are not changed for reach.

### `skills/reach-audit/` (new skill, run by a routine)

`disable-model-invocation: true`, like `security-scan`.

- **Guard:** stops without writing anything unless the repository is public
  and is an MCP server (its `package.json` depends on
  `@modelcontextprotocol/sdk`; not `server.json`, which langmail-mcp lacks
  and should be told it lacks). Every consumer gets the skill; only public
  MCP server repositories run it (our call).
- **Audit:** compares the repository's default branch with
  `mcp-distribution`, `readme-header` and `mcp-tool-design`, starts the
  server without credentials to read `tools/list`, and checks the listings
  over the web (registry API, Glama, the awesome list's README, the Docker
  registry repository, the directories that keep old entries). A listing that
  refuses automated reads is reported as unchecked, not as missing. For
  tools it checks only what directories score (descriptions, annotations),
  never merges, splits or renames (our call).
- **Not audited:** anything about a hosted endpoint (Anthropic's connector
  directory, OAuth, privacy policy). That lives in a private repository, and
  this audit's issues are public (maintainer's decision).
- **File:** one issue per area with gaps (README body, metadata, starting
  without credentials, tool descriptions and annotations, each listing), in
  this repository, through `gh api`, whatever the Factory section's
  **Issues** says about planned work: in langmail-mcp, planned work goes to a
  private repository, which a public repository's routine cannot reach
  (maintainer's decision). Before
  filing, it reads its own earlier issues, open and closed, by the `reach`
  label, and does not file a gap again that an open issue covers or that the
  maintainer closed as not planned. A gap that comes back after an issue
  closed as completed is filed anew and links the old one. Issues carry no
  readiness label: triage labels them, so work only a person can do (claiming
  Glama, submitting to a directory) ends up `ready-for-human`.
- It never commits, pushes, opens PRs or posts outside the issues.

### The `reach` label

A `reach` label, so the audit finds its own issues and the issue list shows
them. The audit creates it in its own repository when it is missing, as
`security-scan` does with `repo:<name>`, instead of `labels.yml` carrying it
(builder's call): every `labels.yml` label must be documented in
`WORKFLOW.md`, and a shared label would also appear in the repositories that
never run the audit.

### Routines (after the release, in each consumer)

Each public MCP server repository gets a routine `langmail/<repo>: Reach
audit`, monthly, recorded in `.agents/routines/reach-audit.yml` as
`scheduled-agent-design` says: its own repository as the only source, no
connectors, web access for the listing checks, no outcome branch. The
maintainer creates them in claude.ai; their records go to `main` directly.

## Rollout

1. This PR: research folder, `mcp-distribution`, `reach-audit`, the two skill
   changes, the AGENTS.md line, this design.
2. Release tag, sync to all consumers.
3. Routines created in the four MCP server repositories and run once by hand.
   Their issues replace filing the audit's findings by hand.
4. The imap-mcp TLS finding goes to the private security tracker, not
   through this audit.

## Left to the builder

- The exact wording of both skills, within "keep skills thin".
- How `reach-audit` splits work across subagents.
- Which directories past the ones named it checks, from the research.
