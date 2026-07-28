import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found" id="main-content">
      <p className="eyebrow">404</p>
      <h1>Diese Seite wurde nicht gefunden.</h1>
      <p>
        Vielleicht finden Sie die gesuchte Information in unserer
        Leistungsübersicht.
      </p>
      <div className="button-row">
        <Link className="button button-primary" href="/">
          Zur Startseite
        </Link>
        <Link className="button button-secondary" href="/leistungen/">
          Leistungen ansehen
        </Link>
      </div>
    </main>
  );
}
