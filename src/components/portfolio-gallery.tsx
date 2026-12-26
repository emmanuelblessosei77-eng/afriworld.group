"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: string;
  detail: string;
  type?: "image" | "video";
  objectPosition?: string;
};

const galleryItems: GalleryItem[] = [
  {
    src: "/events/event-01.jpeg",
    alt: "Official diplomatic meeting",
    title: "Diplomatic meeting",
    category: "Diplomatic Engagements",
    detail: "Official engagement with international representatives",
  },
  {
    src: "/events/event-02.jpeg",
    alt: "International dignitary engagement",
    title: "Dignitary engagement",
    category: "Diplomatic Engagements",
    detail: "Senior leaders in a formal diplomatic setting",
  },
  {
    src: "/events/event-03.jpeg",
    alt: "Leadership diplomatic engagement",
    title: "Leadership engagement",
    category: "Diplomatic Engagements",
    detail: "International dialogue focused on cooperation and trade",
  },
  {
    src: "/events/event-04.jpeg",
    alt: "Official international meeting",
    title: "International meeting",
    category: "Diplomatic Engagements",
    detail: "Cross-border institutional and diplomatic engagement",
  },
  {
    src: "/events/event-05.jpg",
    alt: "Business partnership recognition",
    title: "Diplomatic recognition",
    category: "Diplomatic Engagements",
    detail: "Formal recognition of an international partnership",
  },
  {
    src: "/events/event-06.jpg",
    alt: "Official delegation meeting",
    title: "Official delegation",
    category: "Diplomatic Engagements",
    detail: "Delegation exchange and international networking",
  },
  {
    src: "/events/event-07.jpg",
    alt: "Business dinner",
    title: "Business dinner",
    category: "Business Events",
    detail: "Professional dinner with business and diplomatic guests",
  },
  {
    src: "/events/event-08.jpg",
    alt: "Corporate networking event",
    title: "Corporate networking",
    category: "Business Events",
    detail: "Executives and partners in a networking setting",
  },
  {
    src: "/events/event-09.jpg",
    alt: "Executive gathering",
    title: "Executive gathering",
    category: "Business Events",
    detail: "Regional and international leaders at a formal gathering",
  },
  {
    src: "/events/event-10.jpg",
    alt: "High-level business discussion",
    title: "High-level business discussion",
    category: "Business Events",
    detail: "Partners discussing international opportunities",
  },
  {
    src: "/events/event-11.jpg",
    alt: "Strategic business meeting",
    title: "Strategic meeting",
    category: "Business Events",
    detail: "Trade and investment stakeholders in discussion",
  },
  {
    src: "/events/event-12.jpg",
    alt: "International delegation exchange",
    title: "Delegation exchange",
    category: "Business Events",
    detail: "Senior representatives at an official international gathering",
  },
  {
    src: "/events/event-13.jpg",
    alt: "Trade and investment dialogue",
    title: "Trade and investment dialogue",
    category: "Business Events",
    detail: "Leadership representatives exploring collaboration",
  },
  {
    src: "/events/event-14.jpg",
    alt: "International business meeting",
    title: "International business meeting",
    category: "Business Events",
    detail: "Formal meeting introducing opportunities and partners",
  },
  {
    src: "/events/event-15.jpg",
    alt: "Business Safari reception",
    title: "Business Safari reception",
    category: "Business Events",
    detail: "International guests at a formal networking reception",
  },
  {
    src: "/events/event-16.jpg",
    alt: "Official reception",
    title: "Official reception",
    category: "Business Events",
    detail: "Professional gathering with senior regional stakeholders",
  },
  {
    src: "/team/management-team-01.jpeg",
    alt: "GATAC management team and leadership",
    title: "GATAC management team",
    category: "Management Team",
    detail: "President, vice presidents, ambassadors and executive leadership",
  },
  {
    src: "/team/management-team-02.jpeg",
    alt: "GATAC executive team",
    title: "Executive team",
    category: "Management Team",
    detail: "International and regional members of the executive team",
  },
  {
    src: "/team/management-team-03.jpeg",
    alt: "GATAC management and executive team",
    title: "Management team",
    category: "Management Team",
    detail: "Executive and regional leadership team",
  },
  {
    src: "/media/business-safari-whatsapp.mp4",
    alt: "Business Safari highlights video",
    title: "Business Safari highlights",
    category: "Business Safari",
    detail: "Highlights of the Business Safari",
    type: "video",
  },
  {
    src: "/media/cocktail-networking.jpg",
    alt: "Business Safari networking guests",
    title: "Business Safari networking",
    category: "Business Safari",
    detail: "Executives and partners in a professional networking setting",
  },
  {
    src: "/media/business-event-01.mp4",
    alt: "GATAG business event video",
    title: "Business Safari event highlights",
    category: "Business Safari",
    detail: "International Business Safari engagement footage",
    type: "video",
  },
  {
    src: "/media/business-event-02.mp4",
    alt: "GATAG business event video",
    title: "Business Safari in motion",
    category: "Business Safari",
    detail: "Business Safari networking event highlights",
    type: "video",
  },
  {
    src: "/media/business-event-03.mp4",
    alt: "GATAG partnership event video",
    title: "Business Safari partnership highlights",
    category: "Business Safari",
    detail: "Supplied Business Safari partnership footage",
    type: "video",
  },
  {
    src: "/images/editorial-executives.jpg",
    alt: "Business executives meeting in a professional international office",
    title: "African & international executives",
    category: "Executive network",
    detail: "Leadership dialogue across regional and global markets",
  },
  {
    src: "/images/editorial-investment.jpg",
    alt: "Modern international financial district representing investment opportunity",
    title: "Investment opportunities",
    category: "International Partnerships",
    detail: "Commercial opportunities viewed through a global lens",
  },
  {
    src: "/images/editorial-conference.jpg",
    alt: "International business conference audience in a professional venue",
    title: "International business dialogue",
    category: "International Partnerships",
    detail: "Conferences create access to ideas, institutions and partners",
  },
  {
    src: "/images/editorial-consultation.jpg",
    alt: "Trade advisers conducting a professional consultation",
    title: "Trade advisory consultations",
    category: "Business presence",
    detail: "Considered advice for decisions that cross borders",
  },
  {
    src: "/images/editorial-women-agriculture.jpg",
    alt: "Woman entrepreneur working in a modern agricultural field",
    title: "Women in agricultural enterprise",
    category: "Charity and Social Impact",
    detail: "Supporting women-led enterprise across agricultural value chains",
  },
  {
    src: "/images/editorial-networking.jpg",
    alt: "Corporate delegates networking at a business event",
    title: "Corporate networking",
    category: "Business connections",
    detail: "Meaningful introductions turn exchange into opportunity",
  },
  {
    src: "/images/editorial-partnership.jpg",
    alt: "International business partners completing a professional agreement",
    title: "International partnerships",
    category: "International Partnerships",
    detail: "Building trust for durable cross-border cooperation",
  },
  {
    src: "/images/trade-port-sunset.png",
    alt: "Container ships and cranes at a major trade port at sunset",
    title: "Trade routes in motion",
    category: "International Partnerships",
    detail: "Global shipping connects businesses and markets",
  },
  {
    src: "/images/cargo-terminal.png",
    alt: "Cargo containers and cranes in an international port terminal",
    title: "Moving goods between markets",
    category: "International Partnerships",
    detail: "Trade infrastructure links supply and opportunity",
  },
  {
    src: "/images/global-business-district.png",
    alt: "A major international business district at twilight",
    title: "A connected business world",
    category: "International Partnerships",
    detail: "Connecting regional expertise with global ambition",
  },
  {
    src: "/images/gatag-reception.jpg",
    alt: "The GATAG Dubai reception with its navy and gold business identity",
    title: "A meeting point in Dubai",
    category: "Business presence",
    detail: "A professional base for regional and global business conversations",
  },
  {
    src: "/images/cargo-terminal.png",
    alt: "Cargo ships and cranes coordinating international trade",
    title: "Partnerships in motion",
    category: "International Partnerships",
    detail: "Trusted connections keep cross-border trade moving",
  },
  {
    src: "/images/dr-dominic-portrait-user.png",
    alt: "Portrait of GATAG President Dr. Dominic Oduro-Antwi",
    title: "Dr. Dominic Oduro-Antwi",
    category: "Management Team",
    detail: "President",
    objectPosition: "center 15%",
  },
  {
    src: "/images/amina-konate-portrait.jpg",
    alt: "Portrait of Dr. Amina Konate, Chief Operating Officer of GATAG",
    title: "Dr. Amina Konate",
    category: "Management Team",
    detail: "Chief Operating Officer",
  },
  {
    src: "/images/gatag-flag.jpg",
    alt: "Navy and gold GATAG desk flag and President's nameplate",
    title: "A distinct presence",
    category: "Leadership",
    detail: "A clear identity for every conversation",
  },
  {
    src: "/images/gatag-identity.jpg",
    alt: "GATAG staff identification badge and branded lanyard",
    title: "People behind the work",
    category: "Brand identity",
    detail: "Professional identity, built around connection",
  },
  {
    src: "/images/gatag-notebook.jpg",
    alt: "GATAG branded notebook and pen presentation set",
    title: "Ideas into action",
    category: "Business materials",
    detail: "Thoughtful details for every engagement",
  },
  {
    src: "/images/gatag-apparel.jpg",
    alt: "Navy GATAG branded polo shirt and cap",
    title: "One connected team",
    category: "Brand identity",
    detail: "A cohesive presence across every touchpoint",
  },
  {
    src: "/images/gatag-seal.jpg",
    alt: "GATAG circular Africa globe seal and branded stamp",
    title: "A mark of purpose",
    category: "Brand identity",
    detail: "Connecting the world through trade and investment",
  },
  {
    src: "/images/gatag-gifts.jpg",
    alt: "Navy and gold GATAG branded presentation bag",
    title: "Built for lasting partnerships",
    category: "Business materials",
    detail: "Branded details that carry the GATAG identity",
  },
];

const filters = [
  "All",
  "Diplomatic Engagements",
  "Business Events",
  "Business Safari",
  "Management Team",
  "International Partnerships",
  "Charity and Social Impact",
];

export function PortfolioGallery({ preview = false }: { preview?: boolean }) {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelected(null);
      } else if (event.key === "Tab") {
        const focusableItems = document.querySelectorAll<HTMLElement>(
          ".gallery-lightbox button:not([disabled]), .gallery-lightbox video[controls], .gallery-lightbox a[href]",
        );
        const firstItem = focusableItems[0];
        const lastItem = focusableItems[focusableItems.length - 1];

        if (event.shiftKey && document.activeElement === firstItem) {
          event.preventDefault();
          lastItem?.focus();
        } else if (!event.shiftKey && document.activeElement === lastItem) {
          event.preventDefault();
          firstItem?.focus();
        }
      }
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [selected]);

  const visibleItems =
    filter === "All"
      ? [...galleryItems].sort((a, b) => {
          const rank = (item: GalleryItem) => {
            if (item.detail === "President") return 0;
            if (item.detail === "Chief Operating Officer") return 1;
            return 2;
          };

          return rank(a) - rank(b);
        })
      : galleryItems
          .filter((item) => item.category === filter)
          .sort((a, b) => {
            if (filter !== "Management Team") return 0;

            const rank = (item: GalleryItem) => {
              if (item.detail === "President") return 0;
              if (item.detail === "Chief Operating Officer") return 1;
              return 2;
            };

            return rank(a) - rank(b);
          });
  const displayedItems = preview ? visibleItems.slice(0, 4) : visibleItems;

  return (
    <section className="gallery-section section">
      <div className="container-xl shell">
        <div className="gallery-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-rule" /> Trade, people & the GATAG story</div>
            <h2>
              {preview
                ? <>People, purpose <em>and presence.</em></>
                : <>Explore the <em>GATAG story.</em></>}
            </h2>
          </div>
          <p>
            Discover the people and partnerships behind GATAG, and watch how
            we connect business opportunities across Africa, the Middle East
            and global markets.
          </p>
        </div>

        <div className="media-category-cards" aria-label="Media categories">
          {[
            {
              filter: "Diplomatic Engagements",
              title: "Diplomatic Engagements",
              detail: "Official meetings, dignitary visits and international dialogue.",
            },
            {
              filter: "Business Events",
              title: "Business Events",
              detail: "Business dinners, networking, receptions and strategic meetings.",
            },
            {
              filter: "Business Safari",
              title: "Business Safari",
              detail: "Business Safari photographs and direct event video coverage.",
            },
          ].map((category) => (
            <button
              type="button"
              key={category.filter}
              className={filter === category.filter ? "media-category-card media-category-card-active" : "media-category-card"}
              aria-pressed={filter === category.filter}
              onClick={() => setFilter(category.filter)}
            >
              <span>{category.title}</span>
              <strong>{category.detail}</strong>
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="gallery-filters" aria-label="Filter GATAG gallery">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "gallery-filter gallery-filter-active" : "gallery-filter"}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="gallery-grid row g-4">
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item) => (
              <motion.button
                key={`${item.src}-${item.title}`}
                type="button"
                className="gallery-item col-12 col-sm-6 col-lg-4"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.28 }}
                onClick={() => setSelected(item)}
                aria-label={`View ${item.type === "video" ? "video" : "image"}: ${item.title}`}
              >
                <span className="gallery-image">
                  {item.type === "video" ? (
                    <>
                      <video src={item.src} preload="metadata" playsInline />
                      <span className="gallery-open gallery-video-open"><Play size={20} fill="currentColor" /></span>
                    </>
                  ) : (
                    <>
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
                        style={{ objectPosition: item.objectPosition ?? "center" }}
                      />
                      <span className="gallery-open"><ArrowUpRight size={18} aria-hidden="true" /></span>
                    </>
                  )}
                </span>
                <span className="gallery-caption">
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                  <small>{item.detail}</small>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
        {preview && (
          <div className="gallery-more">
            <Link href="/gallery" className="btn button button-dark">
              Explore the full gallery <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
          >
            <button
              ref={closeButtonRef}
              className="gallery-close"
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image"
            >
              <X size={23} />
            </button>
            <div className="gallery-lightbox-inner">
              <div className="gallery-lightbox-image">
                {selected.type === "video" ? (
                  <video src={selected.src} controls autoPlay playsInline />
                ) : (
                  <Image src={selected.src} alt={selected.alt} fill sizes="90vw" />
                )}
              </div>
              <div className="gallery-lightbox-caption">
                <span>{selected.category}</span>
                <strong>{selected.title}</strong>
                <p>{selected.detail}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
