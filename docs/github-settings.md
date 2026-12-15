# GitHub settings for public repositories

The settings every public repository in the `langmail` organization should have. Repository settings are not in git, so this page is the record: when you create a public repository, or change one of these settings, update it here in the same pull request.

## Security

| Setting                            | Value    | Where                        |
| ---------------------------------- | -------- | ---------------------------- |
| Secret scanning                    | Enabled  | Settings → Advanced Security |
| Push protection                    | Enabled  | Settings → Advanced Security |
| Private vulnerability reporting    | Enabled  | Settings → Advanced Security |
| Dependabot alerts                  | Enabled  | Settings → Advanced Security |
| Default `GITHUB_TOKEN` permissions | Read     | Settings → Actions → General |
| Actions may create or approve PRs  | Disabled | Settings → Actions → General |

Secret scanning and push protection are free on public repositories. The organization does not turn them on for new repositories, so set them by hand when you create one.

## Pull requests

| Setting                            | Value    | Where                              |
| ---------------------------------- | -------- | ---------------------------------- |
| Allow squash merging               | Enabled  | Settings → General → Pull Requests |
| Allow merge commits                | Disabled | Settings → General → Pull Requests |
| Allow rebase merging               | Disabled | Settings → General → Pull Requests |
| Allow auto-merge                   | Disabled | Settings → General → Pull Requests |
| Automatically delete head branches | Enabled  | Settings → General → Pull Requests |

Squash merging makes the pull request title the one conventional commit on `main`, and the factory sync merges with `merge_method=squash`.

`langmail` keeps auto-merge on: its release workflow merges the release pull request with `gh pr merge --auto --squash`.

## Ruleset on `main`

Every public repository has an active ruleset named `main` that targets the default branch and has these rules:

- Restrict deletions.
- Block force pushes.
- Require a pull request before merging, with 0 approvals and squash as the only merge method.
- Require status checks to pass: the repository's CI jobs, by job name, and the secret scan, which the factory's `secret-scan.yml` runs on every pull request: `secret-scan / gitleaks` in a consumer, `gitleaks` in this repository. No other required check comes from the factory: not the Claude review, not the skills check. A repository without CI (`skills`, `.github`) has no required checks.

A release job that pushes its release commit to `main` (semantic-release with `@semantic-release/git`) checks out with a read-write deploy key named `semantic-release (release workflow)`, whose private key is the `RELEASE_DEPLOY_KEY` secret, and runs semantic-release with `--repository-url git@github.com:langmail/<repo>.git`. That deploy key is the ruleset's only bypass actor. `GITHUB_TOKEN` cannot push past the ruleset.

## Tabs

| Setting  | Value    | Where                         |
| -------- | -------- | ----------------------------- |
| Issues   | Enabled  | Settings → General → Features |
| Wiki     | Disabled | Settings → General → Features |
| Projects | Disabled | Settings → General → Features |

Documentation lives in the repository.

## Social preview

Every public repository has a custom social preview, the card a link to it shows. The card is `docs/social-preview/<repo>.png` here: 1280×640 on a solid background, with the wordmark, the repository name and the bold one-liner from the header of its README on `main`. `scripts/social-preview.mjs` renders it and fetches the one-liner each time:

```sh
npm install --no-save playwright
npx playwright install chromium
node scripts/social-preview.mjs [repo...]
```

Render the card again after the one-liner changes, commit it here, and upload it in Settings → General → Social preview, the only place GitHub takes it. Add a new public repository to the script's list. `docs/social-preview/wordmark.svg` is the light wordmark the card uses.

## Check a repository

```sh
gh api repos/langmail/<repo> --jq '{security_and_analysis, allow_squash_merge, allow_merge_commit, allow_rebase_merge, allow_auto_merge, delete_branch_on_merge, has_issues, has_wiki, has_projects}'
gh api repos/langmail/<repo>/private-vulnerability-reporting
gh api repos/langmail/<repo>/vulnerability-alerts -i   # 204 = enabled, 404 = disabled
gh api repos/langmail/<repo>/actions/permissions/workflow
gh api repos/langmail/<repo>/rules/branches/main --jq '[.[].type]'
gh api graphql -f query='{repository(owner:"langmail",name:"<repo>"){usesCustomOpenGraphImage}}'
```
