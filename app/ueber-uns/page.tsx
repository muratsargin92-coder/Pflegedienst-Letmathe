import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Lernen Sie Julia Tucholski und die Haltung der Pflegedienst Herzenspflege GmbH kennen.",
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <Breadcrumb current="Über uns" />
      <PageHero
        eyebrow="Pflege auf Augenhöhe"
        intro="Pflege bedeutet für uns zuhören, verstehen und den Alltag gemeinsam leichter machen."
        title="Herzlich. Persönlich. Verlässlich."
      />
      <section className="portrait-section section-shell">
        <div className="portrait-placeholder" aria-label="Porträt wird ergänzt">
          <span>Porträt</span>
          <strong>Julia Tucholski</strong>
          <small>Originalfoto folgt nach Freigabe</small>
        </div>
        <div className="prose-block">
          <p className="eyebrow">Gründerin und Pflegedienstleitung</p>
          <h2>Hallo, ich bin Julia Tucholski.</h2>
          <p>
            Pflege ist für mich mehr als ein Beruf – sie ist meine
            Herzensaufgabe. Mit der Gründung der Pflegedienst Herzenspflege GmbH
            habe ich mir den Wunsch erfüllt, Pflege so anzubieten, wie ich sie
            mir selbst für meine Liebsten wünschen würde: mit Zeit, Wärme und
            einem offenen Ohr.
          </p>
          <p>
            Als feste Ansprechpartnerin begleite ich Kundinnen, Kunden und ihre
            Angehörigen auf Augenhöhe. Gemeinsam mit unserem Team verbinden wir
            Fachwissen mit Respekt, Würde und echter Zuwendung.
          </p>
          <Link className="text-link" href="/kontakt/">
            Persönlich kennenlernen
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
