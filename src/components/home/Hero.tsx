import { Fragment, useEffect, useRef, useState } from 'react';
import { hero } from '@/data/home';
import { navigation, site } from '@/data/site';
import { useHeroParallax } from '@/hooks/useHeroParallax';
import { assetUrl } from '@/lib/utils';
import { Arrow } from './Arrow';

const ENTERED_KEY = 'portfolio-w07-entered';

/** The entrance plays once per browser session, not on every reload. */
function isFirstVisit() {
  try {
    return window.sessionStorage.getItem(ENTERED_KEY) !== 'yes';
  } catch {
    return false;
  }
}

function Separated({ items }: { items: string[] }) {
  return (
    <>
      {items.map((item, index) => (
        <Fragment key={item}>
          {index > 0 && <span>/</span>}
          {` ${item} `}
        </Fragment>
      ))}
    </>
  );
}

export function Hero() {
  const [entering] = useState(isFirstVisit);
  const section = useRef<HTMLElement>(null);
  const art = useRef<HTMLImageElement>(null);
  const card = useRef<HTMLAnchorElement>(null);
  useHeroParallax(section, art, card);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(ENTERED_KEY, 'yes');
    } catch {
      // The page stays usable when browser storage is unavailable.
    }
  }, []);

  return (
    <section
      ref={section}
      className={entering ? 'hero hero-enter' : 'hero'}
      aria-labelledby="hero-title"
      id="home"
    >
      <img
        ref={art}
        className="hero-art"
        src={assetUrl('/images/hero-plate.webp')}
        alt=""
        width={2304}
        height={1536}
        fetchPriority="high"
      />
      <header className="nav shell">
        <a className="brand" href="#home">
          {site.brand}
          <span>.</span>
        </a>
        <nav aria-label="メインナビゲーション">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
              {item.href === '#contact' && <Arrow />}
            </a>
          ))}
        </nav>
      </header>
      <div className="hero-copy shell">
        <p className="identity">
          <Separated items={hero.identity} />
        </p>
        <h1 id="hero-title" className="hero-step">
          {hero.titleLines[0]}
          <br />
          {hero.titleLines[1]}
        </h1>
        <p className="hero-step hero-description">{hero.description}</p>
        <div className="hero-step">
          <a className="pill" href="#work" data-press>
            {hero.cta} <Arrow direction="se" />
          </a>
        </div>
      </div>
      <div className="hero-bottom shell">
        <p className="edition">
          <Separated items={hero.edition} />
        </p>
        <a ref={card} className="hero-project" href={hero.featured.href} data-press>
          <span className="micro">{hero.featured.label}</span>
          <strong>{hero.featured.title}</strong>
          <span className="hero-role">{hero.featured.role}</span>
          <span className="hero-card-bottom">
            {hero.featured.steps.map((step, index) => (
              <Fragment key={step}>
                {index > 0 && <i>→</i>}
                {` ${step} `}
              </Fragment>
            ))}
            <Arrow as="b" />
          </span>
        </a>
      </div>
    </section>
  );
}
