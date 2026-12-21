import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  return {
    title: service
      ? `${service.title} | GATAG`
      : "Service | Global AfriWorld Trade Advisory Group",
    description: service?.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) notFound();

  const Icon = service.icon;
  const nextService =
    services[(services.findIndex((item) => item.slug === slug) + 1) % services.length];

  return (
    <main>
      <section className="page-hero service-detail-hero">
        <div className="container-xl shell page-hero-inner">
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-rule" /> {service.category}
          </div>
          <h1>{service.title}</h1>
          <p>{service.summary}</p>
          <div className="breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/services">Services</Link><span>/</span>
            <span>{service.category}</span>
          </div>
        </div>
      </section>

      <section className="section service-detail-section">
        <div className="container-xl shell service-detail-grid">
          <div className="service-detail-copy">
            <span className="detail-icon"><Icon size={28} strokeWidth={1.5} /></span>
            <div className="eyebrow"><span className="eyebrow-rule" /> Our approach</div>
            <h2>Move opportunity <em>forward.</em></h2>
            <p>{service.detail}</p>
            <div className="detail-visual">
              <Image
                src="/images/cargo-terminal.png"
                alt="Cargo ships and containers at a global trade terminal"
                fill
                sizes="(max-width: 760px) 100vw, 40vw"
                className="cover-image"
              />
            </div>
            <div className="detail-audience">
              <span className="detail-label">Who we work with</span>
              <p>{service.clients}</p>
            </div>
          </div>
          <div className="deliverables-card">
            <span className="detail-label">How we can support</span>
            <h3>Focused support, built around your brief.</h3>
            <ul>
              {service.deliverables.map((item) => (
                <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
              ))}
            </ul>
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="btn button button-dark"
            >
              Discuss this service <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="next-service-band">
        <div className="container-xl shell next-service-inner">
          <Link href="/services" className="underlined-link">
            <ArrowLeft size={15} /> All services
          </Link>
          <Link href={`/services/${nextService.slug}`} className="next-service-link">
            <span>Next service</span>
            <strong>{nextService.title}</strong>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
