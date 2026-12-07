<p align="center">
  <img src="./assets/readme/hero.en.webp" width="100%" alt="Lifan Luo. A portfolio of web, cloud, and AI work, built with React and TypeScript and published on GitHub Pages.">
</p>

<p align="center">
  <a href="https://luolifan-chuo.github.io/typescript-practice/"><b>Open the live resume</b></a>
  &nbsp;·&nbsp;
  <a href="#how-it-works">How it works</a>
  &nbsp;·&nbsp;
  <a href="#run-it-locally">Run it locally</a>
  &nbsp;·&nbsp;
  <a href="./README.md">日本語</a>
</p>

<p align="center">
  <a href="https://luolifan-chuo.github.io/typescript-practice/"><img src="./assets/readme/showcase.en.webp" width="100%" alt="Real screens of the portfolio: the AI News Daily and Resident Portal case studies."></a>
</p>

## About this repository

A Japanese portfolio built with React, TypeScript, and Vite and hosted on GitHub Pages. It presents work and personal projects on a single page.

This is the main entry point for Cloud Portfolio. The project moved from an AWS-hosted HTML resume to this React version.

| Repository | Role / status |
| --- | --- |
| [typescript-practice](https://github.com/LUOLIFAN-CHUO/typescript-practice) | Current React portfolio and GitHub Pages deployment |
| [cloud-resume-frontend](https://github.com/LUOLIFAN-CHUO/cloud-resume-frontend) | Archived legacy HTML frontend |
| [cloud-resume-backend](https://github.com/LUOLIFAN-CHUO/cloud-resume-backend) | Archived visitor-counter API |
| [rag-practice](https://github.com/LUOLIFAN-CHUO/rag-practice) | RAG API, knowledge content, and Bedrock infrastructure; live demo paused |

## What it does

- **Single-page portfolio**: first view, project case studies (AI News Daily, Resident Portal), career, credentials and awards, contact
- **Case studies with real screens**: project screenshots open at full size, and the role and design decisions expand in place
- **Mobile**: readable from a 390px viewport
- **Restrained motion**: a first-visit entrance, press feedback, and reveals that play once on scroll; movement and scaling stop under "reduce motion"

The project list and detail pages, journey details, IT Trends, the RAG chat, and dark mode were retired in the December 2026 redesign.

## How it works

<p align="center">
  <img src="./assets/readme/architecture.en.svg" width="100%" alt="Top: the current flow, where GitHub Actions checks and builds each push to main and publishes it to GitHub Pages. Bottom: the archived AWS deployment, where S3 and CloudFront serve the Portfolio UI, which calls a Visitor API backed by DynamoDB with GET /count and a RAG API backed by a Bedrock Knowledge Base with POST /ask.">
</p>

Each push to `main` runs lint, type checking, tests, and the build in GitHub Actions, then publishes `dist` to GitHub Pages.

The lower half shows the original AWS deployment in ap-northeast-1. This repository contains the `Portfolio UI`. For full detail, see the [interactive diagram](docs/architecture/AI-Powered-Cloud-Portfolio.html) and its [Archify source specification](docs/architecture/AI-Powered-Cloud-Portfolio.architecture.json).

## Run it locally

```bash
npm install
npm run dev
```

No environment variables are needed.

## Quality checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Deploy to GitHub Pages

Choose **GitHub Actions** in the repository's **Settings → Pages**. A push to `main` or a manual workflow run tests the app, builds it, and publishes `dist`.

<details>
<summary><b>Project structure</b></summary>

```text
src/App.tsx                     Overall page composition
src/components/home/            Hero, case studies, career, credentials, and contact sections
src/hooks/                      One-shot reveals and the first-view parallax
src/lib/motion.ts               Press feedback
src/data/                       Portfolio content
src/index.css                   Design tokens and styles
src/styles/motion-tokens.css    Motion tokens
docs/design/mocks/w07/          The HTML mock the design was built from
```

</details>

## Security principles

- Do not place credentials or API keys in browser code (the site calls no external API)
- Publish only screenshots with property names, company names, contact details, and inquiry text masked
- Do not link to private applications or source code

## Technology

React 18 · TypeScript 5 · Vite 5 · CSS · Vitest / Testing Library · GitHub Actions / GitHub Pages
