# obsidian-

Obsidian CEO（Steph Ango / kepano）が公開している8つのリポジトリを組み合わせた、**そのまま開ける Obsidian 保管庫**です。Claude Code から操作するためのスキルも入っています。

## 使い方

1. このリポジトリをクローンする
2. Obsidian で「フォルダを保管庫として開く」→ このフォルダを選ぶ
3. 「制限モードをオフ」にするとコミュニティプラグイン Quick Log が有効になる
4. （任意）`./scripts/fetch-help-ja.sh` で日本語の公式ヘルプを `Help/` に取得する

まずは `Notes/Obsidianの8リポジトリを試した.md` と `Obsidianエコシステム.canvas` を開いてください。

## 中身

| パス | 元にしたもの | 内容 |
| --- | --- | --- |
| `Categories/` `References/` `Templates/` `Notes/` `Clippings/` `Daily/` | [kepano/kepano-obsidian](https://github.com/kepano/kepano-obsidian) | kepano の保管庫の構成とテンプレート |
| `.claude/skills/` | [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills) | Claude Code 用スキル7種（Markdown・Bases・Canvas・CLI・Headless・Defuddle・Knap） |
| `.obsidian/themes/Minimal/` | [kepano/obsidian-minimal](https://github.com/kepano/obsidian-minimal) | Minimal テーマ（有効化済み） |
| `Clippings/JSON Canvas Spec 1.0.md` | [obsidianmd/obsidian-clipper](https://github.com/obsidianmd/obsidian-clipper) と同じエンジン | Defuddle + Knap で作ったクリップ |
| `Obsidianエコシステム.canvas` | [obsidianmd/jsoncanvas](https://github.com/obsidianmd/jsoncanvas) | 8リポジトリの関係図 |
| `scripts/fetch-help-ja.sh` | [obsidianmd/obsidian-help](https://github.com/obsidianmd/obsidian-help) | 日本語ヘルプだけを取得 |
| `plugins-src/quick-log/` → `.obsidian/plugins/quick-log/` | [obsidianmd/obsidian-sample-plugin](https://github.com/obsidianmd/obsidian-sample-plugin) | 自作プラグイン Quick Log |
| `_data/` `Templates/Knap/` | Knap | ツールノートを一括生成したデータとテンプレート |

[obsidianmd/obsidian-importer](https://github.com/obsidianmd/obsidian-importer) はアプリ内で動くプラグインなので、Obsidian の「コミュニティプラグイン」からインストールして使います。

## Claude Code でやれること（例）

このフォルダで Claude Code を起動すると `.claude/skills/` が読み込まれます。

- 「この記事をクリップして」→ `defuddle` + `knap` で `Clippings/` にノート作成
- 「読んだ本を Books カテゴリに追加して」→ kepano 流のプロパティ付きノートを作成
- 「Clippings をまとめて Canvas にして」→ `.canvas` を生成
- 「評価4以上の映画だけのビューを作って」→ `.base` を編集

CLI ツールは `npm install -g defuddle knap` で入ります。

## Quick Log プラグインの再ビルド

```bash
cd plugins-src/quick-log
npm install
npm run build
cp main.js manifest.json ../../.obsidian/plugins/quick-log/
```

## ライセンス

- 保管庫テンプレート: MIT © Steph Ango（`LICENSE-kepano-vault`）
- obsidian-skills: MIT © Steph Ango（`.claude/skills/LICENSE-obsidian-skills`）
- Minimal テーマ: MIT © Steph Ango（`.obsidian/themes/Minimal/LICENSE`）
- Quick Log: Sample Plugin のテンプレート（0-BSD）を元に作成
