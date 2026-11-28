---
categories:
  - "[[Projects]]"
type: リサーチ
year: 2026
status: 試用中
created: 2026-11-28
url: https://x.com/kevindatas/status/2125957509772890306
topics:
  - "[[Obsidian]]"
  - "[[Evergreen]]"
tags:
  - obsidian
  - claude-code
---
# Obsidianの8リポジトリを試した

X の投稿「ObsidianのCEOが自分の思考システムを丸ごとGitHubに公開した」で紹介された8つのリポジトリを、**このリポジトリ（＝保管庫）に実際に組み込んで**動かしてみた記録。

全体像は [[Obsidianエコシステム.canvas]] にまとめた。

![[Apps.base#8つのリポジトリ]]

> [!summary] 結論
> 8つはバラバラのツールではなく、**「プレーンテキスト（Markdown / YAML / JSON）だけで完結する」** という一つの思想でつながっている。
> だから Claude Code のような AI が、アプリを開かずにファイルを直接読み書きするだけで保管庫を育てられる。

## 1. 保管庫の構成 — [[kepano-obsidian]]

- フォルダは最小限。**ルート直下に自分の考え**（`Notes/`）、外部のものは `References/`、取り込んだ記事は `Clippings/`。
- 分類は**フォルダではなく `categories` プロパティ**で行い、`Categories/` 配下のノートが Bases で一覧を表示する。
  - 例: このノートは `categories: [[Projects]]` なので [[Projects]] に自動で載る。
  - 今回 [[Apps]] カテゴリを追加し、8つのツールノートを一覧化した。
- テンプレートは `Templates/`、ビュー定義は `Templates/Bases/*.base`。

## 2. Claude との接続 — [[obsidian-skills]]

`.claude/skills/` に7つのスキルを配置した。このリポジトリで Claude Code を起動すると自動で読み込まれる。

| スキル | 今回やったこと |
| --- | --- |
| obsidian-markdown | このノート（wikilink・callout・埋め込み・プロパティ） |
| obsidian-bases | `Templates/Bases/Apps.base`（フォーミュラでスター数を数値化、合計サマリー） |
| json-canvas | [[Obsidianエコシステム.canvas]] をスクリプト生成し、ID・エッジ参照・ファイル存在を検証 |
| knap | `_data/obsidian-repos.json` から8つのツールノートを一括生成 |
| defuddle | HTML から本文だけ抜き出して [[JSON Canvas Spec 1.0]] を作成 |
| obsidian-cli | デスクトップアプリ起動中に使う（クラウド環境では未使用） |
| obsidian-headless | `ob` コマンドで Sync / Publish をサーバーから（要アカウント） |

## 3. 見た目 — [[Minimal]]

`.obsidian/themes/Minimal/` に同梱し `appearance.json` で有効化。保管庫を開いた瞬間から Minimal になる。

## 4. 移行 — [[Importer]]

ソースを読むと対応形式は Notion（ファイル / API）、Evernote、Apple Notes、Apple Journal、OneNote、Google Keep、Bear、Roam、Logseq、Samsung Notes、Tomboy、Airtable、TextBundle、CSV、HTML、Markdown。
アプリ内プラグインなのでクラウドでは動かせない。デスクトップで **設定 → コミュニティプラグイン → Importer** から。

## 5. Web 保存 — [[Web Clipper]]

Web Clipper の中身は **Defuddle（本文抽出）＋ Knap（テンプレート）**。同じものが CLI でも使えるので、AI から直接クリップできる:

```bash
defuddle parse https://example.com/article --json \
  | knap render Templates/Knap/Clipping.md --data - -o "Clippings/記事名.md"
```

> [!note]
> 今回のクラウド環境は外部サイトへの通信が制限されていたため、JSON Canvas 仕様の HTML をローカルで用意して同じパイプラインを通した。手元の PC なら URL をそのまま渡せる。

## 6. キャンバス — [[JSON Canvas]]

`.canvas` は `nodes` と `edges` だけの JSON。人間はドラッグで、AI はスクリプトで編集できる。[[Obsidianエコシステム.canvas]] は Python で生成した。

## 7. 公式ドキュメント — [[Obsidian Help]]

公式ヘルプは**それ自体が Obsidian の保管庫**。`scripts/fetch-help-ja.sh` で日本語版（181ノート）を `Help/` に取得できる。保管庫内検索で「Bases」「Canvas」などを即座に引ける。

## 8. プラグイン自作 — [[Sample Plugin]]

テンプレートから **Quick Log** プラグインを作った（`plugins-src/quick-log/`）。

- コマンドパレット「今日のデイリーノートに一行ログを追記」またはリボンの鉛筆アイコン
- 入力した一行を `- HH:mm テキスト` 形式で今日のデイリーノートの `## Log` に追記
- デイリーノートのフォルダ・日付形式はコアプラグインの設定を読む
- ビルド済みのものを `.obsidian/plugins/quick-log/` に同梱済み

## 次にやりたいこと

- [ ] デスクトップでこの保管庫を開き、Bases・Canvas・Minimal の表示を確認
- [ ] Importer で手持ちの Notion / Evernote を取り込む
- [ ] Web Clipper をブラウザに入れ、`Templates/Knap/Clipping.md` と同じ形式に設定
- [ ] Claude Code に「今週の Clippings を要約して Evergreen ノートにして」と頼んでみる
