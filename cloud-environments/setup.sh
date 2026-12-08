#!/bin/bash
# Setup script of the Claude Code cloud environment that Langmail's routines
# and web sessions run in. It installs the CLI tools a repository's hooks or
# checks call that the cloud image lacks. It runs as root on Ubuntu 24.04
# x86_64 when the environment is built, and the result is cached; see
# https://code.claude.com/docs/en/cloud-environments.
#
# Each tool is pinned to a release and checked against that release's
# published SHA-256 checksum. To upgrade one, change both values.
set -euo pipefail

# gitleaks: the pre-commit hooks (lefthook.yml) of carddav-mcp and
# langmail-mcp run it, and caldav-mcp's runs it when it is installed.
GITLEAKS_VERSION=8.30.1
GITLEAKS_SHA256=551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb

if [ "$(gitleaks version 2>/dev/null || true)" != "$GITLEAKS_VERSION" ]; then
  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT
  curl -fsSL -o "$tmp/gitleaks.tar.gz" \
    "https://github.com/gitleaks/gitleaks/releases/download/v${GITLEAKS_VERSION}/gitleaks_${GITLEAKS_VERSION}_linux_x64.tar.gz"
  echo "$GITLEAKS_SHA256  $tmp/gitleaks.tar.gz" | sha256sum -c -
  tar -xzf "$tmp/gitleaks.tar.gz" -C /usr/local/bin --no-same-owner gitleaks
fi
gitleaks version
