import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakt, Adresse und Bürozeiten der Pflegedienst Herzenspflege GmbH in Iserlohn.",
};

const officeHours = [
  ["Montag", "08:00–15:00"],
  ["Dienstag", "08:00–15:00"],
  ["Mittwoch", "08:00–15:00"],
  ["Donnerstag", "08:00–15:00"],
  ["Freitag", "08:00–13:00"],
  ["Samstag", "geschlossen"],
  ["Sonntag", "geschlossen"],
];

export default function ContactPage() {
  return (
    <main id="main-content">
      <Breadcrumb current="Kontakt" />
      <PageHero
        eyebrow="Persönlich erreichbar"
        intro="Ob erste Frage oder konkreter Unterstützungsbedarf: Melden Sie sich bei uns. Wir nehmen uns Zeit für Ihr Anliegen."
        title="Wir sind für Sie da."
      />
      <section className="contact-section section-shell">
        <div className="contact-primary">
          <p className="eyebrow">Kontakt</p>
          <a href="tel:+4923748493668">
            <span>Telefon</span>
            02374 849 36 68
          </a>
          <p>
            <span>Fax</span>
            02374 849 36 69
          </p>
          <a href="mailto:info@pflegedienst-herzenspflege.de">
            <span>E-Mail</span>
            info@pflegedienst-herzenspflege.de
          </a>
          <address>
            <span>Adresse</span>
            Am Bülzgraben 33
            <br />
            58642 Iserlohn
          </address>
        </div>
        <div className="office-hours">
          <p className="eyebrow">Bürozeiten</p>
          <dl>
            {officeHours.map(([day, hours]) => (
              <div key={day}>
                <dt>{day}</dt>
                <dd>{hours}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="map-placeholder">
          <span>Datenschutzfreundlicher Kartenbereich</span>
          <strong>Am Bülzgraben 33</strong>
          <a
            href="https://www.openstreetmap.org/search?query=Am%20B%C3%BClzgraben%2033%2C%2058642%20Iserlohn"
            rel="noreferrer"
            target="_blank"
          >
            Adresse in OpenStreetMap öffnen
          </a>
        </div>
      </section>
    </main>
  );
}
