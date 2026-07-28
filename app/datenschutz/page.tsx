import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Datenschutz",
};

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <Breadcrumb current="Datenschutz" />
      <PageHero
        eyebrow="Transparenz"
        intro="Der Schutz persönlicher Daten ist besonders im Pflegebereich wichtig."
        title="Datenschutz"
      />
      <article className="legal-content section-shell">
        <h2>Verantwortliche Stelle</h2>
        <p>
          Pflegedienst Herzenspflege GmbH
          <br />
          Julia Tucholski
          <br />
          Am Bülzgraben 33
          <br />
          58642 Iserlohn
        </p>
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href="tel:+4923748493668">02374 849 36 68</a>
          <br />
          E-Mail:{" "}
          <a href="mailto:info@pflegedienst-herzenspflege.de">
            info@pflegedienst-herzenspflege.de
          </a>
        </p>
        <p className="legal-note">
          Der vollständige Datenschutztext wird an das endgültige Hosting, die
          Formularverarbeitung und die tatsächlich eingesetzten Dienste
          angepasst. Vor Veröffentlichung ist eine fachliche Prüfung
          erforderlich.
        </p>
      </article>
    </main>
  );
}
