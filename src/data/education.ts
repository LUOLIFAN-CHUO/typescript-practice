export interface EducationItem {
  school: string;
  degree: string;
  duration: string;
  description: string;
}

export interface CertificationItem {
  name: string;
  /** Label shown on the credential card; falls back to `name`. */
  shortName?: string;
  status: string;
  /** Official badge image, or a short typographic mark when there is none. */
  badge?: { image: string; level: string };
  mark?: string;
  /** Not earned yet: drawn as an outlined card. */
  planned?: boolean;
}

export const education: EducationItem[] = [
  {
    school: '中央大学',
    degree: '先進理工学部 電気電子情報通信工学科',
    duration: '2030年卒業予定',
    description:
      '電気・電子・情報通信の基礎を学びながら、クラウドとソフトウェア開発の実践力を高めています。',
  },
];

export const certifications: CertificationItem[] = [
  {
    name: 'AWS Certified Cloud Practitioner',
    shortName: 'AWS Cloud Practitioner',
    status: '取得済み',
    badge: { image: '/images/aws-certified-cloud-practitioner.png', level: 'Foundational' },
  },
  { name: '基本情報技術者', status: '取得済み', mark: 'FE' },
  { name: 'TOEFL iBT', status: 'スコア', mark: '101' },
  {
    name: 'AWS Certified Solutions Architect – Associate',
    shortName: 'AWS Solutions Architect',
    status: '2027.06 予定',
    mark: 'SAA',
    planned: true,
  },
];
