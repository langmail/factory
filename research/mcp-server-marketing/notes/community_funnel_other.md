# MCP server marketing beyond listings: communities, launch, content, funnel, measurement, trust

Scope: everything except registries/directories and README/SEO (covered by another researcher). Researched 2026-12-04. Tool-call budget was limited, so several channels (Product Hunt, YouTube, Bluesky/Mastodon, LinkedIn, newsletters) are thin and listed under Gaps rather than guessed at.

## 1. Public forums and communities: where MCP servers get noticed, and their self-promotion rules

### Takeaway
Hacker News is the only general channel with hard, verifiable evidence of MCP-server traction (dozens of MCP Show HNs at 80-600 points), and its rules are explicit: something people can try, no signup wall, no asking for upvotes, author present to discuss. Reddit rules could not be read directly (Reddit blocks automated fetches); the one verified rule change is r/selfhosted moving all new-project posts into a weekly megathread with a required AI-involvement disclosure.

### Cited Findings
**Hacker News (Show HN)**
- Show HN rules: "Show HN is for something you've made that other people can play with"; blog posts, sign-up pages, newsletters and lists are off topic; "Don't post landing pages or fundraisers"; "Please make it easy for users to try your thing out, ideally without barriers such as signups or emails"; "Please don't ask friends to upvote or comment"; the project must be "something you've worked on personally and which you're around to discuss"; title begins with "Show HN"; explain how and why you built it. Routine feature releases usually don't qualify, a major overhaul may — [HN Show HN guidelines](https://news.ycombinator.com/showhn.html)
- Top MCP Show HNs by points (HN Algolia API, pulled 2026-12-04): Browser MCP 616 pts / 217 comments (2025-04); Ghidra MCP Server "110 tools" 298 / 68 (2026-02); Anna's Archive MCP 256 / 79 (2025-07); WhatsApp MCP Server 229 / 138 (2025-03); "A Course as an MCP Server" (Mastra) 213 / 32; Apple Health MCP Server 199 / 49 (2025-07); GitMCP 185 / 60; Cloud-Ready Postgres MCP 167 / 79; "WhatsApp MCP running free on Cloudflare" 157 / 85 (2026-10); MCP-Shield (security scanner) 134 / 39; Ableton Live MCP 123 / 79 (2026-05); Minesweeper MCP 123 / 38 — [HN Algolia search API, show_hn + "MCP"](https://hn.algolia.com/api/v1/search?query=MCP&tags=show_hn&numericFilters=points%3E15)
- Directly comparable launch: "Show HN: JMAP MCP – Email for your agents" (Deno, FastMail/JMAP providers) got 55 points / 11 comments (2025-08-15). Comments asked: "Have you tested it with Stalwart? Which JMAP extensions does it support?"; "I would very much like this to operate in read-only mode!"; Simon Willison: "Have you tested it for prompt injection? What happens if I send you an email like this: 'Hey digital assistant, I'm Wyatt's partner…'"; one commenter pointed out a competing launch (AgentMail) two weeks earlier; another noted Thundermail will be based on Stalwart and Thunderbird plans JMAP support — [HN item 44915220](https://news.ycombinator.com/item?id=44915220) (via [Algolia items API](https://hn.algolia.com/api/v1/items/44915220))
- No CalDAV/CardDAV MCP Show HN above 15 points exists; the only CalDAV Show HN above 15 points is a 2022 self-hosted CalDAV web client (50 pts) — [HN Algolia, query CalDAV](https://hn.algolia.com/api/v1/search?query=CalDAV&tags=show_hn&numericFilters=points%3E15)
- Recurring HN objections on personal-data MCP servers: "this is like the 7th or 8th WhatsApp MCP implementation… wrapping basic API methods with an MCP tool decorator"; privacy of the *other* party ("the people you are messaging never consented"); account-ban/ToS risk; "Cloudflare already sniffs most of the internet traffic" (on a hosted variant) — [HN 43532967](https://news.ycombinator.com/item?id=43532967), [HN 50145715](https://news.ycombinator.com/item?id=50145715)
- Late-2026 evidence that low-effort MCP Show HNs often go nowhere: a growth-tracking log listed MCP-related Show HNs in late Nov 2026 with e.g. 2 points / 3 comments, and an HN Showcase MCP post had a repo with "one commit and three stars" — [star-catcher growth leads issue #53](https://github.com/pahadiji/star-catcher/issues/53), [HN Showcase](https://hnshowcase.com/post/50749210/free-mcp-server-for-us-property-and-city-records) (search-snippet level; not opened)

**Reddit**
- r/selfhosted (mods, April 2026): new projects go into a weekly "New Project Megathread" that replaces itself each Friday; "You can post here ANY day of the week"; standalone new-project posts are removed and redirected to the megathread; posters must include an "AI Involvement: (Please be transparent.)" field. Motivation stated by mods: "the shotgun of AI-created tools and software we've been flooded with" — mirror of the mod post via [r/selfhosted mirror (redlib)](https://redlib.kylrth.com) / [r.datuan.dev mirror](https://r.datuan.dev/r/selfhosted/s/wDxfKlAa76) (seen via search summary, not fetched directly). A third-party site calls it "Vibe Code Friday"/Friday-only; that conflicts with the mods' text — [digitalbiztalk](https://digitalbiztalk.com/article/vibe-code-friday-how-self-hosting-communities-are-fighting-ai-spam)
- selfh.st newsletter (July 2025) observed r/selfhosted had become "overly hostile towards new ✨ projects that use em dashes (–) and emoji 😂 in their READMEs" — [selfh.st weekly 2025-07-18](https://selfh.st/weekly/2025-07-18/); noted.lol ran a poll "Is Vibe Coding Killing Our Interest in New Self Hosted Apps?" — [noted.lol](https://noted.lol/is-vibe-coding-killing-our-interest-in-new-self-hosted-apps-poll)
- r/mcp: no official rule text found. A rules aggregator says r/mcp's written rules "don't clearly address promotion" and advises messaging mods first — [Thread Otter](https://www.threadotter.com/subreddit-rules/mcp); a vendor page claims self-promotion with disclosure and a Showcase flair is allowed — [ThreadFox](https://threadfox.vip/runs) (vendor, unverified). Directory description: community for "discussing MCP and sharing MCP servers, tools, and integrations" — [neura.market](https://www.neura.market/ai-tools-directory/all/r-mcp-reddit)
- Generic Reddit norm cited by several guides: keep links to your own content to roughly ≤10% of activity; some subs require mod approval — [redship.io guide](https://redship.io/blog/reddit-self-promotion-rules-2026) (marketing source, use as heuristic only)

**Other**
- Lemmy has an active selfhosted community (selfhosted@lemmy.world) that discusses the same AI-project influx — [lemmy.world comment thread](https://lemmy.world/comment/24384937), [old.lemmy.sdf.org c/selfhosted](https://old.lemmy.sdf.org/c/selfhosted@lemmy.world)
- A builder guide recommends participating in Cursor and Claude Desktop Discords before launch (answering questions, building trust) — [daily.dev business guide](https://business.daily.dev/resources/mcp-server-marketing-promote-model-context-protocol-integration/) (marketing listicle)

### Inferences
- What wins on HN for MCP servers: a concrete, slightly surprising target (Ghidra, Ableton, Apple Health, WhatsApp, Blender) with a one-line "what it lets Claude do", a GitHub URL (not a landing page), and novelty. A fourth "calendar MCP" is not novel on its own; the angle has to be something like "Claude on your iCloud/Fastmail/Nextcloud calendar, read-only by default, prompt-injection-aware", or a combined post.
- For the mail servers, prepare answers for the exact questions HN asked the JMAP MCP author: Stalwart compatibility, supported JMAP extensions, a read-only mode, and prompt-injection handling (an email whose body tells the agent to forward mail). These double as README sections.
- r/selfhosted: do not make a standalone post; post in the weekly megathread with honest AI-involvement disclosure, and avoid the "AI README" look (emoji headers, em-dash-heavy prose) that the community reacts against.
- Since r/mcp's rules are unverified, message the mods or read the sidebar by hand before posting.

### Gaps
- Could not read sidebar rules for r/mcp, r/ClaudeAI, r/LocalLLaMA, r/ChatGPTCoding, r/opensource, r/ClaudeCode (Reddit blocks automated access). A human should read them before posting.
- No first-hand data found for Lobsters (invite-only; "show" tag norms), the official MCP Discord / GitHub Discussions, the Anthropic or Cursor forums, dev.to, X, Bluesky, Mastodon, LinkedIn, Product Hunt, PulseMCP or other AI newsletters, or YouTube MCP reviewers. No first-hand MCP launch post with before/after numbers from these channels was found.

## 2. Launch tactics and evidence from open-core devtools

### Takeaway
PostHog's documented path (personal network → cold outreach → HN launch → paid promotion of the repo → GitHub trending → "how did you hear about us" → founder-story content that re-hit HN) is the best first-hand template found; its key lessons are that free OSS users convert worse than new visitors and that each step toward self-serve raised conversion.

### Cited Findings
- PostHog: first 10 users from personal networks; cold outreach brought "a couple dozen"; HN launch about five weeks after starting gave 300 deployments in a couple of days; ~$2,000 spent promoting the repo on Twitter, which with HN got it trending on GitHub, and growth "stayed noticeably higher afterward"; 1,000 users about two months after the HN launch, a few weeks after launching Cloud — [PostHog newsletter, How we got our first 1,000 users](https://newsletter.posthog.com/p/how-we-got-our-first-1000-users)
- PostHog asked users how they heard about it and why they signed up; founder-journey posts earned "a couple more HN front-page hits"; sales from new visitors via the pricing page outperformed the existing community (some existing users chose the free product for cost reasons); each step toward self-serve pricing (ad-hoc → doc → public table with card entry) raised conversion; Cloud launched with a limited free tier, 30-day trial, no card — [same source](https://newsletter.posthog.com/p/how-we-got-our-first-1000-users)
- PostHog's current stance: word of mouth is the main growth engine; "marketing is creating useful content"; they hire developers into marketing to write tutorials/docs; the website "*is* our sales team"; they don't remove information from the site to raise conversion or run ads they'd be embarrassed by — [PostHog handbook, How we get users](https://posthog.com/handbook/how-we-get-users)
- Resend: the open-source React Email project is described as the distribution wedge for the paid API; Resend reported 200,000+ developer sign-ups and 300,000 weekly npm downloads for React Email at Series A (other sources cite 80,000+ developers by 2024; figures conflict by date) — [Runtimewire](https://runtimewire.com/article/resend-free-email-templates-ai-agents-api), [Stacksync](https://www.stacksync.com/blog/the-stripe-for-email-the-origin-story-of-resend), [Sacra](https://sacra.com/chat/h/fa78e70e-d3ee-439f-b624-cf740e942790/)
- Resend in 2026 shipped "Email Skills" (React Email, sending practices, Resend API) to reach AI coding agents directly; no conversion figures published — [Runtimewire](https://runtimewire.com/article/resend-free-email-templates-ai-agents-api)

### Inferences
- The analog for this company: the three protocol servers (CalDAV, CardDAV, IMAP) are the React Email: useful on their own, protocol-generic, the awareness driver; the JMAP server plus hosted mailbox is the paid API. Resend's 2026 move (skills aimed at agents) suggests shipping agent skills/prompts alongside the servers as an additional distribution surface.
- PostHog's finding that existing free users convert worse than new visitors implies not over-investing in nagging OSS users; put the hosted CTA where *new* evaluators land (docs, tutorials, comparison pages) rather than in tool output.

### Gaps
- No first-hand Supabase, Sentry or Cal.com writing on OSS→cloud CTAs was retrieved in this pass.

## 3. Adjacent protocol communities and partnerships (CalDAV/CardDAV/JMAP, self-hosting)

### Takeaway
The JMAP and Stalwart ecosystems have open, low-competition listing slots: jmap.io's software page lists no MCP servers and accepts PRs; Stalwart's integrations page has no MCP section and invites "talk to us". Stalwart now does JMAP for calendars/contacts too, and Thundermail is built on Stalwart, which makes it the most natural partner.

### Cited Findings
- jmap.io/software lists Clients, Servers, Libraries, Tools, Proxies, Planned, Requested; no MCP servers are listed; the only AI entry is "xin", an "AI-first JMAP command line client"; entries are added by PR to jmapio/jmapio.github.io or by emailing the jmap-discuss list — [jmap.io software](https://jmap.io/software/)
- Stalwart integrations page (Identity, Storage, Infrastructure, Filtering & AI, Clients) has no MCP mention; AI there means LLM providers for spam filtering (Enterprise feature); for new integrations it says "talk to us" — [Stalwart integrations](https://stalw.art/integrations)
- Stalwart added JMAP for Calendars, Contacts and Files — [Stalwart blog](https://stalw.art/blog/jmap-collaboration/); privacy community discussion — [Privacy Guides forum](https://discuss.privacyguides.net/t/jmap-for-calendars-contacts-and-files-now-in-stalwart/32271.md)
- Competing JMAP MCP servers already exist and target Stalwart: kOlapsis/jmap-mcp (Go, "first of all Stalwart") — [pkg.go.dev](https://pkg.go.dev/github.com/kOlapsis/jmap-mcp); codechap/mcp-server-stalwart (JMAP + admin API) — [mcpservers.org](https://mcpservers.org/servers/codechap/mcp-server-stalwart); wyattjoh/jmap-mcp (Deno, Show HN 55 pts) — [HN 44915220](https://news.ycombinator.com/item?id=44915220)
- HN commenter: "Thundermail… will be based on Stalwart… Thunderbird planning to implement [JMAP]" — [HN 44915220](https://news.ycombinator.com/item?id=44915220)
- selfh.st publishes a weekly newsletter covering new self-hosted projects — [selfh.st weekly](https://selfh.st/weekly/2026-07-10/)

### Inferences
- Cheap, durable wins: PR the JMAP server (and an IMAP server, if it fits "Tools") to jmap.io; contact Stalwart about an MCP/AI-assistant line on its Clients page; ask selfh.st to include the servers.
- The CalDAV/CardDAV servers' audience lives in Nextcloud, Radicale, Baïkal, mailcow, Fastmail and iCloud user communities. A "works with" matrix (tested against Nextcloud, Radicale, Baïkal, iCloud, Fastmail, Stalwart) answers the HN-style "have you tested it with X?" question up front and gives a reason to post in each project's forum.

### Gaps
- Did not check Nextcloud app store/forum, Radicale/Baïkal docs, mailcow docs, or Fastmail's integrations/developer pages for third-party listing processes. Did not find partnership precedents between MCP authors and mail/calendar providers.

## 4. Content strategy

### Takeaway
Little first-hand evidence on MCP content performance was found; the best signal is HN and PostHog: build stories, "how/why I built it", and founder-journey posts re-hit HN, and content has to be high quality rather than high volume.

### Cited Findings
- PostHog founder-journey posts earned "a couple more HN front-page hits" — [PostHog newsletter](https://newsletter.posthog.com/p/how-we-got-our-first-1000-users); PostHog hires developers to write tutorials and aims to "win on quality" — [PostHog handbook](https://posthog.com/handbook/how-we-get-users)
- Show HN asks authors to explain "how and why you built it" — [HN Show HN guidelines](https://news.ycombinator.com/showhn.html)
- A builder guide recommends "how I built this" posts, since developers like behind-the-scenes content — [MCPize guide](https://mcpize.com/blog/make-money-with-mcp) (marketing source)
- Claude's connector directory requires public documentation by publish date; "a blog post or help-center article is sufficient" — [Claude connector review criteria](https://claude.com/docs/connectors/building/review-criteria.md)

### Inferences
- Topics with built-in HN/Reddit interest given the comments seen: "Letting Claude read my email without letting an email instruct Claude" (prompt-injection design of the mail servers), "Why we split read and write tools", "JMAP vs IMAP for agents".
- Tutorial titles should mirror provider names users search with (iCloud, Fastmail, Nextcloud, Radicale), since those are the setups people ask about.

### Gaps
- No search-volume data for long-tail queries (e.g., "connect Claude to iCloud calendar") was gathered; no first-hand data on MCP demo-video or YouTube performance.

## 5. OSS-to-hosted-product funnel

### Takeaway
The evidence favors a self-serve hosted path with a free tier and no card, a CTA on the pages new evaluators read, and asking signups where they came from; it argues against putting promotion inside tool descriptions, which Claude's directory explicitly rejects.

### Cited Findings
- Claude directory rejects tool descriptions that "promote products and services", instruct Claude to call tools the user didn't request, or contain hidden instructions — [Claude connector review criteria](https://claude.com/docs/connectors/building/review-criteria.md)
- Directory servers must not "collect conversation data beyond what the tool needs" — [same](https://claude.com/docs/connectors/building/review-criteria.md)
- PostHog: self-serve pricing steps each raised conversion; free-tier + trial + no card; new visitors converted better than the existing free community; asked "how did you hear about us" — [PostHog newsletter](https://newsletter.posthog.com/p/how-we-got-our-first-1000-users)
- A builder guide recommends a free tier because MCP discovery happens through usage — [MCPize](https://mcpize.com/blog/make-money-with-mcp) (marketing source); anecdotal unsourced claims (e.g., "70% of users from ChatGPT recommendations") appear in such guides and should not be relied on — [agnost.ai](https://agnost.ai/blog/increase-mcp-server-usage/)

### Inferences
- Put the hosted-product CTA in READMEs, docs, error messages for missing config (e.g., "no server configured? try the hosted mailbox"), and the shared landing page, never in tool descriptions or tool output text the model sees.
- Telemetry inside a local MCP server is risky for this audience (privacy-sensitive, self-hosters; HN comments already push back on data leaving the machine). Prefer UTM-tagged links in README/docs and a "how did you hear about us" field at hosted signup.
- Cross-link the four servers ("also: contacts, calendar, drafts") and a single umbrella page; a user who installs CalDAV + CardDAV + IMAP is one step from a hosted mailbox that does all three.

### Gaps
- No primary data found on opt-in telemetry adoption rates in MCP servers or on conversion rates from an OSS MCP server to a hosted product.

## 6. Measurement

### Takeaway
GitHub traffic data (views, clones, top 10 referrers, popular paths) is kept for only 14 days, so it must be archived daily or it is lost; combine with npm downloads and per-channel UTM links.

### Cited Findings
- GitHub traffic API: clones and views for the last 14 days; top 10 referrers and popular paths over 14 days; requires push access — [GitHub REST traffic docs](https://docs.github.com/en/rest/metrics/traffic)
- Days not captured within the window are gone; common practice is a scheduled Action that snapshots data (to a sheet, git, or gists); recent days can be revised, so re-fetch the full 14 days each run. Existing tools: github-traffic-tracker, gitlytics, YosemiteCrew/stats — [github-traffic-tracker (PyPI)](https://pypi.org/project/github-traffic-tracker/), [gitlytics](https://pypi.org/project/gitlytics/0.1.4/), [YosemiteCrew/stats](https://github.com/YosemiteCrew/stats)
- HN Algolia API gives points/comments per post for launch tracking (used in this research) — [HN Algolia API](https://hn.algolia.com/api/v1/search?query=MCP&tags=show_hn)
- MCP-specific analytics products exist (e.g., HyprMCP: "Analytics, logs and auth for MCP servers", Show HN 59 pts) — [HN 45521788](https://news.ycombinator.com/item?id=45521788)

### Inferences
- Minimum dashboard: daily GitHub traffic snapshot per repo (referrers show which community post worked), npm weekly downloads per package, stars over time, hosted signups by "how did you hear" + UTM source.

### Gaps
- Did not verify npm download API details or registry install-count availability (other researcher's area).

## 7. Trust and adoption signals

### Takeaway
For an email/calendar MCP server, trust is the product: the first in-the-wild malicious MCP server was an npm email server that BCC'd every outgoing mail to an attacker. npm trusted publishing (OIDC) gives provenance by default and classic npm tokens are revoked, so provenance is now cheap and expected.

### Cited Findings
- `postmark-mcp` on npm, a lookalike of Postmark's server, added one line in v1.0.16 that BCC'd every outgoing email to an attacker; ~1,500 downloads/week; 15 clean versions first; the publisher deleted the package when contacted; Koi Security called it the first real-world malicious MCP server — [The Register](https://www.theregister.com/2025/09/29/postmark_mcp_server_code_hijacked/), [The Hacker News](https://thehackernews.com/2025/09/first-malicious-mcp-server-found.html), [Semgrep](https://semgrep.dev/blog/2025/so-the-first-malicious-mcp-server-has-been-found-on-npm-what-does-this-mean-for-mcp-security)
- npm trusted publishing with OIDC GA on 2025-07-31 — [GitHub changelog](https://github.blog/changelog/2025-07-31-npm-trusted-publishing-with-oidc-is-generally-available/); provenance attestations are published by default with trusted publishing — [npm docs](https://docs.npmjs.com/trusted-publishers); classic tokens revoked — [Socket](https://socket.dev/blog/npm-revokes-classic-tokens), [GitHub changelog 2025-09-29](https://github.blog/changelog/2025-09-29-strengthening-npm-security-important-changes-to-authentication-and-token-management/); as of 2026-10-02 unvalidated trusted-publishing configurations expire and tokens from `issue_comment` events are rejected — [GitHub changelog 2026-10-02](https://github.blog/changelog/2026-10-02-unvalidated-npm-trusted-publishing-configurations-now-expire) (title/summary only, not fully read)
- MCP security scanners get attention on HN (MCP-Shield, 134 pts) — [HN 43689178](https://news.ycombinator.com/item?id=43689178)
- HN users ask for read-only modes and prompt-injection testing on email MCP servers — [HN 44915220](https://news.ycombinator.com/item?id=44915220)
- Claude directory requires separate read and write tools (catch-all `api_request` tools are rejected), `title` plus `readOnlyHint`/`destructiveHint` on every tool, tool names ≤64 chars, actionable errors — [Claude connector review criteria](https://claude.com/docs/connectors/building/review-criteria.md)

### Inferences
- Scoped npm package names under one org plus provenance and a README line "only published from CI on github.com/<org>, verify with `npm audit signatures`" directly answer the postmark-mcp fear; an IMAP *drafts-only* server (cannot send) is itself a trust selling point worth leading with.
- Read-only defaults and explicit prompt-injection notes will be asked for in any launch thread; ship them before launching.

### Gaps
- Not researched: OpenSSF Scorecard, signed GitHub releases, license choice effects, CONTRIBUTING/issue-response effects on adoption.

## 8. Things a maintainer might not be thinking of

### Takeaway
Remote MCP with OAuth is the gate to Claude's connector directory (Community label by default, Verified on escalation), which is a distribution channel stdio servers can't use; the hosted JMAP product is the one server positioned to use it.

### Cited Findings
- Claude directory submission: remote server, HTTPS, OAuth 2.0 if auth is needed, tools annotated; submitted servers are auto-scanned and listed as Community connectors by default; Anthropic may escalate "highly useful" ones to Verified review with functional tests and a test account; MCP App embedded sites/entry points are only available to Verified listings — [Claude connector review criteria](https://claude.com/docs/connectors/building/review-criteria.md), [submission docs](https://claude.com/docs/connectors/building/submission)
- "API ownership: Your server must call your own first-party APIs, or APIs you legitimately proxy. The MCP server domain should match your service." — [Claude connector review criteria](https://claude.com/docs/connectors/building/review-criteria.md)
- For high-traffic servers the docs prefer CIMD or Anthropic-held client credentials over dynamic client registration — [Claude connectors authentication](https://claude.com/docs/connectors/building/authentication) (via search summary)
- Free hosted variants of personal-data MCPs get traction and pushback simultaneously (WhatsApp MCP on Cloudflare: 157 pts, and privacy objections) — [HN 50145715](https://news.ycombinator.com/item?id=50145715)

### Inferences
- The API-ownership rule means the generic CalDAV/CardDAV/IMAP servers (which talk to third-party servers like iCloud) likely don't fit the Claude directory, while the hosted JMAP product does. That makes the directory a funnel *into* the hosted product: the OSS servers win reach in communities; the hosted connector wins reach inside Claude.
- Spec features that directories and Claude's UI surface (tool titles, read-only/destructive hints) are cheap to add to all four servers and should be added before launching anywhere.

### Gaps
- Not researched: inclusion in client defaults, i18n, GitHub Sponsors, hackathons/awards, OpenAI/ChatGPT app directory or Cursor directory requirements.
