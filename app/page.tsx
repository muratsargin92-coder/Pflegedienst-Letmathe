import Link from "next/link";
import { HeroPlaceholder } from "@/components/hero-placeholder";
import { ServiceList } from "@/components/service-list";

const promises = [
  "Individuelle und persönliche Betreuung",
  "Feste Ansprechpartner und vertraute Pflegekräfte",
  "Freundlich, zuverlässig und kompetent",
  "Kurze Wege und schnelle Hilfe",
  "Pflege mit Zeit, Respekt und Herz",
];

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero section-shell">
        <div className="hero-copy">
          <p className="eyebrow">Ambulanter Pflegedienst in Iserlohn-Letmathe</p>
          <h1>
            Weil Pflege
            <span>Herzenssache ist.</span>
          </h1>
          <p className="hero-lede">
            Wir unterstützen ältere und pflegebedürftige Menschen in ihrem
            vertrauten Zuhause – persönlich, respektvoll und mit einer festen
            Ansprechperson an ihrer Seite.
          </p>
          <div className="button-row">
            <Link className="button button-primary" href="/kostenlose-beratung/">
              Kostenlos beraten lassen
            </Link>
            <Link className="text-link" href="/leistungen/">
              Leistungen entdecken
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <a className="hero-phone" href="tel:+4923748493668">
            <span>Direkt erreichbar</span>
            02374 849 36 68
          </a>
        </div>
        <HeroPlaceholder />
      </section>

      <aside className="contact-ribbon" aria-label="Schnellinformationen">
        <div className="section-shell contact-ribbon-inner">
          <p>
            <span>Standort</span>
            Am Bülzgraben 33 · 58642 Iserlohn
          </p>
          <p>
            <span>Bürozeiten heute</span>
            Mo–Do 08:00–15:00 · Fr bis 13:00
          </p>
          <Link href="/kontakt/">Kontakt und Anfahrt</Link>
        </div>
      </aside>

      <section className="services-section section-shell">
        <div className="section-heading">
          <p className="eyebrow">Unterstützung, die zu Ihrem Alltag passt</p>
          <h2>Unsere Leistungen</h2>
          <p>
            Von persönlicher Pflege bis zur Entlastung im Haushalt: Wir schauen
            gemeinsam, was Sie wirklich brauchen.
          </p>
        </div>
        <ServiceList limit={7} />
        <div className="section-action">
          <Link className="text-link" href="/leistungen/">
            Alle Leistungen im Überblick
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="promise-section">
        <div className="section-shell promise-layout">
          <div className="promise-intro">
            <p className="eyebrow">Dafür stehen wir</p>
            <h2>Nähe schafft Vertrauen.</h2>
            <p>
              Pflege beginnt für uns mit Zuhören. Ihre Wünsche, Gewohnheiten und
              Ihr eigener Rhythmus geben die Richtung vor.
            </p>
            <Link className="text-link" href="/ueber-uns/">
              Herzenspflege kennenlernen
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <ul className="promise-list">
            {promises.map((promise) => (
              <li key={promise}>{promise}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="audience-section section-shell">
        <article className="audience-panel audience-family">
          <p className="eyebrow">Für Angehörige</p>
          <h2>Nicht alles allein tragen.</h2>
          <p>
            Wir entlasten Sie im Alltag und stehen Ihnen mit Rat, Herz und
            fachlicher Kompetenz zur Seite.
          </p>
          <Link href="/fuer-angehoerige/">Unterstützung für Angehörige</Link>
        </article>
        <article className="audience-panel audience-seniors">
          <p className="eyebrow">Für ältere Menschen</p>
          <h2>Gut unterstützt zu Hause.</h2>
          <p>
            Wir helfen dort, wo Sie es wünschen – damit Ihr Alltag sicher,
            würdevoll und möglichst selbstbestimmt bleibt.
          </p>
          <Link href="/fuer-aeltere-menschen/">
            Unterstützung im eigenen Zuhause
          </Link>
        </article>
      </section>

      <section className="consultation-section section-shell">
        <div>
          <p className="eyebrow">Kostenlos und unverbindlich</p>
          <h2>Ein Anruf genügt.</h2>
        </div>
        <p>
          Wir hören zu, erklären verständlich und finden mit Ihnen die nächsten
          passenden Schritte.
        </p>
        <div className="button-row">
          <a className="button button-primary" href="tel:+4923748493668">
            Jetzt anrufen
          </a>
          <Link className="button button-secondary" href="/kontakt/">
            Nachricht senden
          </Link>
        </div>
      </section>
    </main>
  );
}
