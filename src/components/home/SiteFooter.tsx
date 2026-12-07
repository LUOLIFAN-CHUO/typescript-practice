import { site, socialLinks } from '@/data/site';
import { Arrow } from './Arrow';

export function SiteFooter() {
  return (
    <footer className="shell">
      <a className="brand" href="#home">
        {site.brand}
        <span>.</span>
      </a>
      <p>© 2026 {site.brand}</p>
      <div>
        {socialLinks.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noopener">
            {link.label} <Arrow />
          </a>
        ))}
      </div>
    </footer>
  );
}
