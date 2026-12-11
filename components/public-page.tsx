"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { getFirebaseServices } from "@/lib/firebase";
import {
  getDefaultContent,
  mergePageContent,
  type PageContent,
  type PageSlug
} from "@/lib/content";

type SiteAssets = {
  logo?: string;
  parish?: string;
  hero1?: string;
  hero2?: string;
  hero3?: string;
  hero4?: string;
  hero5?: string;
  hero6?: string;
  hero7?: string;
  hero8?: string;
  hero9?: string;
  hero10?: string;
};

export function PublicPage({ slug }: { slug: PageSlug }) {
  const defaults = useMemo(() => getDefaultContent(slug), [slug]);
  const [content, setContent] = useState<PageContent>(defaults);
  const [assets, setAssets] = useState<SiteAssets>({});
  const [error, setError] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const services = getFirebaseServices();
    if (!services) {
      queueMicrotask(() => setError("Firebase configuration is missing. Add the NEXT_PUBLIC_FIREBASE_* values to enable Firestore content."));
      return;
    }
    const { db } = services;
    const unsubscribeContent = onSnapshot(
      doc(db, "siteContent", slug),
      (snapshot) => {
        setContent(mergePageContent(defaults, snapshot.data() as Partial<PageContent> | undefined));
        setError("");
      },
      (firestoreError) => setError(`Unable to load page content: ${firestoreError.message}`)
    );
    const unsubscribeAssets = onSnapshot(
      doc(db, "siteAssets", "assets"),
      (snapshot) => setAssets((snapshot.data() as SiteAssets | undefined) ?? {}),
      (firestoreError) => setError(`Unable to load page images: ${firestoreError.message}`)
    );
    return () => {
      unsubscribeContent();
      unsubscribeAssets();
    };
  }, [defaults, slug]);

  const isHome = slug === "home";
  const heroImages = [
    assets.hero1,
    assets.hero2,
    assets.hero3,
    assets.hero4,
    assets.hero5,
    assets.hero6,
    assets.hero7,
    assets.hero8,
    assets.hero9,
    assets.hero10
  ].filter((image): image is string => Boolean(image));

  useEffect(() => {
    if (heroImages.length < 2) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % heroImages.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [heroImages.length]);

  function selectSlide(index: number) {
    setCurrentSlide(index);
  }

  return (
    <main id="main">
      {error && <p className="content-error" role="alert">{error}</p>}
      {isHome ? (
        <section className="hero" aria-label="Parish welcome">
          {heroImages.length > 0 && (
            <div className="hero-slides" aria-hidden="true">
              {heroImages.map((image, index) => (
                <span
                  key={image}
                  className={`hero-slide ${index === currentSlide ? "active" : ""}`}
                  style={{ backgroundImage: `url("${image}")` }}
                />
              ))}
            </div>
          )}
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">{content.eyebrow}</p>
            <h1>{content.title}</h1>
            <p>{content.intro}</p>
          </div>
          {heroImages.length > 1 && (
            <div className="hero-controls" aria-label="Hero image controls">
              <button type="button" aria-label="Previous hero image" onClick={() => selectSlide((currentSlide - 1 + heroImages.length) % heroImages.length)}>‹</button>
              <div className="hero-dots">
                {heroImages.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={index === currentSlide ? "active" : undefined}
                    aria-label={`Show hero image ${index + 1}`}
                    aria-current={index === currentSlide ? "true" : undefined}
                    onClick={() => selectSlide(index)}
                  />
                ))}
              </div>
              <button type="button" aria-label="Next hero image" onClick={() => selectSlide((currentSlide + 1) % heroImages.length)}>›</button>
            </div>
          )}
        </section>
      ) : (
        <section className="page-hero">
          <div>
            <p className="eyebrow">{content.eyebrow}</p>
            <h1>{content.title}</h1>
            <p>{content.intro}</p>
          </div>
        </section>
      )}

      <section className="page-section">
        <div className="content-grid">
          {content.sections.map((section, index) => (
            <article className="content-card" key={`${section.heading}-${index}`}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
              {section.bullets.length > 0 && (
                <ul>
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {assets.parish && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="parish-image" src={assets.parish} alt="Holy Family parish" />
      )}

      <section className="cta">
        <h2>{content.cta.heading}</h2>
        <p>{content.cta.body}</p>
        <Link className="button" href={content.cta.href}>{content.cta.label}</Link>
      </section>
    </main>
  );
}
