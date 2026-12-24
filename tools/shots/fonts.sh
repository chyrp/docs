#!/bin/sh
# Installs the fonts the screenshots are taken with, on Ubuntu, and copies them
# to tools/shots/fonts/. tools/shots/fonts.conf lets the browser see only these,
# so a picture looks the same whatever else the machine has. npm run shots uses
# them on Linux once they are there.
#
#   Roboto        system-ui and sans-serif: the admin, the theme's text
#   P052          serif, URW's Palatino: the theme's and the installer's headings
#   Liberation    monospace: code and the admin's text areas
#   DejaVu        letters and signs the others don't have
#   Noto Color Emoji
set -eu

here=$(cd "$(dirname "$0")" && pwd)
fonts="$here/fonts"
packages="fonts-roboto-unhinted fonts-urw-base35 fonts-liberation fonts-dejavu-core fonts-noto-color-emoji"

sudo apt-get update -qq
sudo apt-get install -y -qq --no-install-recommends $packages fontconfig >/dev/null
dpkg-query -W $packages

command rm -rf "$fonts"
mkdir -p "$fonts"
dpkg -L $packages \
    | grep -E '/(Roboto[^/]*\.ttf|P052-[^/]*\.otf|LiberationMono-[^/]*\.ttf|DejaVu[^/]*\.ttf|NotoColorEmoji\.ttf)$' \
    | while read -r file; do command cp "$file" "$fonts/"; done

export FONTCONFIG_FILE="$here/fonts.conf"
fc-list : family style | sort
for family in system-ui sans Arial serif Palatino monospace Consolas; do
    printf '%s: ' "$family"; fc-match "$family"
done
