import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/services";

export const metadata = {
  title: "Services | GATAG Trade, Investment & Business Advisory",
  description:
    "Explore GATAG's trade, investment, project management and business support services.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="page-hero page-hero-services">
        <div className="container-xl shell page-hero-inner">
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-rule" /> Our services
          </div>
          <h1>
            The right support
            <br />
            <em>for what comes next.</em>
          </h1>
          <p>
            Integrated support for businesses, investors and institutions
            navigating new markets and cross-border opportunities.
          </p>
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Services</div>
        </div>
      </section>

      <section className="section services-page-section">
        <div className="container-xl shell">
          <Reveal className="service-page-intro">
            <div>
              <div className="eyebrow"><span className="eyebrow-rule" /> Advisory scope</div>
              <h2>Grounded advice.<br /><em>Practical action.</em></h2>
            </div>
            <p>
              From understanding a market and finding the right counterparties
              to coordinating stakeholders and project work, GATAG shapes
              practical support around your commercial goals.
            </p>
            <div className="service-page-image">
              <Image
                src="/images/trade-port-sunset.png"
                alt="Container ships connecting international markets"
                fill
                sizes="(max-width: 760px) 100vw, 32vw"
                className="cover-image"
              />
              <span>Global trade, moving forward</span>
            </div>
          </Reveal>
          <div className="service-grid service-grid-page row g-4">
            {services.map((service, index) => (
              <Reveal key={service.slug} className="service-grid-item col-12 col-md-6 col-lg-4" delay={Math.min(index * 0.04, 0.2)}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="service-cta-band">
        <div className="container-xl shell service-cta-inner">
          <div>
            <div className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> Have a specific brief?</div>
            <h2>Let&apos;s shape the <em>right approach.</em></h2>
          </div>
          <Link href="/contact" className="btn button button-gold">
            Discuss your goals <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
