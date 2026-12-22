"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: string;
  detail: string;
  objectPosition?: string;
};

const galleryItems: GalleryItem[] = [
  {
    src: "/images/trade-port-sunset.png",
    alt: "Container ships and cranes at a major trade port at sunset",
    title: "Trade routes in motion",
    category: "Trade & logistics",
    detail: "Global shipping connects businesses and markets",
  },
  {
    src: "/images/cargo-terminal.png",
    alt: "Cargo containers and cranes in an international port terminal",
    title: "Moving goods between markets",
    category: "Trade & logistics",
    detail: "Trade infrastructure links supply and opportunity",
  },
  {
    src: "/images/global-business-district.png",
    alt: "A major international business district at twilight",
    title: "A connected business world",
    category: "Global markets",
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
    category: "Business connections",
    detail: "Trusted connections keep cross-border trade moving",
  },
  {
    src: "/images/dr-dominic-portrait-user.png",
    alt: "Portrait of GATAG President Dr. Dominic Oduro-Antwi",
    title: "Leadership",
    category: "Leadership",
    detail: "Dr. Dominic Oduro-Antwi · President",
    objectPosition: "center 15%",
  },
  {
    src: "/images/amina-portrait-user.png",
    alt: "Portrait of Dr. Amina, Chief Operating Officer of GATAG",
    title: "Dr. Amina",
    category: "Leadership",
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
  "Leadership",
  "Business presence",
  "Business connections",
  "Trade & logistics",
  "Global markets",
  "Brand identity",
  "Business materials",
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
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);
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
                layout
                initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                transition={{ duration: reduceMotion ? 0 : 0.28 }}
                onClick={() => setSelected(item)}
                aria-label={`View image: ${item.title}`}
              >
                <span className="gallery-image">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
                    style={{ objectPosition: item.objectPosition ?? "center" }}
                  />
                  <span className="gallery-open"><ArrowUpRight size={18} aria-hidden="true" /></span>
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
                <Image src={selected.src} alt={selected.alt} fill sizes="90vw" />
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
