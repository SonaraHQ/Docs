#!/usr/bin/env bash
# Writes the latest release of each project into the examples. The site runs it before every build, so nobody has to edit versions by hand.
set -euo pipefail
cd "$(dirname "$0")/.."

latest() {
	local version
	version=$(gh api "repos/SonaraHQ/$1/releases/latest" --jq .tag_name)
	[[ $version =~ ^v?[0-9]+(\.[0-9]+)+$ ]] || { echo "$1: unexpected version '$version'" >&2; exit 1; }
	echo "${version#v}"
}

src=$(latest SonaraSrc)
lyrics=$(latest SonaLyrics)
player=$(latest SonaPlayer)

find src -name '*.md' -print0 | xargs -0 sed -i -E \
	-e "s/(com\.github\.SonaraHQ:SonaraSrc:)[0-9.]+/\1$src/" \
	-e "s/(com\.github\.SonaraHQ\.SonaLyrics:[a-z-]+:)[0-9.]+/\1$lyrics/" \
	-e "s/(com\.github\.SonaraHQ\.SonaPlayer:[a-z-]+:)[0-9.]+/\1$player/"

sed -i -E "s/(val version = \")[0-9.]+/\1$player/" src/content/docs/sonaplayer.md
sed -i -E "s/(val version = \")[0-9.]+/\1$lyrics/" src/content/docs/sonalyrics/install.md

echo "SonaraSrc $src, SonaLyrics $lyrics, SonaPlayer $player"
