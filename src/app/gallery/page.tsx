import Link from "next/link";
import { PortfolioGallery } from "@/components/portfolio-gallery";

export const metadata = {
  title: "Gallery | GATAG People, Business & Brand",
  description:
    "Explore the people, business presence and brand identity behind Global AfriWorld Trade Advisory Group.",
};

export default function GalleryPage() {
  return (
    <main>
      <section className="page-hero page-hero-gallery">
        <div className="container-xl shell page-hero-inner">
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-rule" /> The GATAG story
          </div>
          <h1>
            People, purpose
            <br />
            <em>and presence.</em>
          </h1>
          <p>
            Meet the team, explore our Dubai presence and see the details that
            shape how GATAG connects business across markets.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link><span>/</span>Gallery
          </div>
        </div>
      </section>
      <section className="gallery-context-section section">
        <div className="container-xl shell gallery-context-grid">
          <div>
            <div className="eyebrow"><span className="eyebrow-rule" /> Diplomacy & Global Relations</div>
            <h2>Diplomatic engagements <em>& business events.</em></h2>
          </div>
          <p>
            GATAG and GATAC engage leaders, institutions and business
            representatives through official meetings, international visits,
            trade dialogue and professional networking. These engagements
            strengthen partnerships, encourage investment and support practical
            cooperation across Africa and global markets.
          </p>
        </div>
      </section>
      <section className="cocktail-events-section section">
        <div className="container-xl shell cocktail-events-grid">
          <div className="cocktail-events-copy">
            <div className="eyebrow"><span className="eyebrow-rule" /> Business Safari</div>
            <h2>Business <em>Safari.</em></h2>
            <p>
              Business Safari brings people, businesses and opportunities
              together across borders.
            </p>
            <p>
              Through executive networking, dignitary engagement and practical
              introductions, the programme creates lasting connections between
              Africa, the Middle East and global markets.
            </p>
          </div>
          <div className="cocktail-events-media">
            <video
              className="cocktail-event-video"
              src="/media/business-safari-whatsapp.mp4"
              controls
              playsInline
              preload="metadata"
              aria-label="Highlights of the Business Safari"
            />
          </div>
        </div>
      </section>
      <PortfolioGallery />
    </main>
  );
}
