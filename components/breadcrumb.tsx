import Link from "next/link";

type BreadcrumbProps = {
  parent?: {
    href: string;
    label: string;
  };
  current: string;
};

export function Breadcrumb({ parent, current }: BreadcrumbProps) {
  return (
    <nav className="breadcrumb section-shell" aria-label="Brotkrümelnavigation">
      <Link href="/">Startseite</Link>
      <span aria-hidden="true">/</span>
      {parent ? (
        <>
          <Link href={parent.href}>{parent.label}</Link>
          <span aria-hidden="true">/</span>
        </>
      ) : null}
      <span aria-current="page">{current}</span>
    </nav>
  );
}
