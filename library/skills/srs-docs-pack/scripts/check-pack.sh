#!/usr/bin/env bash
# Usage: check-pack.sh <docs-dir> "<PREFIX:COUNT> [PREFIX:COUNT ...]"
# Fails (exit 1) on a broken link between docs/*.md files, or on a build-list ID
# (PREFIX-01..PREFIX-COUNT) that does not appear literally in 07-modules.md.
set -u
dir="${1:?docs dir}"; spec="${2:?ID spec, e.g. \"SU:10 AU:8\"}"
[ -d "$dir" ] || { echo "FAIL: no such dir: $dir"; exit 1; }
mods="$dir/07-modules.md"
[ -f "$mods" ] || { echo "FAIL: missing $mods"; exit 1; }

fail=0
n_files=$(find "$dir" -maxdepth 1 -name '*.md' | wc -l | tr -d ' ')
[ "$n_files" -gt 0 ] || { echo "FAIL: no .md files in $dir"; exit 1; }

# 1. Links of the form ](NN-name.md) or ](NN-name.md#anchor)
links=$(grep -oh '](\([0-9][0-9]-[A-Za-z0-9_-]*\.md\)' "$dir"/*.md | sed 's/^](//' | sort -u)
n_links=$(printf '%s\n' "$links" | grep -c . || true)
while IFS= read -r f; do
  [ -z "$f" ] && continue
  [ -f "$dir/$f" ] || { echo "BROKEN LINK: $f"; fail=1; }
done <<< "$links"

# 2. Build-list coverage in 07-modules.md
n_ids=0; missing=""
for p in $spec; do
  pre="${p%%:*}"; cnt="${p##*:}"
  case "$cnt" in ''|*[!0-9]*) echo "FAIL: bad spec entry '$p'"; exit 1;; esac
  for i in $(seq 1 "$cnt"); do
    id=$(printf '%s-%02d' "$pre" "$i"); n_ids=$((n_ids+1))
    grep -qw -- "$id" "$mods" || missing="$missing $id"
  done
done
[ "$n_ids" -gt 0 ] || { echo "FAIL: spec produced no IDs"; exit 1; }
[ -n "$missing" ] && { echo "MISSING IN 07-modules.md:$missing"; fail=1; }

echo "checked: $n_files files, $n_links distinct doc links, $n_ids build-list IDs"
[ "$fail" -eq 0 ] && echo "PASS" || echo "FAIL"
exit "$fail"
