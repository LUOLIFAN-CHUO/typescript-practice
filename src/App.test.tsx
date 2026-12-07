import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { certifications } from './data/education';
import { site } from './data/site';

describe('App', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it('opens with the headline, navigation and a way into the projects', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: '考え、つくり、 届ける。' })).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: 'メインナビゲーション' });
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#work');
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
    expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: 'プロジェクトを見る' })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: /Featured project/ })).toHaveAttribute('href', '#news');
    expect(screen.getByRole('link', { name: 'プロジェクトへ移動' })).toHaveAttribute('href', '#work');
  });

  it('plays the hero entrance only on the first visit of a session', () => {
    const first = render(<App />);
    expect(first.container.querySelector('.hero')).toHaveClass('hero-enter');
    first.unmount();

    const second = render(<App />);
    expect(second.container.querySelector('.hero')).not.toHaveClass('hero-enter');
  });

  it('presents both case studies with their real screens', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: /^AI News Daily/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'AI News DailyのWeb版実画面を別タブで拡大' })).toHaveAttribute('href', '/images/ai-news-daily-web-2026-11-08.png');
    expect(screen.getByRole('link', { name: 'Slack配信の実画面を別タブで拡大' })).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('heading', { level: 3, name: 'Resident Portal' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '緊急判断の実画面を別タブで拡大' })).toHaveAttribute('href', '/images/resident-portal-emergency.png');
    expect(screen.getByRole('link', { name: '設計の工夫を読む ↓' })).toHaveAttribute('href', '#resident-more');
    expect(document.getElementById('resident-more')).toHaveTextContent('判定と回答を分ける。');
  });

  it('expands and collapses the AI News Daily details in place', () => {
    render(<App />);

    const toggle = screen.getByRole('button', { name: /担当したことを詳しく見る/ });
    const panel = document.getElementById('news-panel')!;
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(panel).toHaveAttribute('inert');
    expect(panel).not.toHaveClass('is-open');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(panel).not.toHaveAttribute('inert');
    expect(panel).toHaveClass('is-open');
    expect(within(panel).getByRole('link', { name: /システム構成図を開く/ })).toHaveAttribute('href', '/architecture/ai-news-daily.html');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(panel).toHaveAttribute('inert');
  });

  it('shows the career timeline with the courses in progress', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: '学びを、実践へ。' })).toBeInTheDocument();
    const about = document.getElementById('about')!;
    const rows = within(about.querySelector('.timeline') as HTMLElement).getAllByRole('listitem');
    expect(rows).toHaveLength(5);
    expect(rows[0]).toHaveTextContent('ミッケ株式会社');
    expect(rows[1]).toHaveTextContent('東京大学 松尾・岩澤研究室 講座');
    expect(rows[1]).toHaveTextContent('受講中');
    expect(rows[1]).toHaveTextContent('GCI 2026 Winter と AI Engineering 講座');
    expect(rows[4]).toHaveTextContent('中央大学');
  });

  it('lists every credential and links the paiza award to its certificate', () => {
    render(<App />);

    const credentials = screen.getByRole('region', { name: '資格・受賞' });
    const cards = within(credentials).getAllByRole('listitem');
    expect(cards).toHaveLength(certifications.length + 1);
    expect(cards[0]).toHaveTextContent('AWS Cloud Practitioner');
    expect(cards[0]).toHaveTextContent('取得済み');
    expect(cards[1]).toHaveTextContent('基本情報技術者');
    expect(cards[2]).toHaveTextContent('TOEFL iBT');
    expect(cards[2]).toHaveTextContent('101');
    expect(cards[3]).toHaveClass('cert-next');
    expect(cards[3]).toHaveTextContent('2027.06 予定');
    expect(within(credentials).getByRole('link', { name: 'paizaランク賞 2026 の表彰状を見る' })).toHaveAttribute('href', '/images/paiza-rank-award-2026.webp');
  });

  it('offers email and profile links to get in touch', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: '次は、何をつくろう。' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'メールで連絡する' })).toHaveAttribute('href', `mailto:${site.email}`);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', site.github);
    expect(screen.getByRole('link', { name: 'Qiita' })).toHaveAttribute('href', site.qiita);
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', site.linkedin);
  });
});
