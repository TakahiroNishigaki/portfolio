# ポートフォリオサイト（Astro + GitHub Pages）

## はじめに（ローカルで確認）

```bash
npm install
npm run dev      # http://localhost:4321 で確認（draft も表示される）
npm run build    # 本番ビルド（draft は除外される）
```

## まず書き換える場所

| ファイル | 内容 |
|---|---|
| `src/site.config.ts` | 名前・肩書き・一言・GitHub/メール |
| `src/pages/about.astro` | 経歴・スキル |
| `astro.config.mjs` | 公開URL（`site` / `base`） |
| `public/CNAME` | 独自ドメイン（使わないなら削除） |

## 作品・メモの追加

- 作品：`src/content/works/xxx.md` を追加（サンプルをコピーして使う）
- 技術メモ：`src/content/notes/xxx.md` を追加
- 画像・GIF：`public/media/` に置き、`/media/xxx.gif` で参照
- 動画：YouTube に上げて、frontmatter の `youtube:` に動画IDを書く
- `draft: true` の間は本番に出ない。公開するときに `false` へ
- `featured: true` の作品がトップに表示される（最大3件）

### 作品ページの型
1. 課題 → 2. 解決 → 3. 結果（数値） → 4. 学んだこと

### 技術メモの型（1章1本）
要点3行 → 実装コード → 結果画像 → 気づき

## 公開（GitHub Pages）

1. GitHub に新規リポジトリを作って push（ブランチは `main`）
2. リポジトリの Settings → Pages → Source を **GitHub Actions** に
3. push するたびに `.github/workflows/deploy.yml` が自動でビルド・公開

### URL の設定
- **独自ドメイン**（例 `portfolio.coltechart.com`）
  - `astro.config.mjs` の `site` をそのURLに、`base` はコメントアウトのまま
  - `public/CNAME` にドメインを記入
  - DNS（お名前.com）で `portfolio` の CNAME レコードを `<ユーザー名>.github.io` に向ける
  - Settings → Pages の Custom domain にも入力し、Enforce HTTPS をオン
- **github.io をそのまま使う**
  - `site: 'https://<ユーザー名>.github.io'`、`base: '/<リポジトリ名>'`
  - `public/CNAME` は削除
  - ※ この場合、Markdown 内の画像パスは `/<リポジトリ名>/media/xxx.gif` と書く
"# portfolio" 
