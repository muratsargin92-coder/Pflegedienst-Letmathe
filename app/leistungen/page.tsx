import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { PageHero } from "@/components/page-hero";
import { ServiceList } from "@/components/service-list";

export const metadata: Metadata = {
  title: "Unsere Leistungen",
  description:
    "Ambulante Pflege, Betreuung, Beratung und Entlastung durch die Herzenspflege GmbH in Iserlohn.",
};

export default function ServicesPage() {
  return (
    <main id="main-content">
      <Breadcrumb current="Leistungen" />
      <PageHero
        eyebrow="Persönlich abgestimmt"
        intro="Pflege ist so individuell wie der Mensch. Entdecken Sie unsere Leistungen und sprechen Sie mit uns darüber, welche Unterstützung zu Ihrer Situation passt."
        title="Unsere Leistungen"
      />
      <section className="content-section section-shell">
        <ServiceList />
      </section>
    </main>
  );
}
