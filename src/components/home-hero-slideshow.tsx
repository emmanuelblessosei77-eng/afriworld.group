"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/trade-port-sunset.png",
    alt: "Container ships and cranes at a major trade port at sunset",
    title: "Trade routes. New possibilities.",
  },
  {
    src: "/images/global-business-district.png",
    alt: "A global financial district at twilight",
    title: "A global outlook, grounded in local knowledge.",
  },
  {
    src: "/images/cargo-terminal.png",
    alt: "Cargo containers being moved between ships and a busy terminal",
    title: "Connecting markets through trade.",
  },
];

export function HomeHeroSlideshow() {
  const reduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const safeActiveSlide =
    Number.isInteger(activeSlide) && activeSlide >= 0 && activeSlide < slides.length
      ? activeSlide
      : 0;
  const slide = slides[safeActiveSlide];

  return (
    <div className="hero-slideshow" aria-label="GATAG trade and business imagery">
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.src}
          className="hero-slide"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            preload={activeSlide === 0}
            sizes="100vw"
            className="hero-slide-image"
          />
          <div className="hero-slide-shade" />
          <p className="hero-slide-caption">{slide.title}</p>
        </motion.div>
      </AnimatePresence>
      <div className="hero-slide-controls" aria-label="Choose a feature image">
        {slides.map((item, index) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Show image: ${item.title}`}
            aria-pressed={activeSlide === index}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
