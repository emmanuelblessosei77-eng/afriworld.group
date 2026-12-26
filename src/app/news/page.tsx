import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "News & Publications | GATAG",
  description: "News and publications relating to GATAG, Ghana-India trade and international economic engagement.",
};

export default function NewsPage() {
  return (
    <main>
      <section className="page-hero page-hero-news">
        <div className="container-xl shell page-hero-inner">
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-rule" /> News & Publications
          </div>
          <h1>
            Trade news,
            <br />
            <em>global perspectives.</em>
          </h1>
          <p>
            Publications and news coverage highlighting GATAG&apos;s work,
            partnerships and international trade engagement.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link><span>/</span>News
          </div>
        </div>
      </section>

      <section className="section news-section">
        <div className="container-xl shell">
          <div className="news-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-rule" /> Latest publication</div>
              <h2>Ghana-India <em>trade news.</em></h2>
            </div>
          </div>

          <article className="news-feature-card">
            <div className="news-feature-image">
              <Image
                src="/news/ghana-india-trade-publication.jpeg"
                alt="News publication about GATAC and Prime Minister Narendra Modi&apos;s visit to Ghana"
                fill
                sizes="(max-width: 760px) 100vw, 44vw"
              />
            </div>
            <div className="news-feature-copy">
              <span className="news-category">Business & Economy</span>
              <h3>GATAC Welcomes India&apos;s Prime Minister to Ghana: A New Chapter in Ghana–India Relations</h3>
              <p>
                Highlights from the historic visit of India&apos;s Prime Minister,
                Narendra Modi, to Ghana. The visit reflects the strengthening
                diplomatic and economic relationship between Ghana and India,
                creating opportunities for deeper cooperation in trade,
                investment, technology and bilateral partnerships.
              </p>
              <div className="news-meta">
                <span>Joseph Yowah</span>
                <time dateTime="2025-07-04">July 4, 2025</time>
              </div>
              <a
                className="underlined-link"
                href="https://www.thehighstreetjournal.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the publication <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          <div className="news-videos-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-rule" /> Latest news</div>
              <h2>International dialogue <em>on screen.</em></h2>
            </div>
          </div>
          <div className="news-video-grid">
            <article className="news-video-card">
              <div className="news-video-wrap">
                <video
                  src="/media/business-safari-04.mp4"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Business Safari event video"
                />
              </div>
              <div className="news-video-caption">
                <span>Media Coverage</span>
                <strong>GATAC President Featured on BBC World Service Podcast as India–Africa Trade Reaches $100 Billion</strong>
                <p>
                  The President of the Global Africa Trade Advisory Chamber
                  (GATAC) features in a BBC World Service podcast discussing
                  the growing trade relationship between India and Africa,
                  highlighting the $100 billion trade milestone, emerging
                  investment opportunities and the importance of strengthening
                  economic cooperation between the two regions.
                </p>
              </div>
            </article>
            <article className="news-video-card">
              <div className="news-video-wrap">
                <video
                  src="/media/business-safari-05.mp4"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Indian Prime Minister's visit to Ghana"
                />
              </div>
              <div className="news-video-caption">
                <span>Indian Prime Minister&apos;s visit to Ghana</span>
                <strong>GATAC Welcomes India&apos;s Prime Minister to Ghana: A New Chapter in Ghana–India Relations</strong>
                <p>
                  Highlights from the historic visit of India&apos;s Prime Minister,
                  Narendra Modi, to Ghana. The visit reflects the strengthening
                  diplomatic and economic relationship between Ghana and India,
                  creating opportunities for deeper cooperation in trade,
                  investment, technology and bilateral partnerships.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
