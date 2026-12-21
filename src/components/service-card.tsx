import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <Link className="service-card" href={`/services/${service.slug}`}>
      <div className="service-card-top">
        <span className="service-icon">
          <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
        </span>
      </div>
      <span className="service-category">{service.category}</span>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="text-link">
        Explore service <ArrowUpRight size={15} aria-hidden="true" />
      </span>
    </Link>
  );
}
