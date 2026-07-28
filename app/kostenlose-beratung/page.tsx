import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Kostenlose Beratung",
  description:
    "Vereinbaren Sie eine kostenlose und unverbindliche Erstberatung mit der Herzenspflege GmbH.",
};

export default function ConsultationPage() {
  return (
    <main id="main-content">
      <Breadcrumb current="Kostenlose Beratung" />
      <PageHero
        eyebrow="Ein Anruf genügt"
        intro="Wir nehmen uns Zeit für Ihre Fragen und erklären verständlich, welche Unterstützung und welche nächsten Schritte zu Ihrer Situation passen."
        title="Gemeinsam finden wir den passenden Weg."
      />
      <section className="steps-section section-shell">
        <ol className="steps-list">
          <li>
            <span>01</span>
            <strong>Kontakt aufnehmen</strong>
            <p>Rufen Sie uns an oder schreiben Sie eine kurze E-Mail.</p>
          </li>
          <li>
            <span>02</span>
            <strong>Situation besprechen</strong>
            <p>Wir hören zu und beantworten Ihre Fragen in Ruhe.</p>
          </li>
          <li>
            <span>03</span>
            <strong>Nächste Schritte klären</strong>
            <p>Sie erhalten eine verständliche persönliche Orientierung.</p>
          </li>
        </ol>
      </section>
      <section className="direct-contact section-shell">
        <div>
          <p className="eyebrow">Direkter Kontakt</p>
          <h2>Wir sind persönlich für Sie da.</h2>
        </div>
        <a href="tel:+4923748493668">
          <span>Telefon</span>
          02374 849 36 68
        </a>
        <a href="mailto:info@pflegedienst-herzenspflege.de">
          <span>E-Mail</span>
          info@pflegedienst-herzenspflege.de
        </a>
        <p className="form-status">
          Das sichere Online-Formular wird in einer späteren Entwicklungsphase
          ergänzt. Bis dahin erreichen Sie uns direkt per Telefon oder E-Mail.
        </p>
      </section>
    </main>
  );
}
