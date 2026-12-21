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
      <PortfolioGallery />
    </main>
  );
}
