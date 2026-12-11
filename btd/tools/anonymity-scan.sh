#!/usr/bin/env bash
# Guard: scan a folder for things that must not leave the private repo.
# Usage: tools/anonymity-scan.sh <folder> [names-file]
# names-file: one private name/word per line (keep it OUT of any repo).
# Exit 1 if anything is found.
set -u
dir="${1:?folder}"; names="${2:-}"
pat='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|sk-[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|xox[abp]-[A-Za-z0-9-]{10,}|[0-9]{8,10}:[A-Za-z0-9_-]{30,}|\b[0-9]{17,20}\b|\(?[0-9]{3}\)?[ .-][0-9]{3}[ .-][0-9]{4}|/Users/[a-z]+|loom\.com/share/[a-f0-9]{20,}'
hits=$(grep -rnIoE "$pat" "$dir" --exclude-dir=.git | grep -v 'noreply@anthropic.com')
if [ -n "$names" ] && [ -f "$names" ]; then
  more=$(grep -rnIoiwF -f "$names" "$dir" --exclude-dir=.git); hits="$hits${more:+$'\n'$more}"
  fn=$(find "$dir" -path "*/.git" -prune -o -print | grep -iF -f "$names"); hits="$hits${fn:+$'\n'FILENAME: $fn}"
fi
if [ -n "$hits" ]; then echo "FAIL: private data found"; echo "$hits" | head -50; exit 1; fi
echo "PASS: nothing private found in $dir"
