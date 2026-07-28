import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Für ältere Menschen",
  description:
    "Persönliche Unterstützung für einen möglichst selbstbestimmten Alltag im eigenen Zuhause.",
};

export default function SeniorsPage() {
  return (
    <main id="main-content">
      <Breadcrumb current="Für ältere Menschen" />
      <PageHero
        eyebrow="Unterstützung nach Ihren Wünschen"
        intro="Sie bestimmen, was Ihnen wichtig ist. Wir helfen dort, wo Sie es brauchen, und achten auf Ihre Gewohnheiten und Ihren eigenen Rhythmus."
        title="Gut unterstützt im vertrauten Zuhause."
      />
      <section className="editorial-section section-shell">
        <div>
          <p className="eyebrow">Selbstbestimmt bleiben</p>
          <h2>Hilfe, die sich Ihrem Alltag anpasst.</h2>
        </div>
        <div className="editorial-copy">
          <p>
            Eine gute Unterstützung nimmt nicht alles ab. Sie stärkt das, was
            weiterhin selbst möglich ist, und sorgt dort für Sicherheit, wo
            Hilfe gebraucht wird.
          </p>
          <ul className="check-list">
            <li>Persönliche Wünsche und Gewohnheiten respektieren</li>
            <li>Vertraute Abläufe möglichst erhalten</li>
            <li>Unterstützung verständlich und gemeinsam planen</li>
            <li>Feste Ansprechpartner schaffen Vertrauen</li>
          </ul>
          <Link className="button button-primary" href="/leistungen/">
            Passende Leistungen ansehen
          </Link>
        </div>
      </section>
    </main>
  );
}
