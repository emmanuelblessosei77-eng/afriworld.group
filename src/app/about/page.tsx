import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Eye, Globe2, Handshake, Target } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "About GATAG | Global AfriWorld Trade Advisory Group",
  description:
    "Learn about GATAG's mission, Dubai hub advantage and leadership in cross-border trade and investment advisory.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container-xl shell page-hero-inner">
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-rule" /> About GATAG
          </div>
          <h1>
            A clear view of
            <br />
            <em>what&apos;s possible.</em>
          </h1>
          <p>
            We help people and organisations build the understanding,
            relationships and confidence to move business across borders.
          </p>
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>About</div>
        </div>
      </section>

      <section className="section about-story-section">
        <div className="container-xl shell about-story-grid">
          <Reveal className="about-story-copy">
            <div className="eyebrow"><span className="eyebrow-rule" /> Who we are</div>
            <h2>Trade has the power to <em>bring worlds closer.</em></h2>
            <p>
              Global AfriWorld Trade Advisory Group (GATAG) is a trade,
              investment and business advisory firm with a strategic presence
              in Dubai, United Arab Emirates. We work with businesses,
              investors and institutions seeking to build sound commercial
              relationships across Africa, the Middle East and international
              markets.
            </p>
            <p>
              Our role is to make the journey more navigable: helping clients
              understand opportunities, coordinate key stakeholders and move
              from a promising conversation to a considered next step.
            </p>
            <Link href="/services" className="underlined-link">
              Explore our advisory services <ArrowUpRight size={15} />
            </Link>
          </Reveal>
          <Reveal className="about-story-visual" delay={0.12} direction="right">
            <Image
              src="/images/gatag-notebook.jpg"
              alt="GATAG's navy and gold business notebook and pen set"
              fill
              sizes="(max-width: 760px) 100vw, 45vw"
              className="cover-image"
            />
            <div className="story-caption">
              <span>Dubai, United Arab Emirates</span>
              <strong>A meeting point for global ambition</strong>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="values-section">
        <div className="container-xl shell">
          <div className="values-heading">
            <div className="eyebrow"><span className="eyebrow-rule" /> Our direction</div>
            <h2>Purpose with a <em>global perspective.</em></h2>
          </div>
          <div className="values-grid">
            <Reveal className="value-card">
              <span className="value-icon"><Target size={23} strokeWidth={1.5} /></span>
              <span className="value-kicker">Mission</span>
              <h3>Make trade more accessible.</h3>
              <p>
                To connect businesses and institutions with the insight,
                relationships and support to pursue sustainable trade and
                investment opportunities.
              </p>
            </Reveal>
            <Reveal className="value-card" delay={0.08}>
              <span className="value-icon"><Eye size={23} strokeWidth={1.5} /></span>
              <span className="value-kicker">Vision</span>
              <h3>A more connected world.</h3>
              <p>
                A future where thoughtful partnerships help create lasting
                economic connections between Africa, the Middle East and the
                global community.
              </p>
            </Reveal>
            <Reveal className="value-card" delay={0.16}>
              <span className="value-icon"><Compass size={23} strokeWidth={1.5} /></span>
              <span className="value-kicker">Approach</span>
              <h3>Practical. People-first. Principled.</h3>
              <p>
                We listen carefully, work with local context and focus on
                clear, responsible steps that serve each client&apos;s goals.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section values-context-section">
        <div className="container-xl shell">
          <div className="values-context-grid">
            <div>
              <div className="eyebrow"><span className="eyebrow-rule" /> Our principles</div>
              <h2>Relationships first.<br /><em>Progress with purpose.</em></h2>
              <p>
                Cross-border business depends on trust and local understanding.
                We approach every engagement with care for the people,
                institutions and long-term relationships behind each
                opportunity.
              </p>
            </div>
            <div className="principle-list">
              <div><span><Handshake size={20} /></span><p><strong>Build trust.</strong> Invest in meaningful relationships and clear communication.</p></div>
              <div><span><Globe2 size={20} /></span><p><strong>Respect context.</strong> Consider the markets, cultures and institutions shaping each brief.</p></div>
              <div><span><Target size={20} /></span><p><strong>Focus on progress.</strong> Turn broad ambitions into considered, practical next steps.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section hub-section">
        <div className="container-xl shell hub-grid">
          <div className="hub-graphic" aria-hidden="true">
            <div className="hub-orbit orbit-one" />
            <div className="hub-orbit orbit-two" />
            <span className="hub-center">DXB</span>
            <span className="hub-label hub-label-africa">AFRICA</span>
            <span className="hub-label hub-label-gulf">GULF</span>
            <span className="hub-label hub-label-world">GLOBAL</span>
          </div>
          <Reveal className="hub-copy" direction="right">
            <div className="eyebrow"><span className="eyebrow-rule" /> Strategic presence</div>
            <h2>Dubai: a natural <em>meeting point.</em></h2>
            <p>
              Positioned at the crossroads of major trade routes, Dubai offers
              a practical base for connecting regional markets, international
              capital and business communities. Our presence here gives clients
              a grounded point of entry for conversations that span continents.
            </p>
            <ul className="check-list">
              <li>Access to an internationally connected business environment</li>
              <li>A bridge between African and Middle Eastern opportunities</li>
              <li>A regional base for meetings, introductions and coordination</li>
            </ul>
            <Link href="/contact" className="btn button button-dark">
              Connect with our team <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="leadership-section">
        <div className="container-xl shell">
          <div className="leadership-heading">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> Leadership</div>
            <h2>People behind <em>the purpose.</em></h2>
            <p>Meet the executive team guiding GATAG&apos;s regional trade and advisory work.</p>
          </div>
          <div className="leadership-grid">
            <article className="leadership-card">
              <div className="leadership-portrait">
                <Image
                  src="/images/dr-dominic-portrait-user.png"
                  alt="Dr. Dominic Oduro-Antwi, President of GATAG"
                  fill
                  sizes="(max-width: 760px) 40vw, 200px"
                  className="cover-image"
                />
              </div>
              <div className="leadership-copy">
                <span className="leadership-role">President</span>
                <h3>Dr. Dominic <em>Oduro-Antwi</em></h3>
                <p>
                  Dr. Oduro-Antwi leads GATAG&apos;s work to foster stronger
                  commercial connections and practical partnerships between
                  African, Middle Eastern and international business
                  communities.
                </p>
                <Link href="/contact" className="text-link text-link-light">
                  Contact the President <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
            <article className="leadership-card">
              <div className="leadership-portrait">
                <Image
                  src="/images/amina-portrait-user.png"
                  alt="Dr. Amina, Chief Operating Officer of GATAG"
                  fill
                  sizes="(max-width: 760px) 40vw, 200px"
                  className="cover-image"
                />
              </div>
              <div className="leadership-copy">
                <span className="leadership-role">Chief Operating Officer</span>
                <h3>Dr. Amina</h3>
                <p>
                  Dr. Amina leads GATAG&apos;s business operations and the
                  coordination that helps clients and partners move from
                  conversation to action.
                </p>
                <Link href="/contact" className="text-link text-link-light">
                  Contact Dr. Amina <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
