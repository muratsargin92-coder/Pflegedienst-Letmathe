import Link from "next/link";
import { services } from "@/lib/site-data";

type ServiceListProps = {
  limit?: number;
};

export function ServiceList({ limit = services.length }: ServiceListProps) {
  return (
    <div className="service-list">
      {services.slice(0, limit).map((service) => (
        <Link
          className={`service-row service-${service.color}`}
          href={`/leistungen/${service.slug}/`}
          key={service.slug}
        >
          <span className="service-code">{service.code}</span>
          <span className="service-copy">
            <strong>{service.shortTitle}</strong>
            <small>{service.summary}</small>
          </span>
          <span className="service-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      ))}
    </div>
  );
}
