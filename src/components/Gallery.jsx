import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Reveal from "./Reveal.jsx";
import seafood from "../assets/gallery/seafood.jpg";
import croaker from "../assets/gallery/croaker.jpg";
import trout from "../assets/gallery/trout.jpg";
import catfish from "../assets/gallery/catfish.jpg";
import smokedFish from "../assets/gallery/smoked-fish.jpg";

const SLIDES = [
  { src: seafood, caption: "Seafood platter, prepped fresh" },
  { src: croaker, caption: "Grilled croaker" },
  { src: trout, caption: "Whole rainbow trout" },
  { src: catfish, caption: "Pan-seared catfish" },
  { src: smokedFish, caption: "Smoked catch of the day" },
];

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const goNext = () => setIndex((i) => (i + 1) % SLIDES.length);
  const goPrev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (lightboxOpen) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setTimeout(goNext, 3000);
    return () => clearTimeout(timer);
  }, [index, lightboxOpen]);

  return (
    <section className="section gallery-section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow eyebrow-dark">The Catch</span>
          <h2>Fresh from the ocean, every day</h2>
        </Reveal>

        <div className="gallery-frame">
          {SLIDES.map((slide, i) => (
            <div
              key={slide.src}
              className={`gallery-slide ${i === index ? "gallery-slide-active" : ""}`}
              aria-hidden={i !== index}
              onClick={() => setLightboxOpen(true)}
            >
              <img src={slide.src} alt={slide.caption} />
              <span className="gallery-caption">{slide.caption}</span>
            </div>
          ))}

          <button
            type="button"
            className="gallery-nav gallery-nav-prev"
            aria-label="Previous photo"
            onClick={goPrev}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="gallery-nav gallery-nav-next"
            aria-label="Next photo"
            onClick={goNext}
          >
            <ChevronRight size={20} />
          </button>

          <div className="gallery-dots">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                className={`gallery-dot ${i === index ? "gallery-dot-active" : ""}`}
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div className="lightbox-overlay" onClick={() => setLightboxOpen(false)}>
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close"
            onClick={() => setLightboxOpen(false)}
          >
            <X size={24} />
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-nav-prev"
            aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
          >
            <ChevronLeft size={26} />
          </button>

          <img
            src={SLIDES[index].src}
            alt={SLIDES[index].caption}
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            className="lightbox-nav lightbox-nav-next"
            aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
          >
            <ChevronRight size={26} />
          </button>

          <span className="lightbox-caption">{SLIDES[index].caption}</span>
        </div>
      )}
    </section>
  );
}
