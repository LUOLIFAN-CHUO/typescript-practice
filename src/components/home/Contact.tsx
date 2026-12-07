import { contactSection } from '@/data/home';
import { site } from '@/data/site';
import { Arrow } from './Arrow';

export function Contact() {
  return (
    <section className="contact shell" id="contact">
      <p className="serif-label">{contactSection.label}</p>
      <div>
        <h2>{contactSection.title}</h2>
        <a className="pill" href={`mailto:${site.email}`} data-press>
          {contactSection.cta} <Arrow />
        </a>
      </div>
      <p className="small">{contactSection.note}</p>
    </section>
  );
}
