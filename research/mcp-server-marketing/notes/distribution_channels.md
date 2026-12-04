# Distribution channels for open source MCP servers (as of December 2026)

Scope: where four open source TypeScript MCP servers (CalDAV, CardDAV, IMAP drafts, hosted JMAP product server) should be listed for maximum reach. Research done 2026-12-04 with ~17 tool calls; several channels named in the brief could not be verified within budget and are listed under Gaps.

Biggest changes in 2026 that older guides miss:
- Smithery was acquired by Arcade.dev (announced 5 Aug 2026), and its hosting, proxy, accounts, API, CLI and SDK shut down on 31 Oct 2026. Only a non-proxied public directory remains. — [Smithery notice](https://smithery.ai/future)
- PulseMCP stopped taking direct server submissions (note dated 3 Sep 2026) and points authors to the official registry. — [mentionagent.ai, Sep 2026](https://mentionagent.ai/blog/mcp-server-directories/)
- Anthropic's directory no longer accepts local servers packaged as desktop extensions (MCPB). Local servers now go in as part of a plugin bundle; remote servers go in as MCP connectors. Any paid Claude plan (Pro and up) can submit. — [Claude docs: Publish to the directory](https://claude.com/docs/directory/publish)
- modelcontextprotocol/servers no longer hosts a community list and points to the MCP Registry instead. — [modelcontextprotocol/servers README](https://github.com/modelcontextprotocol/servers)

## 1. State of the official MCP Registry (registry.modelcontextprotocol.io)

### Takeaway
The official registry is still labelled "preview" and serves only JSON. It is the one action that feeds the most downstream catalogs, though, and those catalogs, not the registry, are what people browse. Publish with `mcp-publisher` and a `server.json`, add `mcpName` to package.json, and prove the namespace through GitHub (OAuth or OIDC) or a domain (DNS TXT or HTTP).

### Cited Findings
- Status: preview launched 2025-09-08. API v0.1 frozen since 2025-10-24. "A general availability (GA) release will follow later." Breaking changes or data resets may still happen. — [modelcontextprotocol/registry](https://github.com/modelcontextprotocol/registry); the docs still carry the preview notice in Dec 2026 — [Registry Aggregators docs](https://modelcontextprotocol.io/registry/registry-aggregators)
- A third-party source says v0.2 is in development and v0.1 was still live in Aug 2026. — [search summary citing qveris.ai / chatforest.com guides](https://qveris.ai/guides/mcp-registry/?lang=en) (secondary, unverified)
- A PR to the registry repo does not publish anything: adding a `server.json` or a `data/seed.json` entry "will not publish or list your server, even if the PR is merged." Publishing uses the `mcp-publisher` CLI from the server's own project. — [modelcontextprotocol/registry](https://github.com/modelcontextprotocol/registry)
- Namespace verification options: GitHub OAuth (`io.github.<user>/...`), GitHub OIDC from Actions on that user's repos, DNS verification (e.g. `me.adamjones/...` via adamjones.me, which also covers subdomains), and HTTP verification. — [modelcontextprotocol/registry](https://github.com/modelcontextprotocol/registry)
- Steps: `mcp-publisher init` creates `server.json`, then `mcp-publisher publish`. It can be automated in GitHub Actions with `login github-oidc`. — [GitHub Blog guide](https://github.blog/ai-and-ml/generative-ai/how-to-find-install-and-manage-mcp-servers-with-the-github-mcp-registry/) (about 13 months old)
- The npm package needs an `mcpName` field in its manifest matching the server name. — [toolfound.com, updated Nov 2026](https://toolfound.com/guides/mcp-server-directories). One author reports both servers "needed an `mcp-name` tag for ownership validation." — [dev.to playbook, Apr 2026](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497)
- `server.json` schema is dated 2025-12-11 (`https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json`). A `packages` entry carries `registryType: "npm"`, `identifier`, `version` and `transport: {type: "stdio"}`. Remote servers use a `remotes` block with a Streamable HTTP URL and headers. Optional `title` and `websiteUrl`. — [Registry Aggregators docs](https://modelcontextprotocol.io/registry/registry-aggregators); [roxyapi, updated 2 Dec 2026](https://roxyapi.com/blogs/mcp-registries-where-to-list-your-server-2026)
- Metadata is immutable per version, so changing the listing copy means bumping the version. — [roxyapi](https://roxyapi.com/blogs/mcp-registries-where-to-list-your-server-2026); only the `status` field (deprecated/deleted) changes after publish — [Registry Aggregators docs](https://modelcontextprotocol.io/registry/registry-aggregators)
- Moderation is minimal and automatic, with no human review. Spam, malware, illegal content and broken servers get removed. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/); [toolfound.com](https://toolfound.com/guides/mcp-server-directories)
- Consumers: the registry "is intended to be consumed primarily by downstream aggregators," and host apps are meant to use sub-registries that implement the same OpenAPI spec. Aggregators sync about hourly with `updated_since`. Sub-registries can add their own data (ratings, download counts, security scans) under `_meta`. — [Registry Aggregators docs](https://modelcontextprotocol.io/registry/registry-aggregators)
- Named downstream consumers: PulseMCP points authors to the registry instead of taking submissions ([mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)). mcp.directory "imports from the official registry automatically" ([mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)). One author says it "eventually feeds" PulseMCP, Smithery, Anthropic's tools and Docker Hub ([dev.to playbook](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497)). That claim is second-hand and doubtful for Anthropic and Docker, which have their own submission flows (see section 3).
- VS Code: the `@mcp` gallery in VS Code reads a registry-API-compatible URL. In VS Code 1.141.0 the default `serviceUrl` is `https://api.mcp.github.com`, the GitHub MCP Registry, and orgs can override it with `chat.mcp.gallery.serviceUrl`. The gallery drops entries that have neither a package nor a remote. — [mcp.tc guide](https://mcp.tc/blog/mcp-registry-vs-code) (third-party)
- GitHub MCP Registry (github.com/mcp, behind VS Code and Copilot) is curated. The documented route is publishing to the official registry and then emailing partnerships@github.com. GitHub says self-publication through the official registry is "coming." — [GitHub Blog](https://github.blog/ai-and-ml/generative-ai/how-to-find-install-and-manage-mcp-servers-with-the-github-mcp-registry/); [toolfound.com, Nov 2026](https://toolfound.com/guides/mcp-server-directories)

### Inferences
- For a company with its own domain, a DNS-verified reverse-DNS namespace (e.g. `me.langmail/caldav`) looks more official than `io.github.<org>/...`, and one TXT record covers all four servers.
- Publish from GitHub Actions with OIDC on each release tag. Immutable versions make this the natural place, and it keeps the registry entry in step with npm.
- The registry has no ranking of its own. The `description` field (one source recommends under 100 characters) and the tool descriptions are what downstream catalogs show and score.

### Gaps
- No public figure for the number of servers in the official registry in Dec 2026, and none for referral traffic from it.
- Not confirmed whether GitHub's registry has opened self-publication by Dec 2026. The latest source (Nov 2026) still describes email-based curation.
- No primary source on which clients besides VS Code read a registry-API feed directly (e.g. Windows "MCP on Windows" registry, Copilot CLI, Goose). Not researched within budget.

## 2. Third-party directories compared

### Takeaway
By late 2026 the directory landscape has consolidated around crawlers that list you without being asked: Glama (80k+ servers, crawls GitHub, scores quality) and LobeHub (about 98k, mostly crawled). The official registry has become the intake for others, PulseMCP among them. Smithery is now only a directory owned by Arcade. mcp.so and mcpservers.org are SEO-heavy form-based lists that sell $39 fast-track badges. No source gives credible referral numbers for any of them.

### Cited Findings
**Glama (glama.ai/mcp/servers)**
- Crawls public GitHub for MCP repos, so a listing appears with no submission. "The author's server appeared without submission." Claiming the listing unlocks an admin area. — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5)
- Size: 86,486 servers (Sep 2026) per [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/), and "more than 80,000" per [toolfound.com](https://toolfound.com/guides/mcp-server-directories). Older comparisons give 21k–67.6k, so figures vary by date.
- Claiming: GitHub sign-in, or `glama.json` for organisation repos. Remote servers use `/.well-known/glama.json`. Remote servers appear as "Connectors" and get periodic health checks without credentials, so a server that needs a key shows "Unhealthy." — [toolfound.com](https://toolfound.com/guides/mcp-server-directories); [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)
- Build and introspection: Glama clones the repo, runs the build in `debian:trixie-slim` (Node 26, mcp-proxy, pnpm, uv), and starts the CMD, which must be a local stdio server ("CMD cannot contain URLs"). It runs with no database or real env vars, and only calls `tools/list` for scoring. — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5)
- Scoring: grades License, Quality and Maintenance from A to F. License comes from the SPDX file, Maintenance from commit activity, and Quality from whether introspection returned tools. All-A is needed for the awesome-mcp-servers PR bot badge. — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5). Another author describes a 0–100 score where a missing LICENSE costs 15 points and vague tool descriptions cost 10. Rewriting tool descriptions "moved the needle most" (from about 60 to high-70s/low-80s). — [dev.to playbook](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497). A comparison claims servers below 70 get buried. — [search summary of unyly/openhelm comparisons](https://unyly.org/mcp-directories) (unverified)
- Glama and punkpeye/awesome-mcp-servers share an owner: the list's homepage is the Glama directory. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories)
- No confirmed client reads Glama natively. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories)

**Smithery (smithery.ai)**
- On 31 Oct 2026 the MCP proxy, managed identity, run.tools and server.smithery.ai URLs, API, Connect, Toolbox, accounts, API keys, CLI and SDKs all shut down. "The smithery.ai public directory of MCP servers remains." It is now "powered by Arcade.dev," and verified servers show direct vendor MCP URLs. The notice does not say how new servers get listed. — [smithery.ai/future](https://smithery.ai/future)
- Before the shutdown, listing worked by pasting a public Streamable HTTP URL at smithery.ai/new, with no stdio support. The quality score weighted `outputSchema` per tool: adding 13 output schemas raised the score from 73 to 83. A static server card at `/.well-known/mcp/server-card.json` served as a fallback. — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5); [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/) (mechanics from before Oct 2026, may no longer apply)
- Size: 715 servers per [mentionagent.ai, Sep 2026](https://mentionagent.ai/blog/mcp-server-directories/), against "7,000+" in older comparisons. That suggests heavy pruning already by Sep 2026.
- Older guides say Smithery auto-discovers from `smithery.yaml`. — [dev.to playbook, Apr 2026](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497). Probably obsolete now that hosting is gone.

**PulseMCP (pulsemcp.com)**
- "Not accepting new MCP server or client submissions" (note dated 3 Sep 2026). It directs users to the official registry. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/). An earlier author said it "auto-ingests weekly." — [dev.to playbook](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497)
- Size: about 11,800 in older comparisons. — [search summary](https://designrevision.com/blog/best-mcp-marketplaces-and-registries)

**mcp.so**
- Web form taking a repo URL and name. Free with a review queue, or a $39 one-time fee for immediate publishing, a verified badge, featured placement and a dofollow link. Free links are nofollow. There is no verification or scan. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/); [toolfound.com](https://toolfound.com/guides/mcp-server-directories). An older route was a one-line PR to the `chatmcp/mcpso` README. — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5)
- Claims 2.2M unique visitors a year (self-reported). — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/). Its GitHub project has not been pushed since 2025, though listings still update. No evidence any client reads it. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories)

**mcpservers.org**
- Form fields: name, category, repo or site, official registry name, remote checkbox. Free review takes up to two weeks; $39 buys 24-hour review and a dofollow link. Sponsorships cost $500–2,500 a month. Claims more than 200k monthly visitors (self-reported). Operator not named. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/); [toolfound.com](https://toolfound.com/guides/mcp-server-directories)

**LobeHub MCP Marketplace**
- Submit with the `lhm` CLI (`@lobehub/market-cli`) or the site's submit button, both with GitHub auth. Claims 97,711 entries, mostly crawled. Unclaimed entries show as "Unvalidated." It is the install source for LobeChat. Bilingual, with a narrower audience than the Docker or GitHub catalogs. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/); [toolfound.com](https://toolfound.com/guides/mcp-server-directories)

**MCP Market (mcpmarket.com)**: claims 48,006 servers. The submit form returned 429, so it could not be checked. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)

**mcp.directory**: give a GitHub URL, and metadata and tools are pulled automatically, live within 24 hours. Imports the official registry automatically. Claimed entries get a verified badge. About 3,000 servers. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)

**Others**: MCP Store (claims 40k+, form), AgenticSkills (form, paid featured slots), mcp-get (npm and PyPI packages only) — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/). MCPize (hosting with 85% revenue share), MCP Server Finder — [dev.to playbook](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497). Several paid directories charge $30–497. — same source

**Traffic and referral evidence**
- First-hand reports give no referral, install or star numbers per directory. One author submitted to 27 channels and reported "27 open, 0 merged" after a week, with no traffic data. — [dev.to playbook](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497). The only traffic figures are self-reported (mcp.so, mcpservers.org) or Ahrefs-style domain ratings: official registry DR 91, Smithery 78, Glama 74, LobeHub 74, mcp.so 73, PulseMCP 71, mcpservers.org 71, MCP Market 60. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)

### Inferences
- Because Glama crawls GitHub and runs the server, the four stdio servers are probably already listed or soon will be. The work is claiming them (via `glama.json`) and passing the Glama build and score: a LICENSE file, a stdio CMD that starts without real IMAP/CalDAV credentials (e.g. tools register even when the connection env is missing), and specific tool descriptions.
- Smithery is no longer worth engineering effort, since the hosting that made it distinctive is gone. Re-check in 2027 how Arcade takes new listings.
- Paying $39 to mcp.so or mcpservers.org mainly buys a dofollow backlink, an SEO play for the hosted product's domain rather than MCP user reach. Neither feeds any client.
- Directory size says little about reach. The channels that put a server inside a client (section 3) matter more for installs.

### Gaps
- No primary source on OpenTools, mkinf or cursor.directory in 2026. cursor.directory returned 429 to the Sep 2026 tester. Not researched further within budget.
- No Similarweb-type traffic figures from an independent source for any directory.
- No Hacker News or Reddit first-hand reports found of which directory actually sent users. The one search turned up only practitioner blog posts without numbers.

## 3. Client-side marketplaces and one-click installs

### Takeaway
The channels that put a server inside a client's install UI all review submissions and have their own formats: Anthropic's directory (plugin bundles and remote connectors), the GitHub/VS Code registry (curated, email request), the Docker MCP Catalog (PR with `server.yaml`), the Cursor Marketplace (manual review), the Cline marketplace (GitHub issue or PR, slow backlog) and the Gemini CLI extensions gallery (auto-crawled GitHub topic). These are the highest-leverage, highest-effort channels.

### Cited Findings
**Anthropic directory (claude.ai/directory, also shown at claude.com/marketplace)**
- A listing is either a plugin bundle or an MCP connector. "Desktop extension listings in the directory are deprecated, and the directory no longer accepts local MCP servers packaged as desktop extensions (MCPB). To distribute a local MCP server through the directory, include it in a plugin bundle." — [Claude docs](https://claude.com/docs/directory/publish)
- Who can submit: Pro, Max, Ultra, Team or Enterprise plans ("Free accounts can't submit"), via the developer portal at claude.ai/directory/manage. On Team and Enterprise, an Owner submits or grants the Directory permission. — [Claude docs](https://claude.com/docs/directory/publish). This replaces older guides that said Team or Enterprise only ([mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/); [toolfound.com](https://toolfound.com/guides/mcp-server-directories)).
- Review: a plugin bundle gets automated validation and a security scan on every version, plus human review of a new listing. An MCP connector is scanned automatically and listed as a "Community" connector by default. Anthropic may escalate it to "Verified" review, in which every tool is tested. Placement and the Verified label are decided by Anthropic. Review time is not fixed. — [Claude docs](https://claude.com/docs/directory/publish)
- Advice for your own product: "make two submissions: the server as an MCP connector, then the plugin bundle whose skills teach Claude how to use it." A plugin bundle comes from a public GitHub repo. Updates ship by merging to the tracked branch. The portal shows installs, versions, per-skill and per-server runs, and error rates. — [Claude docs](https://claude.com/docs/directory/publish)
- Connector requirements: tool annotations (`title`, `readOnlyHint`/`destructiveHint`), OAuth 2.0 for authenticated servers, documentation, a privacy policy URL (missing it means rejection), an icon, a test account and policy acknowledgments. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/); [toolfound.com](https://toolfound.com/guides/mcp-server-directories)
- `.mcpb` files can still be built for private or internal use, installed by hand in Claude Desktop. — [Claude docs: MCPB](https://claude.com/docs/connectors/building/mcpb) (via search summary)

**GitHub MCP Registry / VS Code `@mcp` gallery / Copilot**
- Curated. The documented route is email to GitHub partnerships after publishing to the official registry. Self-publication is "coming." code.visualstudio.com/mcp redirects to github.com/mcp, listings install into Copilot, and external links are nofollow. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories); [GitHub Blog](https://github.blog/ai-and-ml/generative-ai/how-to-find-install-and-manage-mcp-servers-with-the-github-mcp-registry/)

**Docker MCP Catalog / MCP Toolkit**
- Fork `docker/mcp-registry`, run `task wizard` (or `task remote-wizard`), and open a PR adding `servers/<name>/server.yaml`. CI must pass and the Docker team reviews every PR. Test credentials go through a form. A permissive license is required (MIT or Apache-2.0 accepted, GPL refused). Docker builds, signs and hosts the image free of charge. Live within about 24 hours of approval. Docker Desktop's MCP Toolkit writes the config into Claude Desktop and VS Code. Domain rating 92. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories); [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)

**Cursor**
- Cursor Marketplace: submit at cursor.com/marketplace/publish, and every plugin is manually reviewed. The community site cursor.directory has no confirmed integration with the editor. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories)

**Cline MCP Marketplace**
- Current route: a PR adding `registry/mcps/<slug>/entry.json`, validated against a JSON schema with `npm run validate`. The old issue queue holds more than 2,000 open items with no commits since mid-2025. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories). Older docs describe a GitHub issue with the repo URL, a 400×400 PNG logo and a reason, plus an optional `llms-install.md`, and ask you to confirm Cline can install the server from the README. — [Cline docs](https://docs.cline.bot/mcp/mcp-marketplace.md); [Cline blog](https://cline.bot/blog/introducing-the-mcp-marketplace-clines-new-app-store)

**Gemini CLI extensions gallery**
- Crawls public GitHub repos tagged with the topic `gemini-cli-extension`. A plain server needs a thin extension wrapper. A banner says Gemini CLI is being replaced by Antigravity CLI for some tiers. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories)

### Inferences
- For the hosted JMAP product server, the Anthropic MCP connector listing is the single most valuable client channel. It sits inside Claude's UI, and the portal reports usage. It needs remote Streamable HTTP plus OAuth, a privacy policy and annotations. A paired plugin bundle can then carry skills, and could also carry the local CalDAV/CardDAV/IMAP servers, now that standalone MCPB listings are gone.
- The Docker catalog suits the three self-hosted protocol servers (CalDAV, CardDAV, IMAP): they take credentials, which Docker's Toolkit handles as secrets, and a permissive license is required. Check each repo's license.
- Tagging the repos `gemini-cli-extension` is nearly free if a wrapper is added, but the value is falling.

### Gaps
- Not researched within budget: Windsurf's MCP store, Goose extensions directory, Raycast MCP, ChatGPT apps/connectors (Apps SDK submission), the Microsoft Windows MCP registry (Windows AI Foundry / "MCP on Windows"), and the exact current form of Cursor "Add to Cursor" deep links (`cursor://anysphere.cursor-deeplink/mcp/install?...`, from memory and unverified) and VS Code `vscode:mcp/install` links.
- Whether the Cursor Marketplace accepts bare MCP servers or only plugins was not confirmed.

## 4. Curated GitHub lists

### Takeaway
punkpeye/awesome-mcp-servers (90k+ stars) is the one list that matters. It requires a backlink to your Glama listing, which is how Glama and the list reinforce each other. The official modelcontextprotocol/servers repo no longer lists third-party servers and points to the registry.

### Cited Findings
- punkpeye/awesome-mcp-servers rules: one line per server, a link to the repo and a short description, in the right category, alphabetical. Only servers with a public GitHub repo that users install and run themselves; remote-only servers go to awesome-remote-mcp-servers. "PRs must include a backlink to your https://glama.ai/mcp/servers MCP server listing," either from your website or a README badge, noted in the PR description. "Backlinks are checked before merging the PR." Agents are told to "start by contributing the backlink to the original project repository." — [CONTRIBUTING.md](https://raw.githubusercontent.com/punkpeye/awesome-mcp-servers/main/CONTRIBUTING.md)
- Stars: 84k (Apr 2026) per the [dev.to playbook](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497), "more than 90,000" (Nov 2026) per [toolfound.com](https://toolfound.com/guides/mcp-server-directories). Links are nofollow, and it shares an owner with Glama. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories)
- A PR bot badge is tied to all-A Glama grades. — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5)
- modelcontextprotocol/servers (92.5k stars) holds only reference servers: "If you are looking for a list of MCP servers, you can browse published servers on the MCP Registry." The PR tab shows "Only collaborators can create PRs." — [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers). A Sep 2026 article still names the "community list in modelcontextprotocol/servers" as a PR target, which is out of date. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)
- Other lists an author submitted to: e2b-dev/awesome-ai-agents (27k), yzfly/Awesome-MCP-ZH (6.8k, in Chinese), travisvn/awesome-claude-skills (11k), mahseema/awesome-ai-tools (4.8k). hesreallyhim/awesome-claude-code (38k) rejected after two submissions under a cooldown policy, with a 30-day freeze. After one week: "27 open, 0 merged." — [dev.to playbook](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497)

### Inferences
- Order matters: (1) get the Glama listing claimed and scoring well, (2) add the Glama badge to each README, (3) open one PR per server to punkpeye under the right categories ("Communication" or "Productivity" style categories; check the current README). A single PR adding four servers may be easier to merge, but check the list's convention.
- The hosted JMAP server, if remote-only, belongs in awesome-remote-mcp-servers, not punkpeye.
- Read each list's contribution rules before submitting. Cooldowns punish repeated or batched submissions.

### Gaps
- wong2/awesome-mcp-servers: its 2026 status and rules were not checked within budget.
- Merge latency for punkpeye in late 2026 is unknown. The only data point is "0 merged after one week" in Apr 2026.

## 5. Package registries (npm, Docker, PyPI)

### Takeaway
An npx-runnable npm package is what the official registry, the VS Code gallery and Glama's build all work from. It is effectively required for local servers. A Docker image matters mainly through Docker's own catalog, which builds the image for you.

### Cited Findings
- `server.json` `packages` entries name a `registryType` (e.g. `npm`) and `identifier`, and the package manifest must carry `mcpName` for ownership validation. — [Registry Aggregators docs](https://modelcontextprotocol.io/registry/registry-aggregators); [toolfound.com](https://toolfound.com/guides/mcp-server-directories)
- VS Code's gallery drops registry entries with neither a package nor a remote URL. — [mcp.tc guide](https://mcp.tc/blog/mcp-registry-vs-code)
- Docker MCP Catalog: Docker builds, signs and hosts the image when the `server.yaml` PR is accepted, so no Docker Hub image of your own is needed. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories)
- mcp-get indexes npm and PyPI servers only. — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)
- Glama runs the build in a Node 26 container with pnpm and mcp-proxy, so a standard npm build works. — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5)

### Inferences
- Use scoped names under one org (e.g. `@langmail/caldav-mcp`), npm keywords such as `mcp`, `mcp-server`, `modelcontextprotocol`, `caldav` and `calendar`, and a `bin` entry so `npx -y @scope/pkg` works. Several directories show the install command taken from npm or the registry.
- PyPI is irrelevant for TypeScript servers.
- An OCI image (GHCR) can be added as a second `packages` entry in `server.json` (`registryType: "oci"`) for users who want containers. Low priority unless the Docker catalog route is taken.

### Gaps
- No source quantified whether npm keywords affect directory discovery. Whether any crawler (e.g. Glama, LobeHub) uses npm search rather than GitHub was not confirmed.
- The OCI registryType name and its verification label were not re-checked against the 2025-12-11 schema.

## 6. Auto-population and quality/security signals

### Takeaway
Two actions give the most listings for the effort: publishing to the official registry (feeds PulseMCP, mcp.directory, other sub-registries and VS Code/GitHub after curation) and keeping a public GitHub repo with a LICENSE and good tool descriptions (crawled by Glama, LobeHub and others). The visible trust signals are Glama's A–F or 0–100 grades, Anthropic's Community vs Verified labels, LobeHub's "Unvalidated" flag, claimed or verified badges (mcp.directory, mcp.so paid), Docker's signed images, and health checks on remote servers.

### Cited Findings
- Auto-populated from the official registry: PulseMCP (stopped direct submissions, points to the registry), mcp.directory (auto-imports), sub-registries generally (hourly sync). — [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/); [Registry Aggregators docs](https://modelcontextprotocol.io/registry/registry-aggregators). "One registry publish propagates to these surfaces," and servers can also appear "when a directory crawls GitHub for MCP config, even without a submission." — [roxyapi](https://roxyapi.com/blogs/mcp-registries-where-to-list-your-server-2026)
- Auto-populated from GitHub crawl: Glama (scrapes public GitHub), LobeHub (mostly crawled, about 98k), Gemini CLI gallery (topic `gemini-cli-extension`). — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5); [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/); [toolfound.com](https://toolfound.com/guides/mcp-server-directories)
- Glama signals: License, Quality and Maintenance grades plus a sandboxed check for risky behaviour, with no human queue. — [toolfound.com](https://toolfound.com/guides/mcp-server-directories); [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5)
- Anthropic: automated policy scan, Community by default, Verified after tool-by-tool testing. Organisations can request "verified" status with a paid plan and a proven domain. — [Claude docs](https://claude.com/docs/directory/publish)
- Sub-registries can attach security scan results, ratings and download counts under `_meta`. — [Registry Aggregators docs](https://modelcontextprotocol.io/registry/registry-aggregators)
- Discovery without credentials: the MCP spec requires auth only for tool execution, and Smithery's or Glama's probes fail with 401 or "Unhealthy" if `initialize`/`tools/list` require a key. One author allowlisted `initialize`, `notifications/initialized`, `ping`, `tools/list`, `prompts/list`, `resources/list` and `resources/templates/list`. — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5); [mentionagent.ai](https://mentionagent.ai/blog/mcp-server-directories/)
- `outputSchema` on tools raised a quality score by 10 points on Smithery (before the shutdown). Tool descriptions were the biggest lever on Glama's score. — [dev.to (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5); [dev.to playbook](https://dev.to/vdalhambra/from-0-to-27-directories-in-1-week-the-honest-mcp-distribution-playbook-2497)

### Inferences
Ranked plan for the four servers (my synthesis):
1. **Official MCP Registry**: DNS namespace, `mcpName` in npm, `mcp-publisher` in release CI. Low effort, feeds many catalogs. Then email GitHub partnerships for the GitHub/VS Code registry.
2. **Glama**: claim via `glama.json`, make the stdio build start without credentials, add a LICENSE, sharpen tool descriptions, add annotations and `outputSchema`. Low to medium effort. Unlocks punkpeye.
3. **punkpeye/awesome-mcp-servers** PRs with Glama badges (awesome-remote-mcp-servers for the hosted server). Low effort, slow merge.
4. **Anthropic directory**: the hosted JMAP server as an MCP connector (OAuth, privacy policy, annotations, test account), plus a plugin bundle with skills that can also carry the local servers. Medium to high effort, highest in-client reach for the funnel.
5. **Docker MCP Catalog** PRs for CalDAV, CardDAV and IMAP. Medium effort. Needs a permissive license.
6. **Cursor Marketplace, Cline marketplace (`entry.json` PR), LobeHub CLI claim**. Medium effort each, uncertain payoff (Cline backlog).
7. **mcp.so and mcpservers.org** free forms, with the optional $39 for dofollow backlinks to the product domain. Low effort, an SEO effect rather than installs.
8. Skip PulseMCP (registry-fed) and Smithery (directory only, intake unclear after Oct 2026).

### Gaps
- No independent security scanner (e.g. Invariant/Snyk mcp-scan, MCP-Shield) was found to be surfaced as a badge by directories in late 2026. Not researched within budget.
- No measured data links any signal (score, badge, verified label) to install counts.
