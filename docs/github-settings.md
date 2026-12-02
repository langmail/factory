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

Check a repository:

```sh
gh api repos/langmail/<repo> --jq '.security_and_analysis'
gh api repos/langmail/<repo>/private-vulnerability-reporting
gh api repos/langmail/<repo>/vulnerability-alerts -i   # 204 = enabled, 404 = disabled
gh api repos/langmail/<repo>/actions/permissions/workflow
```

## Not decided yet

These settings still differ between the public repositories. Decide each one, then move it into a table above:

- Merge methods (squash only, or merge commits and rebase as well), auto-merge, and deleting branches after merge.
- A ruleset on `main` (`factory`, `caldav-mcp` and `langmail-mcp` have one, the one in `langmail` is disabled, and the others have none), and what it requires.
- Wiki and Projects tabs.
