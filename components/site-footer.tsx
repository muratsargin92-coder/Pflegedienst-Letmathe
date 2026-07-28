import Link from "next/link";
import { services } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <div className="footer-brand">
          <Link className="brand brand-footer" href="/">
            <span className="brand-mark" aria-hidden="true">
              ♥
            </span>
            <span className="brand-name">
              Herzenspflege
              <small>GmbH · Pflegedienst</small>
            </span>
          </Link>
          <p>Kompetent. Herzlich. Zuverlässig.</p>
          <div className="footer-social">
            <a
              href="https://www.instagram.com/pflegedienst_herzenspflege"
              rel="noreferrer"
              target="_blank"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61578363502056"
              rel="noreferrer"
              target="_blank"
            >
              Facebook
            </a>
          </div>
        </div>
        <div>
          <h2>Leistungen</h2>
          <ul>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/leistungen/${service.slug}/`}>
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Kontakt</h2>
          <address>
            Am Bülzgraben 33
            <br />
            58642 Iserlohn
          </address>
          <a href="tel:+4923748493668">02374 849 36 68</a>
          <a href="mailto:info@pflegedienst-herzenspflege.de">
            info@pflegedienst-herzenspflege.de
          </a>
        </div>
        <div>
          <h2>Unternehmen</h2>
          <ul>
            <li>
              <Link href="/ueber-uns/">Über uns</Link>
            </li>
            <li>
              <Link href="/kontakt/">Kontakt</Link>
            </li>
            <li>
              <Link href="/impressum/">Impressum</Link>
            </li>
            <li>
              <Link href="/datenschutz/">Datenschutz</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <p>© {new Date().getFullYear()} Pflegedienst Herzenspflege GmbH</p>
        <p>Pflege mit Zeit, Respekt und Herz.</p>
      </div>
    </footer>
  );
}
