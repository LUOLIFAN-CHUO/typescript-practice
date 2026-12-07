import { about, timeline } from '@/data/home';
import { site } from '@/data/site';
import { assetUrl } from '@/lib/utils';
import { Credentials } from './Credentials';

export function About() {
  return (
    <section className="about shell" id="about">
      <div className="portrait">
        <img src={assetUrl(about.portrait.src)} alt={about.portrait.alt} width={1045} height={1567} />
        <p>
          {site.brand} <span>{site.location}</span>
        </p>
      </div>
      <div className="about-copy">
        <p className="serif-label">{about.label}</p>
        <h2>{about.title}</h2>
        <p className="body-copy">
          {about.affiliation}
          <br />
          {about.body}
        </p>
        <ol className="timeline">
          {timeline.map((item) => (
            <li key={item.title}>
              <time>{item.date}</time>
              <div>
                <h3>
                  {item.title}
                  {item.status && <span className="live">{item.status}</span>}
                </h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Credentials />
    </section>
  );
}
