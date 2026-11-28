#!/usr/bin/env bash
# 公式ヘルプ (obsidianmd/obsidian-help) の日本語版だけを Help/ に取得する。
# リポジトリ全体は約1GBあるため、sparse checkout で ja/ だけ取ってくる（約30MB）。
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
git clone --depth 1 --filter=blob:none --sparse https://github.com/obsidianmd/obsidian-help.git "$tmp"
git -C "$tmp" sparse-checkout set ja
rm -rf Help && mv "$tmp/ja" Help && rm -rf "$tmp"
# ヘルプ自体の .obsidian 設定は不要（この保管庫の設定と混ざらないように）
rm -rf Help/.obsidian
echo "Help/ に日本語ヘルプを取得しました ($(find Help -name '*.md' | wc -l) ノート)"
