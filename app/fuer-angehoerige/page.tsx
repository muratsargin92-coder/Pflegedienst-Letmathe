import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Für Angehörige",
  description:
    "Orientierung und Entlastung für pflegende Angehörige in Iserlohn-Letmathe.",
};

export default function FamilyPage() {
  return (
    <main id="main-content">
      <Breadcrumb current="Für Angehörige" />
      <PageHero
        eyebrow="Entlastung beginnt mit einem Gespräch"
        intro="Sie leisten jeden Tag viel. Wir hören zu, schaffen Orientierung und übernehmen verlässlich die Aufgaben, bei denen Sie Unterstützung brauchen."
        title="Sie müssen nicht alles allein tragen."
      />
      <section className="editorial-section section-shell">
        <div>
          <p className="eyebrow">Was Sie von uns erwarten können</p>
          <h2>Ein fester Kontakt. Klare Absprachen.</h2>
        </div>
        <div className="editorial-copy">
          <p>
            Wir besprechen Ihre Situation verständlich und ohne Zeitdruck. Dabei
            geht es nicht um ein fertiges Paket, sondern um die Hilfe, die im
            Alltag wirklich entlastet.
          </p>
          <ul className="check-list">
            <li>Persönliche Beratung und verlässliche Erreichbarkeit</li>
            <li>Transparente Planung der vereinbarten Unterstützung</li>
            <li>Entlastung durch Betreuung, Haushalt und Ersatzpflege</li>
            <li>Respekt vor den Gewohnheiten Ihrer Angehörigen</li>
          </ul>
          <Link className="button button-primary" href="/kostenlose-beratung/">
            Unverbindlich beraten lassen
          </Link>
        </div>
      </section>
    </main>
  );
}
