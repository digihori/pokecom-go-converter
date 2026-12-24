#!/bin/sh
# Run from the repository root. Build the two archived releases separately.
set -eu
root=$(mktemp -d "${TMPDIR:-/tmp}/converter-pwa.XXXXXX")
cp -R tests/mobile-pwa/driver tests/mobile-pwa/android.cjs tests/mobile-pwa/main.swift "$root/"
for version in old current; do
    case "$version" in
        old) commit=70aeea4 ;;
        current) commit=cd77e57 ;;
    esac
    mkdir "$root/$version"
    git archive "$commit" build.cjs site > "$root/$version.tar"
    tar -xf "$root/$version.tar" -C "$root/$version"
    (cd "$root/$version" && node build.cjs)
done
printf 'Test directory: %s\n' "$root"
