# README, repo metadata and naming for SEO and GEO: open source MCP servers (December 2026)

Scope: how an open source MCP server (TypeScript/Node, GitHub, npm) should write its README, repo metadata, package metadata, name and supporting files to be found by search engines, cited and recommended by AI assistants, scored well by MCP directories, and turned into installs. Context: four servers (CalDAV, CardDAV, IMAP drafts, and a server for the company's hosted JMAP mailbox), funnelling to the hosted product.

Research method: about 17 searches and fetches, preferring primary sources (Google Search Central, GitHub Docs, MCP registry docs, the READMEs of top MCP servers, Glama's own score pages, arXiv papers). Vendor studies (Ahrefs, Search Engine Land, Search Engine Journal) are labelled as such. Where only a search-engine summary was read and not the page itself, this is flagged.

## 1. What does a high-performing MCP server README contain, and in what order?

### Takeaway
The most-used MCP servers (GitHub's, Microsoft's Playwright) share one pattern. A first sentence says "a Model Context Protocol (MCP) server that does X for Y". One-click install badges come next, then a per-client install section with a standard JSON config, then configuration and environment variables, security and permissions, and a generated tool reference. Where a hosted (remote) option exists, GitHub puts it first and calls it the easiest setup.

### Cited Findings
- Playwright MCP opens with: "A Model Context Protocol (MCP) server that provides browser automation capabilities using Playwright." The next sentence explains the differentiator: structured accessibility snapshots, so no screenshots or vision models are needed. — [microsoft/playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)
- Playwright MCP section order: title, "Playwright MCP vs Playwright CLI" (a comparison section right at the top), Key Features, Requirements, Getting started, Configuration, User profile, Initial state, Configuration file, Standalone MCP server (HTTP transport), Security, Tools. — [playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)
- Playwright MCP gives one collapsible `<details>` block per client (Amp to Windsurf, alphabetical). Each holds the standard `mcpServers` JSON (`"command": "npx", "args": ["@playwright/mcp@latest"]`), a CLI one-liner (for example `claude mcp add playwright npx @playwright/mcp@latest`), the config file path, or the UI steps. — [playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)
- One-click install badges and their URL formats, as used by Playwright MCP:
  - VS Code: shields.io badge linking to `https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F<double-URL-encoded JSON {name,command,args}>`. VS Code Insiders uses `vscode-insiders%3A`.
  - Cursor: badge `cursor.com/deeplink/mcp-install-dark.svg` linking to `https://cursor.com/en/install-mcp?name=Playwright&config=<base64 JSON>`.
  - Goose: `block.github.io/goose/extension?cmd=npx&arg=...`. LM Studio: `lmstudio.ai/install-mcp?name=...&config=<base64>`. Kiro: `kiro.dev/launch/mcp/add?name=...&config=...`.
  — [playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)
- GitHub's MCP server uses a second VS Code form, `https://insiders.vscode.dev/redirect/mcp/install?name=github&config=...` (add `&quality=insiders` for Insiders), plus a Visual Studio badge pointing at `https://aka.ms/vs/mcp-install?...`. — [github/github-mcp-server README](https://raw.githubusercontent.com/github/github-mcp-server/main/README.md)
- github-mcp-server opens with "The GitHub MCP Server connects AI tools directly to GitHub's platform", then use cases. The **Remote GitHub MCP Server** (hosted at `https://api.githubcopilot.com/mcp/`, described as the easiest setup) comes before the **Local GitHub MCP Server** (Docker or binary). The README says hosts that cannot use the remote server can run the local one. — [github-mcp-server README](https://raw.githubusercontent.com/github/github-mcp-server/main/README.md)
- github-mcp-server's security content: a collapsed "Handling PATs Securely" section (environment variables, `.env` in `.gitignore`, `chmod 600`, token rotation, one token per project), the minimum scopes, per-tool OAuth scopes in the tool reference, and a read-only mode that blocks write tools. — [github-mcp-server README](https://raw.githubusercontent.com/github/github-mcp-server/main/README.md)
- Tool reference formats. github-mcp-server has an auto-generated toolset table, with each tool's parameters and OAuth scopes in collapsible sections. Playwright groups tools by capability in `<details>` blocks; each entry gives the bold tool name, title, description, parameters (name, type, optional, description) and **Read-only: true/false**. — [github-mcp-server README](https://raw.githubusercontent.com/github/github-mcp-server/main/README.md); [playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)
- The competing CalDAV servers found in search already advertise "works with any CalDAV-compatible calendar (Nextcloud, iCloud, FastMail, Yandex, etc.)", a read-only mode (`CALDAV_WRITE_ENABLED`), Docker images and tool counts ("27 tools"). These are the claims the company's servers are compared against. — [search results: madbonez/caldav-mcp write-up](https://dev.to/madbonez/give-your-ai-real-calendar-superpowers-with-mcp-caldav-5h69), [caldav-blade-mcp on PyPI](https://pypi.org/project/caldav-blade-mcp/), [PhilflowIO/dav-mcp](https://raw.githubusercontent.com/philflowio/dav-mcp/HEAD/README.md) (from search snippets; the pages themselves were not read)

### Inferences
- Recommended order for these servers: (1) H1 that carries the protocol keyword ("CalDAV MCP Server"). (2) One-sentence entity statement: "A Model Context Protocol (MCP) server that lets AI assistants (Claude, ChatGPT, Cursor, VS Code Copilot) read and manage events on any CalDAV calendar (Nextcloud, iCloud, Fastmail, Radicale, ...)." (3) Install badges. (4) A hosted option line if one applies (see section 7). (5) Quick start with the standard JSON. (6) Per-client `<details>` blocks. (7) Environment variables table. (8) Tool list with a read-only/write flag per tool. (9) Example prompts. (10) Security and permissions. (11) Tested servers / compatibility matrix. (12) Troubleshooting. (13) FAQ / comparison. (14) License.
- A "vs" section near the top, as Playwright does, is where a "CalDAV MCP vs hosted [brand] MCP" or "vs other CalDAV MCP servers" comparison fits naturally.
- A compatibility matrix that names specific servers (Nextcloud, iCloud, Fastmail, Radicale, Baïkal, SOGo, Google via CalDAV) gives the README the long-tail query terms ("iCloud calendar MCP", "Nextcloud MCP") that competitors already claim.

### Gaps
- I found no controlled data on which README sections drive installs (no A/B tests). The order above copies what the leaders do; nothing here measures its effect on conversion.
- I did not fetch the Context7, Supabase, Stripe, Notion or Sentry READMEs, so the pattern rests on two flagship repos plus competitor snippets.
- Claude Desktop one-click install (MCP Bundles, `.mcpb`, formerly `.dxt`) and Claude's connector directory were not verified in this session.

## 2. SEO for GitHub repos and npm packages

### Takeaway
Google treats AI Overviews and AI Mode as ordinary Search. A README that Google indexes is a candidate source, and no special files or markup are needed. On GitHub the levers are the repo name, the About description, up to 20 topics and the homepage link. On npm, search matches title, description, README and keywords, and an exact name match is boosted.

### Cited Findings
- Google: "optimizing for generative AI search is optimizing for the search experience, and thus still SEO". AEO and GEO are not a separate discipline. Focus on "non-commodity content". "There's no requirement to break your content into tiny pieces for AI", and "You don't need to write in a specific way just for generative AI search." — [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- Google: no "new machine readable files, AI text files, markup, or Markdown" are needed; "Google Search itself doesn't use them". Structured data "isn't required for generative AI search" but is still recommended for rich results. To appear, a page must be "indexed and eligible to be shown in Google Search with a snippet". — [Google Search Central: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- GitHub topics: at most 20 per repo, each up to 50 characters, lowercase letters, numbers and hyphens only. They are used to browse by subject on `github.com/topics/`, and GitHub suggests topics for public repos. — [GitHub Docs: classifying your repository with topics](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics)
- npm: "Search results are displayed based on keyword matching from the package's title, description, readme, and keywords"; search runs on OpenSearch. — [npm Docs: searching for packages](https://docs.npmjs.com/searching-for-and-choosing-packages-to-download/) (via search snippet)
- npm ranking: an older npm blog post says matches in the package name get higher weight. Algolia's npm-search (used by Yarn and others) searches name, description, keywords and owner, and boosts exact name matches to the top. npm's newer search sorts by downloads, dependents and last published date. — [npm blog: search update](https://blog.npmjs.org/post/156076312840/search-update); [algolia/npm-search](https://github.com/algolia/npm-search); [Socket: npm updates search experience](https://socket.dev/blog/npm-updates-search-experience) (via search snippets; the Socket article's date was not confirmed)
- npms.io scored packages on quality (README, tests, and so on), popularity and maintenance. — [npms paper, U. Waterloo](https://ece.uwaterloo.ca/~wshang/pubs/npms.pdf) (via search snippet)
- MCP directories mirror README content on many URLs. mcpservers.org, for example, serves the same CalDAV MCP listing in about ten languages (`/fr/`, `/de/`, `/pt-BR/`, ...), so the README text spreads far beyond GitHub. — mcpservers.org listing of a CalDAV MCP server (search results)

### Inferences
- The repo name, H1, About text and npm `description` should all contain the literal query string people type: "CalDAV", "MCP", "server", and the task ("calendar"). Example About: "MCP server for CalDAV calendars: let Claude, ChatGPT, Cursor and other AI assistants read and manage events on Nextcloud, iCloud, Fastmail and any CalDAV server."
- Set the GitHub "Website" field. It is the one prominent outbound link from the repo, so it should point at the server's own docs or landing page (with a UTM tag), not a generic home page.
- A separate landing or docs page per server (`brand.tld/mcp/caldav`) is not needed for Google to index the README. It does give three things the README cannot: a page the company controls and can measure, a canonical place for the hosted funnel, and a second ranking URL for the same query. This is reasoning from Google's guidance, not a measured result.
- Topics: use the high-traffic shared ones (`mcp`, `mcp-server`, `model-context-protocol`), protocol ones (`caldav`, `carddav`, `imap`, `jmap`, `webdav`, `icalendar`, `vcard`), task ones (`calendar`, `contacts`, `email`), and client ones (`claude`, `cursor`, `ai-agents`). That stays within 20.

### Gaps
- GitHub does not document how its own repository search ranks name, description, topics and README, and I found no Google statement about GitHub specifically.
- I found no current official weights for npm search.

## 3. GEO: what makes LLMs cite or recommend a tool

### Takeaway
The strongest evidence says AI answers draw mostly on third-party sources (reviews, lists, Reddit, Wikipedia-like references) and favour sources that are already cited widely. On-page formatting helps somewhat (the KDD 2024 GEO paper reports up to 40% higher visibility). llms.txt has close to zero measured effect on AI search: AI search bots barely fetch it. Results vary a lot from run to run, so single checks prove little.

### Cited Findings
- GEO paper (Aggarwal, Murahari, Rajpurohit, Kalyan, Narasimhan, Deshpande; KDD 2024): GEO methods "can boost visibility by up to 40%" in generative engine answers, and how well they work "varies across domains". — [arXiv:2311.09735](https://arxiv.org/abs/2311.09735). The per-method results usually quoted from the full paper (adding citations, quotations and statistics did best; keyword stuffing did not help; lower-ranked sources gained most) were not re-read in this session. Check the PDF before relying on them.
- A study of 40,000 AI responses with 250,000 citations found that AI search engines cite third-party content most, and that earning mentions on trusted third-party sites may be worth more than optimising your own domain. Citations per response: Perplexity 6.61, Gemini 6.1, ChatGPT 2.62. — [Search Engine Journal](https://www.searchenginejournal.com/ai-search-engines-often-cite-third-party-content-study-finds/540692/) (vendor study, via search snippet)
- About 8,000 citations (Rankscale.ai data): ChatGPT leans heavily on Wikipedia, Google's engines on Reddit, and Perplexity often on industry review and expert sites. AI platforms mention brands far more often than they cite them. — [Search Engine Land](https://searchengineland.com/how-to-get-cited-by-ai-seo-insights-from-8000-ai-citations-455284); [Search Engine Land: citations vs mentions](https://searchengineland.com/guide/ai-citations-vs-ai-mentions-data) (vendor data)
- 1,020 prompts across ChatGPT, Claude, Gemini and Perplexity: practical guides were 68% of citations for how-to questions, and buyer's guides and reviews were cited in 45% of answers to "best X" queries. Asked the same question twice on the same day, ChatGPT's cited domains overlapped only 41%. — [Axios, Oct 2026](https://axios.com/2026/10/28/ai-citation-source-geo) (via search snippet)
- Academic work notes that LLMs favour sources that are already widely cited (a "Matthew effect") and that big brands have an advantage over niche players. — [arXiv 2606.20065](https://arxiv.org/abs/2606.20065); [arXiv 2509.08919](https://arxiv.org/abs/2509.08919) (via search snippets)
- llms.txt, Ahrefs (137,210 domains, May 2026, published June 2026): 28% of domains publish one (an upper bound, because the sample skews technical), and 97% of those files got zero requests. AI bots made up 19.5% of the requests; GPTBot was the top AI fetcher; Claude-Code ranked high; AI retrieval bots (OAI-SearchBot, PerplexityBot, ...) were only 1.1%. Ahrefs concludes the likely audience is coding and agentic tools, not AI search, and calls the file "largely decoration" for ChatGPT, Perplexity and AI Overviews. — [Ahrefs llms.txt study](https://ahrefs.com/blog/llmstxt-study/)
- Other llms.txt data (secondary summaries): Otterly logged 84 llms.txt requests among about 62,100 AI bot visits; Limy logged 408 among more than 500M AI bot visits; SE Ranking found about 10% adoption with no clear effect on citations; Originality.ai saw adoption grow from 4,088 to 36,120 sites (June 2025 to May 2026) with near-zero reads. — [Optimizely summary](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/); [PPC Land](https://ppc.land/llms-txt-adoption-rises-8-8x-but-97-of-files-get-zero-ai-requests/)
- Google Search does not use llms.txt (see section 2). — [Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)

### Inferences
- For a niche such as "CalDAV MCP server", the GEO levers in order of evidence: (1) be listed with consistent names in the places LLMs retrieve from (MCP directories, awesome-lists, the official MCP registry, Reddit threads in r/mcp, r/selfhosted and r/nextcloud, HN Show posts, dev.to how-to guides). (2) Publish practical how-to guides ("Connect Claude to your Nextcloud calendar"), which the Axios study found dominate how-to citations. (3) Make the README's first sentence a clean, quotable entity statement. (4) Comparison or FAQ content for "best X" queries.
- llms.txt is cheap and harmless, and its one measured audience is coding agents. Ship it on the docs site, but do not expect any effect on search or citations.
- Because of the 41% run-to-run overlap, any GEO measurement needs many repeated prompts across engines, not spot checks.
- Speculative and unmeasured: training-data inclusion (being in GitHub and npm READMEs before model cutoffs) may influence unprompted recommendations more than retrieval does. No source here quantifies this.

### Gaps
- No study specific to developer tools or MCP servers on what makes an LLM recommend one server over another in chat (outside tool selection, see section 5).
- Whether FAQ blocks or schema.org markup affect citation by ChatGPT, Claude or Perplexity: no reliable evidence found. Google says structured data is not required for AI features.

## 4. Naming: conventions, generic versus branded, cost of renaming

### Takeaway
The ecosystem has no single convention: `x-mcp`, `mcp-x`, `x-mcp-server`, scoped `@brand/mcp`, and others. Competing CalDAV servers use `caldav-mcp`, `mcp-caldav`, `dav-mcp`, `davmcp` and `caldav-blade-mcp`. The generic, protocol-first names the company already has exactly match the obvious query ("caldav mcp"), which npm and Algolia boost. A brand-only name would give that up. The better move is to keep the generic slug and add the brand to the owner, the npm scope or a subtitle.

### Cited Findings
- Names in use: `@playwright/mcp` (scoped brand package), `github-mcp-server`, and CalDAV competitors `caldav-mcp` (npm and GitHub), `mcp-caldav`, `dav-mcp`, `davmcp` (DAVx⁵ project), `caldav-blade-mcp`. — [playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md); [CalDAV MCP search results](https://github.com/bitfireAT/davmcp); [socket.dev caldav-mcp](https://socket.dev/npm/package/caldav-mcp); [PyPI caldav-blade-mcp](https://pypi.org/project/caldav-blade-mcp/)
- Exact name matches rank first in Algolia's npm search, and name matches get extra weight in npm search. — [algolia/npm-search](https://github.com/algolia/npm-search); [npm blog](https://blog.npmjs.org/post/156076312840/search-update)
- Official MCP registry: GitHub-authenticated server names must start with `io.github.<username>/` (or a reverse-DNS namespace for a verified domain). For npm the registry checks ownership by reading `mcpName` in `package.json`, which "MUST match the server name from server.json". The npm package must be published before the registry entry, and the versions should match. PyPI and NuGet use an `mcp-name:` line in the README; OCI images use the `io.modelcontextprotocol.server.name` label. — [MCP Registry: package types](https://modelcontextprotocol.io/registry/package-types); [registry quickstart](https://modelcontextprotocol.io/registry/quickstart); [official registry requirements](https://raw.githubusercontent.com/modelcontextprotocol/registry/main/docs/reference/server-json/official-registry-requirements.md)
- GitHub renames and transfers: web traffic, issues, wikis, stars and followers carry over, and `git clone/fetch/push` to the old URL keep working. Not redirected: GitHub Pages project URLs (unless on a custom domain) and **GitHub Actions** referenced by the old name, which fail with "repository not found". Creating a new repo with the old name breaks the redirect. — [GitHub Docs: renaming a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository)
- Directory listings keep the old path after a move: the CalDAV server's mcpservers.org listing is still keyed on the original personal-account path (`/servers/<old-owner>/caldav-mcp`), even though the repo now lives in the company org. — mcpservers.org listing (observed in search results; not checked whether the site redirects)

### Inferences
- Keep `caldav-mcp`, `carddav-mcp` and `imap-mcp` as repo and npm names. They exactly match the query, and the unscoped npm name is scarce. Moving to `@brand/caldav-mcp` would lose the exact unscoped name match and break every config that says `npx caldav-mcp`. If brand scoping is wanted, publish the scoped name as well, have one depend on the other, and keep the unscoped name working.
- Put the brand in the places that do not cost query matching: the GitHub org, the registry name (`me.<brand>/caldav-mcp` via domain verification, or `io.github.<org>/caldav-mcp`), `author`, the homepage, and the README byline ("by [brand]").
- Name the hosted product's server with the brand plus the category (`<brand>-mcp`, About: "[Brand] MCP server: email, calendar and contacts (JMAP) for Claude, ChatGPT ..."). The brand alone carries no search demand yet, so the category words must appear in the About text and H1.
- A rename pays off only if the current name is ambiguous or taken. The cost is broken Actions references, stale directory listings (which do not follow redirects; see the observation above) and a split in accumulated mentions. If a rename happens: publish the new npm name, `npm deprecate` the old one with a pointer, update `mcpName` and `server.json`, and re-claim or re-submit every directory listing.
- The IMAP server only writes drafts. A name like `imap-mcp` promises full mailbox access, so state the scope in the first sentence and the About text ("drafts only: compose and save drafts, never sends") to avoid mismatched expectations and churn.

### Gaps
- No data on click-through or install rates for branded versus generic MCP names.
- I did not verify whether npm's current OpenSearch ranking still boosts exact name matches the way Algolia's index does.

## 5. MCP directory scoring and in-server tool names and descriptions

### Takeaway
Glama's score is dominated by tool definition quality (70%) and server coherence (30%), both read from `tools/list`. A missing LICENSE blocks installation on Glama. Smithery publishes no formula; practitioners report that full tool descriptions and input schemas move its score most. Separately, a 2026 study shows that description quality changes which server an LLM picks: a standard-compliant description was chosen 72% of the time against four equivalent rivals.

### Cited Findings
- Glama overall score = Tool Definition Quality 70% + Server Coherence 30%. Tiers: A ≥3.5, B ≥3.0 (passing), C ≥2.0, D ≥1.0, F <1.0. A server page reports the tool roll-up as 60% mean TDQS + 40% minimum TDQS, so one weak tool drags the score down. — [Glama score pages (search result summary)](https://glama.ai/mcp/servers/cpcc/moa/score); [Glama methodology](https://glama.ai/mcp/methodology)
- Glama TDQS per-tool dimensions (1–5 each): Purpose Clarity, Usage Guidelines, Behavioral Transparency, Parameter Semantics, Conciseness, Contextual Completeness. Server Coherence (equal weights): Disambiguation, Naming Consistency, Tool Count Appropriateness, Completeness. Scores come from introspecting `tools/list` and refresh on every sweep. — [Glama TDQS blog post](https://glama.ai/blog/2026-04-03-tool-definition-quality-score-tdqs); [Context7 score page](https://glama.ai/mcp/servers/upstash/context7/score) (Context7 scored 4.6/5 with 2 tools: Disambiguation 5, Naming 5, Tool Count 4, Completeness 4)
- Glama also checks: a README.md is present, a LICENSE (servers without one "cannot be installed"), a `glama.json` metadata file, and tool usage in the last 30 days. Its scans check that the server works and has no obvious security issues. — [Glama score pages (search result summary)](https://glama.ai/mcp/servers/MCPAmpel/mcpampel/score)
- Smithery: no official formula found. A practitioner post says a 60/100 rises to 100 mainly by giving every tool a description and a full `inputSchema`, plus complete package metadata and `smithery.yaml`. Rescans follow new package releases (one server reports about 5–10 minutes). — [DEV: your MCP server scores 60/100 on Smithery](https://dev.to/francofuji/your-mcp-server-scores-60100-on-smithery-what-it-means-and-how-to-hit-100-1h2b); [mingli-mcp release notes](https://glama.ai/mcp/servers/@spyfree/mingli-mcp/blob/5666a6ca1a36f76771f35914910e5a23cbd57946/RELEASE_NOTES_v1.0.9.md) (third-party)
- "From Docs to Descriptions" (arXiv 2602.18914, preprint, 10,831 servers) defines four dimensions (Accuracy, Functionality, Information completeness, Conciseness) and 18 smells. The most common: repeated or generic tool names (73% of servers), confusing functional descriptions, wrong parameter meaning, missing return values, no trigger conditions. In a gpt-4o-mini ablation, Functionality (+11.6 pts) and Accuracy (+8.8 pts) affected selection most, and Conciseness barely mattered (+1.5). In groups of five equivalent servers, the standard-compliant one was chosen 72% of the time against a 20% baseline. The authors recommend distinctive tool names, stating when to use a tool, documenting every parameter, return value and side effect, and claiming nothing the code doesn't do. — [arXiv 2602.18914](https://arxiv.org/html/2602.18914v1)
- "MCP Tool Descriptions Are Smelly!" (arXiv 2602.14878; 856 tools, 103 servers): fixing smells improves agent performance but costs context tokens. — [arXiv 2602.14878](https://arxiv.org/abs/2602.14878) (via search snippet)
- Other catalogs score differently. Archestra, for example, weights protocol 40, GitHub 20, docs 20, code quality 20. — [Archestra quality score](https://archestra.ai/blog/mcp-catalog-quality-score-explained) (via search snippet)

### Inferences
- Tool descriptions are the one discovery lever with experimental backing at the point of choice, when an agent picks among installed servers. They also drive Glama's grade. Treat them as marketing copy that must be literally true.
- Use distinctive, prefixed tool names (`caldav_list_events`, not `list_events`). A user who runs the CalDAV server next to Google Calendar or the hosted product's server then gets no name collisions, which also covers Glama's Disambiguation and Naming Consistency.
- Each description should say: what it does, when to use it (and when to use a sibling tool instead), its parameters with meaning and format (RFC 5545 date-time, timezone), what it returns, and any side effects (writes to the server, sends invitations). Mark annotations (`readOnlyHint`, `destructiveHint`) where the SDK supports them; I did not verify whether directories read them.
- The README's tool table should be generated from the same source as `tools/list`, as Playwright's and GitHub's are, so the README never drifts from what agents see.

### Gaps
- Glama's exact Server Coherence formula and whether README content counts toward the score: not confirmed (the open source TDQS repo was not read).
- Smithery's official scoring: not found.
- PulseMCP, mcp.so and the official registry's ranking or "featured" logic: not researched.

## 6. Expressing the hosted-product funnel without hurting trust

### Takeaway
GitHub's own MCP server shows an accepted pattern: present the hosted (remote) server first as the easiest path, and the self-run local server second as fully supported. For servers that work with any third-party CalDAV, CardDAV or IMAP backend, the trustworthy form is to lead with "works with any server", list tested providers, and put the hosted option in one clearly labelled line and in the comparison/FAQ section.

### Cited Findings
- github-mcp-server puts the hosted remote server (`https://api.githubcopilot.com/mcp/`, "easiest") first and the local Docker/binary server second, with a note that hosts without remote support can use local. — [github-mcp-server README](https://raw.githubusercontent.com/github/github-mcp-server/main/README.md)
- Playwright MCP puts a "Playwright MCP vs Playwright CLI" comparison right after the intro, which steers users to the sibling product where it fits better. — [playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)
- AI engines cite third-party content more than vendor pages (see section 3), so self-promotion inside a README gets little GEO credit compared with independent mentions. — [Search Engine Journal](https://www.searchenginejournal.com/ai-search-engines-often-cite-third-party-content-study-finds/540692/)

### Inferences
- Suggested wording, below the install badges: "Works with any CalDAV server: Nextcloud, iCloud, Fastmail, Radicale, Baïkal and more (tested list below). Prefer not to run anything? [Brand] hosts mail, calendar and contacts with a built-in MCP endpoint: [link]." This is one line, factual, and leaves the open source path intact.
- In the FAQ: "Should I use this or [Brand]'s hosted MCP?" with an honest table (self-hosted: free, your server, local credentials, stdio; hosted: OAuth, remote URL, no install, also mail via JMAP).
- Trust risks to avoid: hiding features in the open source server to push upgrades, telemetry that isn't disclosed, and making the hosted link the first heading. The leading examples keep the OSS path fully documented.
- Track the funnel with UTM-tagged links from the README, the GitHub "Website" field and the npm `homepage`.

### Gaps
- No data on README-to-hosted conversion rates, or on whether a hosted-first layout reduces stars or trust for third-party-backend servers. GitHub's case differs because the OSS and hosted servers talk to the same GitHub backend.

## 7. Visual assets: demo GIFs, social preview, logos

### Takeaway
GitHub's social preview image (1280×640, under 1 MB) controls how the repo looks when its link is shared. Without one, GitHub shows a generic card with the owner's avatar. I found no evidence that GIFs or logos affect search or LLM citation. Their value is human conversion, and that is unmeasured in the sources found.

### Cited Findings
- GitHub social preview: PNG, JPG or GIF, under 1 MB, at least 640×320, best at 1280×640. A solid background is recommended. Without a custom image, links show basic repo info and the owner's avatar. — [GitHub Docs: social media preview](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)
- The leading READMEs studied (GitHub, Playwright) rely on badges and text, not hero GIFs, for install conversion. — [playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md); [github-mcp-server README](https://raw.githubusercontent.com/github/github-mcp-server/main/README.md)

### Inferences
- Give each server its own social preview image naming the protocol and the clients ("CalDAV MCP server · Claude · Cursor · VS Code"), with the brand mark small. It shows on HN, Reddit, Slack and X when the repo link is shared.
- A short demo (an assistant creating an event on a Nextcloud calendar) is useful on the landing page and in Reddit or HN posts. In the README, keep it below the install snippet so it doesn't push install instructions below the fold. Put a text transcript of the demo prompt next to it, because LLMs and crawlers do not read GIFs.
- Directories (Glama, Smithery, the MCP registry's `icons`) can show a logo. Use one square icon per server, consistent across all four.

### Gaps
- No evidence found on whether GIFs or videos in READMEs raise stars or installs.
- Whether the MCP registry `server.json` icon is shown by clients: not verified.

---

## Auditor checklist (each item is checkable against a repo)

### Name and identity
- [ ] The repo name contains the protocol keyword plus `mcp` (`caldav-mcp`, `carddav-mcp`, `imap-mcp`; branded server: `<brand>-mcp`).
- [ ] The npm package name matches the repo name. If a scoped `@brand/...` name exists, the unscoped name still installs and works.
- [ ] `package.json` has `mcpName` equal to the `server.json` `name`, the server is published in the official MCP registry, and the `server.json` version equals the npm version.
- [ ] The same display name ("CalDAV MCP Server") is used in the README H1, the GitHub About text, the npm description, `server.json` `title`/`description`, and the Glama, Smithery, PulseMCP and mcp.so listings.
- [ ] Directory listings point to the current GitHub owner/path, not a pre-transfer path.
- [ ] Every tool name has a server-specific prefix (e.g. `caldav_*`), and no tool name collides with the sibling servers or the hosted server.

### GitHub repo metadata
- [ ] The About description is at most about 160 characters and contains: "MCP server", the protocol (CalDAV/CardDAV/IMAP/JMAP), the task (calendar/contacts/email drafts), and at least two client names.
- [ ] The Website field is set to a server-specific docs or landing URL with UTM parameters.
- [ ] 10–20 topics, including `mcp`, `mcp-server`, `model-context-protocol`, the protocol topic(s), the task topic(s) and at least two client topics.
- [ ] A custom social preview image is uploaded (1280×640, under 1 MB, solid background).
- [ ] A LICENSE file is present at the root (Glama blocks installation without one).
- [ ] Releases are tagged, with notes; the last commit or release is under 90 days old (Glama "Activity").

### README structure (top to bottom)
- [ ] H1 contains the protocol keyword and "MCP Server".
- [ ] The first sentence is a standalone entity statement: "A Model Context Protocol (MCP) server that lets <clients> <do X> on <any Y server>."
- [ ] One-click install badges for at least VS Code, VS Code Insiders and Cursor sit directly below the intro, and their URLs decode to a working config.
- [ ] A one-line hosted option appears after the badges, not before the open source install instructions.
- [ ] Quick start with the standard `mcpServers` JSON block (`npx -y <pkg>`).
- [ ] Per-client collapsible sections for at least Claude Desktop, Claude Code (CLI one-liner), Cursor, VS Code, Windsurf and ChatGPT/Codex, each with the config file path.
- [ ] An environment variables table (name, required, default, example, meaning).
- [ ] A compatibility section naming tested backend servers (e.g. Nextcloud, iCloud, Fastmail, Radicale, Baïkal; Gmail and Outlook via IMAP where it applies) with a status for each.
- [ ] A tool reference generated from the code: name, description, parameters, read-only/write flag.
- [ ] At least 3 example prompts in plain text.
- [ ] A Security and permissions section: where credentials live, app-password guidance, read-only mode (if any), what the server can write or send, network destinations, and that there is no telemetry (or what telemetry there is).
- [ ] A troubleshooting section covering at least auth failure, self-signed TLS, wrong server URL or discovery, and timezone issues.
- [ ] A FAQ or comparison section ("this vs other CalDAV MCP servers", "self-hosted vs [brand] hosted"), written as questions people actually ask.
- [ ] Any demo GIF or video sits below the quick start and has a text caption or transcript.
- [ ] No claimed capability is missing from the code (spot-check 3 claims).

### Package metadata (npm)
- [ ] `description` matches the GitHub About text (or is close to it).
- [ ] `keywords` include `mcp`, `mcp-server`, `model-context-protocol`, the protocol, the task, and client names.
- [ ] `homepage`, `repository`, `bugs` and `author` are set; `homepage` points to the server-specific page.
- [ ] `bin` is set so `npx <pkg>` starts the server, and `engines.node` is declared.
- [ ] The npm README is the full README (not a stub).

### Tool definitions (what agents and directories read)
- [ ] Every tool has a description that states what it does, when to use it, what it returns, and its side effects.
- [ ] Every parameter has a type and a description that gives the format (e.g. ISO 8601 or RFC 5545, timezone handling).
- [ ] Tool annotations (`readOnlyHint`, `destructiveHint`) are set wherever the SDK supports them.
- [ ] The Glama score page shows tier B (≥3.0) or better, and no single tool scores below 3.
- [ ] `glama.json` (and `smithery.yaml` if listed on Smithery) is present and the listing is claimed.

### Supporting web presence (GEO)
- [ ] A landing or docs page per server on the company domain, with the same entity statement, install snippets, FAQ, and a link to the GitHub repo.
- [ ] `llms.txt` on the docs domain linking each server's docs (cheap; aimed at coding agents, no proven effect on search).
- [ ] At least one how-to article per server on a third-party site (dev.to, a blog, or a community forum such as Nextcloud's) that names the server exactly.
- [ ] Listed in the official MCP registry, Glama, Smithery, PulseMCP and mcp.so, and in at least one awesome-mcp-servers list under the right category.
- [ ] Mentioned with the exact name in at least one relevant Reddit or HN thread (r/mcp, r/selfhosted, r/nextcloud, Show HN).
- [ ] GEO checks run with repeated prompts (at least 5 runs per engine for "CalDAV MCP server", "connect Claude to Nextcloud calendar", "MCP server for iCloud contacts"), with results logged over time rather than single spot checks.
