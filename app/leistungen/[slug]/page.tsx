import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { getService, services } from "@/lib/site-data";

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((relatedService) => relatedService !== undefined);

  return (
    <main id="main-content">
      <Breadcrumb
        current={service.shortTitle}
        parent={{ href: "/leistungen/", label: "Leistungen" }}
      />
      <header className={`service-hero service-${service.color}`}>
        <div className="section-shell service-hero-inner">
          <span className="service-code service-code-large">{service.code}</span>
          <div>
            <p className="eyebrow">Herzenspflege Leistung</p>
            <h1>{service.title}</h1>
            <p>{service.intro}</p>
          </div>
        </div>
      </header>

      <section className="service-detail section-shell">
        <div className="service-detail-main">
          <p className="eyebrow">So unterstützen wir Sie</p>
          <h2>Verlässlich im vertrauten Alltag.</h2>
          <ul className="check-list">
            {service.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
        <aside className="service-detail-aside">
          <h2>Für wen ist diese Leistung geeignet?</h2>
          <p>{service.audience}</p>
          <h2>Kosten und Voraussetzungen</h2>
          <p>{service.costNote}</p>
        </aside>
      </section>

      <section className="steps-section section-shell">
        <div className="section-heading">
          <p className="eyebrow">So starten wir gemeinsam</p>
          <h2>Drei klare Schritte.</h2>
        </div>
        <ol className="steps-list">
          <li>
            <span>01</span>
            <strong>Kontakt aufnehmen</strong>
            <p>Rufen Sie uns an oder senden Sie eine kurze Nachricht.</p>
          </li>
          <li>
            <span>02</span>
            <strong>Bedarf verstehen</strong>
            <p>Wir hören zu und besprechen Ihre persönliche Situation.</p>
          </li>
          <li>
            <span>03</span>
            <strong>Unterstützung planen</strong>
            <p>Gemeinsam stimmen wir die nächsten Schritte verlässlich ab.</p>
          </li>
        </ol>
      </section>

      <section className="related-section section-shell">
        <h2>Passende weitere Unterstützung</h2>
        <div className="related-links">
          {relatedServices.map((relatedService) => (
            <Link
              href={`/leistungen/${relatedService.slug}/`}
              key={relatedService.slug}
            >
              {relatedService.shortTitle}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
        <div className="consultation-card">
          <div>
            <p className="eyebrow">Noch unsicher?</p>
            <h2>Wir beraten Sie kostenlos und unverbindlich.</h2>
          </div>
          <Link className="button button-primary" href="/kostenlose-beratung/">
            Beratung vereinbaren
          </Link>
        </div>
      </section>
    </main>
  );
}
