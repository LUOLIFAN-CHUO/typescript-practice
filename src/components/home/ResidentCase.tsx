import { Fragment } from 'react';
import { residentCase } from '@/data/home';
import { useRevealOnce } from '@/hooks/useRevealOnce';
import { assetUrl } from '@/lib/utils';

export function ResidentCase() {
  const headline = useRevealOnce<HTMLHeadingElement>(0.9);
  const { picture } = residentCase;

  return (
    <section className="resident-band" id="resident">
      <article className="resident shell">
        <div className="resident-picture">
          <a href={assetUrl(picture.src)} target="_blank" rel="noopener" aria-label={picture.label}>
            <img src={assetUrl(picture.src)} alt={picture.alt} width={567} height={753} />
          </a>
          <p className="small">{picture.caption}</p>
        </div>
        <div className="resident-copy">
          <p className="micro">{residentCase.context}</p>
          <h2 {...headline}>
            {residentCase.headlineLines.map((line) => (
              <Fragment key={line}>
                {line}
                <br />
              </Fragment>
            ))}
            <span>{residentCase.headlineAccent}</span>
          </h2>
          <h3>{residentCase.title}</h3>
          <p className="body-copy">
            {residentCase.bodyLines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </p>
          <div className="decision">
            {residentCase.decisions.map((decision) => (
              <p key={decision.from}>
                <span>{decision.from}</span>
                <span aria-hidden="true">→</span>
                <strong>{decision.to}</strong>
              </p>
            ))}
          </div>
          <p className="small">{residentCase.stack}</p>
          <a className="under-link" href="#resident-more">
            {residentCase.moreLabel} ↓
          </a>
        </div>
      </article>
      <div className="shell resident-details" id="resident-more">
        {residentCase.details.map((detail) => (
          <div key={detail.title}>
            <h3>{detail.title}</h3>
            <p>{detail.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
