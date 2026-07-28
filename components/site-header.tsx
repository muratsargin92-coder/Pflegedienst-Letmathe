import Link from "next/link";
import { services } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="section-shell header-inner">
        <Link className="brand" href="/" aria-label="Herzenspflege Startseite">
          <span className="brand-mark" aria-hidden="true">
            ♥
          </span>
          <span className="brand-name">
            Herzenspflege
            <small>GmbH · Pflegedienst</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Hauptnavigation">
          <details className="nav-menu">
            <summary>Leistungen</summary>
            <div className="nav-dropdown">
              <Link href="/leistungen/">Alle Leistungen</Link>
              {services.map((service) => (
                <Link
                  href={`/leistungen/${service.slug}/`}
                  key={service.slug}
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          </details>
          <details className="nav-menu">
            <summary>Für wen</summary>
            <div className="nav-dropdown nav-dropdown-small">
              <Link href="/fuer-angehoerige/">Für Angehörige</Link>
              <Link href="/fuer-aeltere-menschen/">Für ältere Menschen</Link>
            </div>
          </details>
          <Link href="/ueber-uns/">Über uns</Link>
          <Link href="/kontakt/">Kontakt</Link>
        </nav>

        <Link className="header-cta" href="/kostenlose-beratung/">
          Kostenlose Beratung
        </Link>

        <details className="mobile-menu">
          <summary aria-label="Navigation öffnen">
            <span />
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile Navigation">
            <Link href="/">Startseite</Link>
            <Link href="/leistungen/">Leistungen</Link>
            <Link href="/fuer-angehoerige/">Für Angehörige</Link>
            <Link href="/fuer-aeltere-menschen/">Für ältere Menschen</Link>
            <Link href="/ueber-uns/">Über uns</Link>
            <Link href="/kontakt/">Kontakt</Link>
            <Link href="/kostenlose-beratung/">Kostenlose Beratung</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
