import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Impressum",
};

export default function ImprintPage() {
  return (
    <main id="main-content">
      <Breadcrumb current="Impressum" />
      <PageHero
        eyebrow="Rechtliche Angaben"
        intro="Anbieterkennzeichnung der Pflegedienst Herzenspflege GmbH."
        title="Impressum"
      />
      <article className="legal-content section-shell">
        <h2>Pflegedienst Herzenspflege GmbH</h2>
        <p>
          Am Bülzgraben 33
          <br />
          58642 Iserlohn
          <br />
          Deutschland
        </p>
        <h2>Vertreten durch</h2>
        <p>Julia Tucholski, Geschäftsführerin</p>
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href="tel:+4923748493668">02374 849 36 68</a>
          <br />
          E-Mail:{" "}
          <a href="mailto:info@pflegedienst-herzenspflege.de">
            info@pflegedienst-herzenspflege.de
          </a>
        </p>
        <h2>Registereintrag</h2>
        <p>
          Amtsgericht Iserlohn
          <br />
          HRB 11330
          <br />
          EUID: DER2604.HRB11330
        </p>
        <p className="legal-note">
          Dieser Entwurfsstand muss vor Veröffentlichung rechtlich geprüft und
          freigegeben werden.
        </p>
      </article>
    </main>
  );
}
