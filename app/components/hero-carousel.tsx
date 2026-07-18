"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { articles } from "../data";

const slides = [
  {
    article: articles[0],
    kicker: "The launch review",
    headline: "Does It Sustain?",
    subheadline: "Inside the Sandabado Sessions",
    action: "Read the review",
    visual: "sandabado",
  },
  {
    article: articles[1],
    kicker: "The technical dossier",
    headline: "528 Hz",
    subheadline: "Evidence, Myth, and the Space Between",
    action: "Explore the dossier",
    visual: "wave",
  },
  {
    article: articles[2],
    kicker: "The long-form interview",
    headline: "The Conductor Speaks",
    subheadline: "Jesse Gawlik on the Living Earth",
    action: "Read the interview",
    visual: "transmission",
  },
] as const;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const slide = slides[activeIndex];

  const move = useCallback((direction: number, pause = false) => {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
    if (pause) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused || interacting || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => move(1), 9000);
    return () => window.clearInterval(timer);
  }, [interacting, move, paused]);

  const selectSlide = (index: number) => {
    setActiveIndex(index);
    setPaused(true);
  };

  return (
    <section
      className="launch-hero"
      id="lead-review"
      aria-roledescription="carousel"
      aria-label="Current issue highlights"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1, true);
        if (event.key === "ArrowRight") move(1, true);
      }}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={() => setInteracting(false)}
    >
      <div className="launch-hero-image" data-visual={slide.visual} key={`visual-${slide.article.slug}`} aria-hidden="true" />
      <div className="launch-hero-shade" aria-hidden="true" />
      <div className="shell launch-hero-inner">
        <div className="launch-hero-index">
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <strong>{slide.article.column}</strong>
          <em>Issue 001 · July 2026</em>
        </div>
        <article className="launch-hero-story" key={slide.article.slug} aria-live={paused ? "polite" : "off"}>
          <div className="article-meta">
            <span>{slide.article.column}</span>
            <span>{slide.article.statusLabel}</span>
            <span>By {slide.article.author} · {slide.article.read}</span>
          </div>
          <p className="launch-hero-kicker">{slide.kicker}</p>
          <h1>{slide.headline}<span>{slide.subheadline}</span></h1>
          <p className="standfirst">{slide.article.excerpt}</p>
          <div className="launch-hero-actions">
            <Link className="button button-solid" href={slide.article.href}>{slide.action}<span aria-hidden="true">→</span></Link>
            <span><small>Editorial status</small>{slide.article.statusLabel}</span>
          </div>
        </article>
        <div className="hero-carousel-controls">
          <span className="hero-carousel-count"><strong>{String(activeIndex + 1).padStart(2, "0")}</strong> / {String(slides.length).padStart(2, "0")}</span>
          <div className="hero-carousel-tabs" aria-label="Choose a highlight">
            {slides.map((item, index) => (
              <button type="button" aria-label={`Show ${item.headline}`} aria-current={index === activeIndex ? "true" : undefined} onClick={() => selectSlide(index)} key={item.article.slug}>
                <span>{item.article.column}</span>
              </button>
            ))}
          </div>
          <div className="hero-carousel-actions">
            <button type="button" aria-label="Previous highlight" onClick={() => move(-1, true)}>←</button>
            <button type="button" aria-label={paused ? "Play carousel" : "Pause carousel"} onClick={() => setPaused((current) => !current)}>{paused ? "Play" : "Pause"}</button>
            <button type="button" aria-label="Next highlight" onClick={() => move(1, true)}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
