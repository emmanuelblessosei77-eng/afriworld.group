import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Globe2,
  Handshake,
  Landmark,
  MapPin,
  MoveUpRight,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { HomeHeroSlideshow } from "@/components/home-hero-slideshow";
import { WatchHighlightsVideo } from "@/components/watch-highlights-video";
import { services } from "@/lib/services";

const audiences = [
  {
    icon: BriefcaseBusiness,
    title: "Businesses & trade operators",
    detail: "Importers, exporters and companies preparing to enter or expand across new markets.",
  },
  {
    icon: Building2,
    title: "Investors & enterprises",
    detail: "Investors and commercial enterprises assessing opportunities, partnerships and growth.",
  },
  {
    icon: Landmark,
    title: "Institutions & trade bodies",
    detail: "Public institutions, chambers and organisations building constructive trade dialogue.",
  },
  {
    icon: Handshake,
    title: "Project sponsors & partners",
    detail: "Teams coordinating multi-party initiatives, strategic projects and cross-border engagement.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero-section">
        <HomeHeroSlideshow />
        <div className="container-xl shell hero-grid">
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-rule" />
              Trade advisory · Dubai, UAE
            </div>
            <h1>
              Make your next
              <br />
              market <em>matter.</em>
            </h1>
            <p className="hero-lede">
              We connect businesses, investors and institutions across Africa,
              the Middle East and the world—with the insight and relationships
              to move opportunity forward.
            </p>
            <div className="hero-actions">
              <Link href="/services" className="btn button button-gold">
                Explore our services <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn button button-ghost">
                Schedule a consultation <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="hero-signoff">
              <span className="hero-dot" />
              <span>Connecting the World Through Trade</span>
            </div>
          </div>
        </div>
        <a href="#intro" className="hero-scroll" aria-label="Scroll to discover GATAG">
          <span>Discover GATAG</span>
          <ArrowDownRight size={16} aria-hidden="true" />
        </a>
      </section>

      <section className="signal-strip" aria-label="GATAG at a glance">
        <div className="container-xl shell signal-grid">
          <div className="signal-lead">A trusted bridge for</div>
          <div>Cross-border trade</div>
          <div>Investment & enterprise</div>
          <div>Institutional relationships</div>
          <div>Project delivery</div>
        </div>
      </section>

      <section className="section intro-section" id="intro">
        <div className="container-xl shell intro-grid">
          <Reveal className="intro-image-wrap">
            <div className="intro-image">
              <Image
                src="/images/gatag-flag.jpg"
                alt="GATAG's navy and gold desk flag and President's nameplate"
                fill
                sizes="(max-width: 760px) 100vw, 42vw"
                className="cover-image"
              />
            </div>
            <div className="image-note">
              <span>Based in the UAE</span>
              <strong>Built for a connected world</strong>
            </div>
          </Reveal>
          <Reveal className="intro-copy" delay={0.1} direction="right">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              A gateway for global business
            </div>
            <h2>
              Local insight.
              <br />
              <em>International</em> outlook.
            </h2>
            <p>
              Global AfriWorld Trade Advisory Group (GATAG) is a Dubai-based
              advisory firm helping businesses, investors and institutions
              navigate trade and investment opportunities across Africa and
              global markets.
            </p>
            <p>
              Our work combines practical commercial guidance with trusted
              relationships—so clients can approach each new market with
              greater clarity and confidence.
            </p>
            <div className="leader-note">
              <span className="leader-photo">
                <Image
                  src="/images/dr-dominic-portrait-user.png"
                  alt=""
                  fill
                  sizes="40px"
                  className="cover-image"
                />
              </span>
              <span>
                <strong>Dr. Dominic Oduro-Antwi</strong>
                <small>President, GATAG</small>
              </span>
              <Link href="/about" aria-label="Meet GATAG leadership">
                <MoveUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <Link href="/about" className="underlined-link">
              Discover our perspective <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="audience-section section">
        <div className="container-xl shell">
          <Reveal className="audience-heading">
            <div className="eyebrow"><span className="eyebrow-rule" /> Who we work with</div>
            <h2>One region. <em>Many ambitions.</em></h2>
            <p>
              GATAG works with organisations at different stages of the
              cross-border journey—from early market exploration to active
              project coordination.
            </p>
          </Reveal>
          <div className="audience-grid row g-4">
            {audiences.map((audience, index) => {
              const Icon = audience.icon;
              return (
                <Reveal key={audience.title} className="audience-card col-12 col-sm-6 col-lg-3" delay={index * 0.06}>
                  <span className="audience-icon"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
                  <h3>{audience.title}</h3>
                  <p>{audience.detail}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container-xl shell">
          <Reveal className="section-heading-row">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-rule" />
                What we do
              </div>
              <h2>One partner. <em>Many ways</em> forward.</h2>
            </div>
            <p>
              From market insight and trusted introductions to project
              coordination, we bring practical support to the decisions and
              relationships that move cross-border business forward.
            </p>
          </Reveal>
          <div className="service-grid row g-4">
            {services.map((service, index) => (
              <Reveal key={service.slug} className="service-grid-item col-12 col-md-6 col-lg-4" delay={Math.min(index * 0.045, 0.22)}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
          <div className="service-index-note">
            <span>Explore the full GATAG advisory scope</span>
            <Link href="/services" aria-label="Explore all services">
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="approach-section section">
        <div className="container-xl shell">
          <Reveal className="approach-heading">
            <div className="eyebrow"><span className="eyebrow-rule" /> How we work</div>
            <h2>From first conversation to <em>clear next steps.</em></h2>
            <p>
              Every engagement starts with your goals. We bring structure to
              the questions, context to the opportunity and focus to the work
              that follows.
            </p>
          </Reveal>
          <div className="approach-grid row g-4">
            {[
              {
                title: "Listen & understand",
                text: "We begin with your objectives, market context and the outcomes that matter to your organisation.",
              },
              {
                title: "Assess the opportunity",
                text: "We help clarify the landscape, stakeholders and practical considerations shaping your next move.",
              },
              {
                title: "Connect with purpose",
                text: "We coordinate relevant introductions and bring the right people into the conversation.",
              },
              {
                title: "Move work forward",
                text: "We support planning, project coordination and follow-through as your initiative develops.",
              },
            ].map((step) => (
              <Reveal className="approach-step col-12 col-sm-6 col-lg-3" key={step.title}>
                <div className="approach-step-inner">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <ArrowDownRight size={17} aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="watch-highlights-section section">
        <div className="container-xl shell watch-highlights-grid">
          <Reveal className="watch-highlights-copy">
            <div className="eyebrow"><span className="eyebrow-rule" /> Watch highlights</div>
            <h2>Trade brings <em>worlds together.</em></h2>
            <p>
              See GATAG&apos;s work connecting people, businesses and
              opportunities across Africa, the Middle East and global markets.
            </p>
          </Reveal>
          <Reveal delay={0.12} direction="right">
            <WatchHighlightsVideo />
          </Reveal>
        </div>
      </section>

      <PortfolioGallery preview />

      <section className="impact-section">
        <div className="container-xl shell impact-grid">
          <Reveal className="impact-copy">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-rule" />
              Why GATAG
            </div>
            <h2>
              Confidence to move
              <br />
              <em>across borders.</em>
            </h2>
            <p>
              International growth is built on more than a market opportunity.
              It takes sound preparation, trusted relationships and a partner
              who understands the terrain.
            </p>
            <Link href="/about" className="btn button button-outline-light">
              Why work with us <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal className="impact-points" delay={0.12} direction="right">
            <div className="impact-point">
              <span className="impact-icon"><Globe2 size={20} /></span>
              <div>
                <span className="impact-kicker">Perspective</span>
                <h3>A regional view, a global mindset</h3>
                <p>Connect African ambition with Gulf opportunity and beyond.</p>
              </div>
            </div>
            <div className="impact-point">
              <span className="impact-icon"><ShieldCheck size={20} /></span>
              <div>
                <span className="impact-kicker">Confidence</span>
                <h3>Considered, responsible guidance</h3>
                <p>Navigate stakeholders, local context and complex decisions.</p>
              </div>
            </div>
            <div className="impact-point">
              <span className="impact-icon"><Handshake size={20} /></span>
              <div>
                <span className="impact-kicker">Connection</span>
                <h3>Relationships that open doors</h3>
                <p>Build meaningful partnerships through trusted introductions.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="fact-strip" aria-label="GATAG at a glance">
        <div className="container-xl shell fact-grid">
          <div><strong>Integrated</strong><span>advisory scope</span></div>
          <div><strong>UAE</strong><span>strategic base</span></div>
          <div><strong>Africa ↔ Middle East</strong><span>regional focus</span></div>
          <div><strong>GATAC</strong><span>chamber affiliation</span></div>
        </div>
      </section>

      <section className="section partnership-section">
        <div className="container-xl shell partnership-card">
          <div className="partnership-emblem">
            <Image
              src="/images/gatac-affiliate.png"
              alt="GATAC — Global Africa Trade Advisory Chamber"
              width={200}
              height={186}
            />
          </div>
          <div className="partnership-copy">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              A wider trade community
            </div>
            <h2>Connected to a <em>greater network.</em></h2>
            <p>
              GATAG is affiliated with the Global-Africa Trade Advisory Chamber
              (GATAC), extending our commitment to dialogue, trade and
              investment partnerships.
            </p>
          </div>
          <Link href="/partnerships" className="btn button button-dark">
            Meet our partners <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="closing-section">
        <div className="container-xl shell closing-content">
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-rule" />
            Begin a conversation
          </div>
          <h2>
            Good partnerships
            <br />
            <em>start with a conversation.</em>
          </h2>
          <p>Tell us where you want to go. We&apos;ll help you find a way forward.</p>
          <Link href="/contact" className="btn button button-gold">
            Schedule a consultation <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <span className="closing-mark" aria-hidden="true"><MapPin size={19} /></span>
        </div>
      </section>
    </main>
  );
}
