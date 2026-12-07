import { paizaRankAward } from '@/data/awards';
import { certifications } from '@/data/education';
import { useRevealOnce } from '@/hooks/useRevealOnce';
import { assetUrl } from '@/lib/utils';

export function Credentials() {
  const reveal = useRevealOnce<HTMLElement>(0.25);
  const awardName = `${paizaRankAward.prize} ${paizaRankAward.year.replace('年度', '')}`;

  return (
    <section className="certs" aria-labelledby="certs-title" {...reveal}>
      <p className="certs-en">Credentials</p>
      <h3 id="certs-title">資格・受賞</h3>
      <ul>
        {certifications.map((item) => (
          <li key={item.name} className={item.planned ? 'cert-next' : undefined}>
            {item.badge ? (
              <img
                className="cert-mark"
                src={assetUrl(item.badge.image)}
                alt=""
                width={56}
                height={56}
                loading="lazy"
              />
            ) : (
              <span className="cert-mark" aria-hidden="true">
                {item.mark}
              </span>
            )}
            <span className="cert-status">{item.status}</span>
            <h4 title={item.shortName ? item.name : undefined}>{item.shortName ?? item.name}</h4>
          </li>
        ))}
        <li className="cert-award">
          <a
            href={assetUrl(paizaRankAward.image)}
            target="_blank"
            rel="noopener"
            aria-label={`${awardName} の表彰状を見る`}
            data-press="0.985"
          >
            <img
              src={assetUrl(paizaRankAward.image)}
              alt=""
              width={1061}
              height={1500}
              loading="lazy"
            />
            <h4>{awardName}</h4>
            <span className="cert-status">受賞</span>
            <span className="cert-open" aria-hidden="true">
              ↗
            </span>
          </a>
        </li>
      </ul>
    </section>
  );
}
