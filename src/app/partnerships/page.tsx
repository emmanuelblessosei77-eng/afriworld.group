import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe2, Handshake, Network } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "GATAC & Partnerships | GATAG",
  description:
    "Learn about GATAG's affiliation with the Global-Africa Trade Advisory Chamber and its cross-border partnership approach.",
};

export default function PartnershipsPage() {
  return (
    <main>
      <section className="page-hero page-hero-partners">
        <div className="container-xl shell page-hero-inner">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> GATAC & partnerships</div>
          <h1>
            Stronger trade
            <br />
            <em>through connection.</em>
          </h1>
          <p>
            Collaboration is central to a more connected trade and investment
            landscape.
          </p>
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Partnerships</div>
        </div>
      </section>

      <section className="section gatac-section">
        <div className="container-xl shell gatac-grid">
          <Reveal className="partnership-visual-wrap">
            <div className="affiliate-logo-card">
              <Image
                src="/images/gatac-affiliate.png"
                alt="GATAC — Global Africa Trade Advisory Chamber"
                width={420}
                height={390}
              />
            </div>
          </Reveal>
          <Reveal className="gatac-copy" delay={0.12} direction="right">
            <div className="eyebrow"><span className="eyebrow-rule" /> Our affiliation</div>
            <h2>A wider platform for <em>shared ambition.</em></h2>
            <p>
              GATAG is affiliated with the Global-Africa Trade Advisory Chamber
              (GATAC), a wider forum for strengthening dialogue and commercial
              connections between Africa and the global business community.
            </p>
            <p>
              This relationship reflects a shared belief: lasting trade
              partnerships are built through trust, informed engagement and a
              willingness to work across sectors and borders.
            </p>
            <Link href="/contact" className="btn button button-dark">
              Discuss a partnership <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="values-section partnership-values">
        <div className="container-xl shell">
          <div className="values-heading">
            <div className="eyebrow"><span className="eyebrow-rule" /> Working together</div>
            <h2>Partnerships built to <em>move things forward.</em></h2>
          </div>
          <div className="values-grid">
            <Reveal className="value-card">
              <span className="value-icon"><Handshake size={23} strokeWidth={1.5} /></span>
              <span className="value-kicker">Dialogue</span>
              <h3>Bring the right people together.</h3>
              <p>Support constructive conversation between business, institutions and trade communities.</p>
            </Reveal>
            <Reveal className="value-card" delay={0.08}>
              <span className="value-icon"><Network size={23} strokeWidth={1.5} /></span>
              <span className="value-kicker">Network</span>
              <h3>Build relationships with purpose.</h3>
              <p>Develop connections that reflect clear objectives and create room for future collaboration.</p>
            </Reveal>
            <Reveal className="value-card" delay={0.16}>
              <span className="value-icon"><Globe2 size={23} strokeWidth={1.5} /></span>
              <span className="value-kicker">Exchange</span>
              <h3>Make cross-border exchange easier.</h3>
              <p>Help participants understand context and find practical paths to trade and investment.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="service-cta-band">
        <div className="container-xl shell service-cta-inner">
          <div>
            <div className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> Build a connection</div>
            <h2>Looking for the <em>right introduction?</em></h2>
          </div>
          <Link href="/contact" className="btn button button-gold">
            Talk to GATAG <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
