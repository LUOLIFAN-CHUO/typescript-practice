import { useState } from 'react';
import { newsCase } from '@/data/home';
import { useRevealOnce } from '@/hooks/useRevealOnce';
import { assetUrl } from '@/lib/utils';
import { ImageLink } from './ImageLink';

// React 18 does not know the `inert` attribute yet; an empty string sets it.
const INERT = { inert: '' } as object;

export function NewsCase() {
  const [open, setOpen] = useState(false);
  const contribution = useRevealOnce<HTMLDivElement>(0.6);

  return (
    <section id="work" className="work shell">
      <div className="section-top">
        <p className="serif-label">Selected work</p>
        <p className="small">つくったものと、設計の背景。</p>
      </div>
      <article id="news" className="news-case">
        <div className="case-head">
          <div>
            <p className="micro">{newsCase.context}</p>
            <h2>
              {newsCase.title}
              <span className="red">.</span>
            </h2>
            <p className="case-lead">
              {newsCase.leadLines[0]}
              <br className="mobile-break" />
              {newsCase.leadLines[1]}
            </p>
          </div>
          <div className="contribution" {...contribution}>
            <p>私が担当したこと</p>
            <ul>
              {newsCase.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="news-visuals">
          <ImageLink className="web-shot" width={1416} height={759} {...newsCase.webShot} />
          <div className="news-side">
            <p>
              {newsCase.sideLines[0]}
              <br />
              {newsCase.sideLines[1]}
            </p>
            <ImageLink className="slack-shot" {...newsCase.slackShot} />
          </div>
        </div>
        <div className="case-meta">
          <span>{newsCase.stack}</span>
          <span>{newsCase.access}</span>
        </div>
        <div className="disclosure">
          <button
            type="button"
            className="detail-toggle"
            id="news-toggle"
            aria-expanded={open}
            aria-controls="news-panel"
            onClick={() => setOpen((value) => !value)}
            data-press
          >
            {newsCase.toggleLabel}
            <span className="toggle-mark" aria-hidden="true">
              ＋
            </span>
          </button>
          <div
            className={open ? 'detail-panel is-open' : 'detail-panel'}
            id="news-panel"
            role="region"
            aria-labelledby="news-toggle"
            {...(open ? {} : INERT)}
          >
            <div className="detail-inner">
              <div className="detail-content">
                {newsCase.details.map((detail) => (
                  <div key={detail.title}>
                    <h3>{detail.title}</h3>
                    <p>{detail.body}</p>
                    {detail.link && (
                      <a
                        className="under-link"
                        href={assetUrl(detail.link.href)}
                        target="_blank"
                        rel="noopener"
                      >
                        {detail.link.label} ↗
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
