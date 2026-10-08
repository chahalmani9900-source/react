import React, { useState, useEffect, useRef } from "react";
import "./PhotoSlider.css";

export const gymPhotos = [
  { src: "/gym/deadlift.png", alt: "Athlete mid deadlift with a loaded barbell", label: "Pull heavy" },
  { src: "/gym/rack.png", alt: "Squat rack loaded with iron plates in a dark gym", label: "Rack work" },
  { src: "/gym/dumbbells.png", alt: "Lifter pressing dumbbells overhead", label: "Press up" },
  { src: "/gym/cardio.png", alt: "Row of treadmills in a dim training studio", label: "Condition" },
  { src: "/gym/kettlebell.png", alt: "Cast iron kettlebells on a concrete gym floor", label: "Swing" },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    function handleChange(event) {
      setReduced(event.matches);
    }
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return reduced;
}

function PhotoSlider({ photos = gymPhotos, interval = 5200 }) {
  const [index, setIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const timerRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || photos.length < 2) return;

    timerRef.current = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % photos.length);
    }, interval);

    return () => window.clearInterval(timerRef.current);
  }, [reducedMotion, photos.length, interval, index]);

  return (
    <div className="photo-slider" aria-hidden="true">
      {photos.map((photo, i) => (
        <img
          key={photo.src}
          src={photo.src || "/placeholder.svg"}
          alt=""
          className={`photo-slide ${i === index ? "is-active" : ""}`}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}

      <div className="photo-slider-scrim"></div>

      <div className="photo-slider-dots" aria-hidden="true">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            className={`photo-slider-dot ${i === index ? "is-active" : ""}`}
            onClick={() => setIndex(i)}
            tabIndex={-1}
          >
            <span className="sr-only">{`Show frame ${i + 1}`}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function PhotoStrip({ photos = gymPhotos }) {
  return (
    <div className="photo-strip">
      <div className="photo-strip-track">
        {[0, 1].map((pass) => (
          <div className="photo-strip-group" key={pass}>
            {photos.map((photo) => (
              <figure className="photo-strip-item" key={`${pass}-${photo.src}`}>
                <img
                  src={photo.src || "/placeholder.svg"}
                  alt={pass === 0 ? photo.alt : ""}
                  aria-hidden={pass === 1}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="photo-strip-caption">{photo.label}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PhotoSlider;
