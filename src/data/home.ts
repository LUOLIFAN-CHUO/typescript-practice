export interface TimelineItem {
  date: string;
  title: string;
  description: string;
  /** Shown as a status next to the title while the activity is ongoing. */
  status?: string;
}

export const hero = {
  identity: ['ラ・リキハン', '中央大学', '東京'],
  titleLines: ['考え、つくり、', '届ける。'],
  description: 'Web・クラウド・AIを、動くサービスに。',
  cta: 'プロジェクトを見る',
  edition: ['Selected work', '2026'],
  featured: {
    label: 'Featured project',
    title: 'AI News Daily',
    role: 'Web版の要件定義から本番反映まで担当。',
    steps: ['Design', 'Build', 'Deliver'],
    href: '#news',
  },
};

export const newsCase = {
  context: 'ミッケ株式会社 · エンジニアインターン',
  title: 'AI News Daily',
  leadLines: ['社内ニュースBotのWeb版を、', '要件定義から本番反映まで。'],
  contributions: ['要件定義', '設計・実装', 'テスト・本番反映'],
  webShot: {
    src: '/images/ai-news-daily-web-2026-11-08.png',
    alt: 'AI News DailyのWeb版。出典付きニュース要約と図解を表示。',
    caption: 'Web版の実画面',
    label: 'AI News DailyのWeb版実画面を別タブで拡大',
  },
  sideLines: ['Slackから、', 'Webへ。'],
  slackShot: {
    src: '/images/ai-news-daily-slack.png',
    alt: 'Slackに配信されたAI News Daily。Web版と出典へのリンクを掲載。',
    caption: 'Slackへの配信',
    label: 'Slack配信の実画面を別タブで拡大',
  },
  stack: 'Claude / Google Cloud / Cloud Storage / Slack',
  access: '社内利用 · アプリ・ソースコード非公開',
  toggleLabel: '担当したことを詳しく見る',
  details: [
    {
      title: '既存の仕組みに、Web版を加える。',
      body: '既存の社内ニュースBotに、Slack投稿から生成AIでWeb版を作成し、自動で検証・公開する機能を追加しました。Web版の要件定義・設計・実装・テスト・本番反映を一貫して担当しました。',
    },
    {
      title: '生成・検証・公開をつなぐ。',
      body: 'ClaudeでHTMLを生成・検証し、Cloud Storageに保存。日付別のWeb版として配信し、Slackの投稿から本文と出典をたどれるようにしました。',
      link: { label: 'システム構成図を開く', href: '/architecture/ai-news-daily.html' },
    },
  ],
};

export const residentCase = {
  context: '個人開発 · SALT2 Bootcamp',
  headlineLines: ['質問に答える。', '緊急時は、'],
  headlineAccent: '人につなぐ。',
  title: 'Resident Portal',
  bodyLines: [
    '入居者が自然な言葉で相談できるAIチャット。',
    '質問の緊急度を先に判定し、回答するか、',
    '連絡先へ案内するかを切り替えます。',
  ],
  picture: {
    src: '/images/resident-portal-emergency.png',
    alt: 'エレベーターの閉じ込めを緊急と判定し、連絡先を案内するResident Portalの実画面。',
    caption: 'AIチャットの緊急判断 · 実画面',
    label: '緊急判断の実画面を別タブで拡大',
  },
  decisions: [
    { from: '通常の質問', to: '根拠付きの回答' },
    { from: '緊急の相談', to: '連絡先の案内' },
  ],
  stack: 'Next.js / TypeScript / PostgreSQL / Claude',
  moreLabel: '設計の工夫を読む',
  details: [
    {
      title: '判定と回答を分ける。',
      body: '緊急度の判定と回答生成を別の処理に分け、通常の質問のみを回答フローに進めます。モデルの構造化出力はZodで検証します。',
    },
    {
      title: '根拠まで、たどれるように。',
      body: '回答に資料名・ページ番号・引用を添え、根拠ページの画像も確認できます。Bootcampでの開発作品のため、アプリ・ソースコードは非公開です。',
    },
  ],
};

export const about = {
  label: 'Behind the work',
  title: '学びを、実践へ。',
  affiliation: 'ラ・リキハン / 中央大学',
  body: 'Webとクラウドを軸に、AIを使ったサービス開発に取り組んでいます。自分で調べ、試しながら、仕組みを理解することを大切にしています。',
  portrait: { src: '/images/tokyo-night.jpg', alt: 'ラ・リキハン' },
};

export const timeline: TimelineItem[] = [
  {
    date: '2026.10–',
    title: 'ミッケ株式会社',
    description: '広告データ基盤の整備と、社内ニュースBotのWeb版開発。',
  },
  {
    date: '2026.10–',
    title: '東京大学 松尾・岩澤研究室 講座',
    description: 'GCI 2026 Winter と AI Engineering 講座で、データ分析と機械学習を学習。',
    status: '受講中',
  },
  { date: '2026.10', title: 'SALT2 Bootcamp', description: 'Resident Portalの設計・開発。' },
  {
    date: '2026.08',
    title: 'AWS Japanでのインターンシップ',
    description: 'トランスコスモスの研修プログラムを通じ、AWS環境の構築を実習。',
  },
  { date: '2026.04–', title: '中央大学', description: '先進理工学部 電気電子情報通信工学科。' },
];

export const contactSection = {
  label: "Let's build something.",
  title: '次は、何をつくろう。',
  cta: 'メールで連絡する',
  note: 'プロジェクトやインターンシップについて、お気軽にご連絡ください。',
};
