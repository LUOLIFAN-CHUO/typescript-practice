<p align="center">
  <img src="./assets/readme/hero.ja.webp" width="100%" alt="Lifan Luo. Web・クラウド・AI のポートフォリオ。React と TypeScript で作り、GitHub Pages で公開しています。">
</p>

<p align="center">
  <a href="https://luolifan-chuo.github.io/typescript-practice/"><b>公開サイトを見る</b></a>
  &nbsp;·&nbsp;
  <a href="#しくみ">しくみ</a>
  &nbsp;·&nbsp;
  <a href="#ローカルで動かす">ローカルで動かす</a>
  &nbsp;·&nbsp;
  <a href="./README.en.md">English</a>
</p>

<p align="center">
  <a href="https://luolifan-chuo.github.io/typescript-practice/"><img src="./assets/readme/showcase.ja.webp" width="100%" alt="ポートフォリオの実際の画面。AI News Daily と Resident Portal の 2 つのプロジェクト事例。"></a>
</p>

## このリポジトリについて

React・TypeScript・Vite で構築した日本語のポートフォリオです。GitHub Pages で静的に公開し、実務と個人開発のプロジェクトを 1 ページで紹介しています。

Cloud Portfolio のメイン入口で、AWS 上の HTML 履歴書からこの React 版へ移行しました。

| Repository | Role / status |
| --- | --- |
| [typescript-practice](https://github.com/LUOLIFAN-CHUO/typescript-practice) | 現在の React ポートフォリオと GitHub Pages 公開 |
| [cloud-resume-frontend](https://github.com/LUOLIFAN-CHUO/cloud-resume-frontend) | 旧 HTML フロントエンド・アーカイブ |
| [cloud-resume-backend](https://github.com/LUOLIFAN-CHUO/cloud-resume-backend) | 旧訪問者カウンター API・アーカイブ |
| [rag-practice](https://github.com/LUOLIFAN-CHUO/rag-practice) | RAG API・ナレッジ・Bedrock インフラ・デモ休止中 |

## できること

- **1 ページのポートフォリオ**：ファーストビュー、プロジェクト事例（AI News Daily・Resident Portal）、経歴、資格・受賞、連絡先
- **実画面で見せる事例**：プロジェクトの実画面を拡大表示でき、担当範囲と設計の工夫をその場で展開
- **スマホ対応**：幅 390px から読めるレイアウト
- **控えめな動き**：初回表示の導入、押下の反応、スクロールで一度だけ再生する演出。「視差効果を減らす」設定では移動と拡大を止めます

プロジェクト一覧・詳細、経歴詳細、IT Trends、RAG チャット、ダークモードは 2026 年 12 月のデザイン刷新で廃止しました。

## しくみ

<p align="center">
  <img src="./assets/readme/architecture.ja.svg" width="100%" alt="上段：main への push を GitHub Actions が検証・ビルドし、GitHub Pages に公開する現在の流れ。下段：AWS 運用時の構成。S3 + CloudFront から Portfolio UI を配信し、GET /count で Visitor API と DynamoDB、POST /ask で RAG API と Bedrock Knowledge Base を呼ぶ。">
</p>

`main` への push で GitHub Actions が lint・型チェック・テスト・ビルドを順に実行し、`dist` を GitHub Pages に公開します。

下段は AWS 運用時（ap-northeast-1）の構成です。このリポジトリは図の `Portfolio UI` を担当します。詳しい構成は [インタラクティブ図](docs/architecture/AI-Powered-Cloud-Portfolio.html) と [Archify ソース仕様](docs/architecture/AI-Powered-Cloud-Portfolio.architecture.json) を参照してください。

## ローカルで動かす

```bash
npm install
npm run dev
```

環境変数の設定は不要です。

## 品質チェック

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## GitHub Pages への公開

リポジトリの **Settings → Pages** で **GitHub Actions** を選択します。`main` への push または Actions タブからの手動実行で、テストとビルドを経て `dist` を公開します。

<details>
<summary><b>ディレクトリ構成</b></summary>

```text
src/App.tsx                     ページ全体の構成
src/components/home/            Hero、事例、経歴、資格・受賞、連絡先の各セクション
src/hooks/                      一度だけの出現演出、ファーストビューの視差
src/lib/motion.ts               押下の反応
src/data/                       表示コンテンツ
src/index.css                   デザイン変数とスタイル
src/styles/motion-tokens.css    動きの変数
docs/design/mocks/w07/          デザインの元になった HTML モック
```

</details>

## セキュリティ方針

- 認証情報や API キーをブラウザへ配置しない（外部 API の呼び出しはありません）
- 公開する画面写真は、物件名・社名・連絡先・問い合わせ本文をマスクしたものだけを使う
- 非公開のアプリやソースコードへのリンクを掲載しない

## 技術スタック

React 18 · TypeScript 5 · Vite 5 · CSS · Vitest / Testing Library · GitHub Actions / GitHub Pages
