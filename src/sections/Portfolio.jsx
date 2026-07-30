import { useEffect, useState } from "react";
import InkMark from "../components/InkMark";
import "./Portfolio.css";

const rashPowerPoster = "/assets/portfolio/rash-power-poster.webp";
const fayafricaPoster = "/assets/portfolio/fayafrica-poster.webp";
const amCargoPoster = "/assets/portfolio/amcargo-poster.webp";
const lizerStudioPoster = "/assets/portfolio/lizerstudio-poster.webp";

const mashaBusinessCards = "/assets/portfolio/mashastoto-business-cards.webp";
const mashaSignage = "/assets/portfolio/mashastoto-signage.webp";
const mashaLanyard1 = "/assets/portfolio/mashastoto-lanyard-1.webp";
const mashaLanyard2 = "/assets/portfolio/mashastoto-lanyard-2.webp";
const mashaBagAngle = "/assets/portfolio/mashastoto-bag-angle.webp";
const mashaBagFront = "/assets/portfolio/mashastoto-bag-front.webp";

const flyerBachelorsNight = "/assets/portfolio/flyer-bachelors-night.webp";
const flyerTakeoverFriday = "/assets/portfolio/flyer-takeover-friday.webp";
const flyerSundayFunday = "/assets/portfolio/flyer-sunday-funday.webp";
const flyerOldParty = "/assets/portfolio/flyer-old-party.webp";
const flyerAfroSwag = "/assets/portfolio/flyer-afro-swag.webp";

const leoGrade1 = "/assets/portfolio/leo-series-grade-1.webp";
const leoGrade2 = "/assets/portfolio/leo-series-grade-2.webp";
const leoGrade3 = "/assets/portfolio/leo-series-grade-3.webp";
const leoGrade4 = "/assets/portfolio/leo-series-grade-4.webp";
const leoGrade5 = "/assets/portfolio/leo-series-grade-5.webp";
const leoGrade6 = "/assets/portfolio/leo-series-grade-6.webp";

const CATEGORIES = [
  "Poster & Advertisement Designs",
  "Logo Design",
  "Print Design",
  "Photo Editing",
];

// Each project below has real, client-approved images. Add a new object
// here (with a `category` matching one of the CATEGORIES above and an
// `images` array) whenever new work is ready to go live.
const PROJECTS = [
  {
    title: "Masha's Toto — Logo & Brand Applications",
    category: "Logo Design",
    description:
      "A logo built for Masha's Toto and carried consistently across real-world touchpoints — business cards, exterior signage, staff ID lanyards, and branded shopping bags.",
    tools: ["Illustrator", "Photoshop"],
    images: [
      mashaBusinessCards,
      mashaSignage,
      mashaLanyard1,
      mashaLanyard2,
      mashaBagAngle,
      mashaBagFront,
    ],
  },
  {
    title: "Nightlife Event Flyers",
    category: "Print Design",
    description:
      "A run of print-ready event flyers for nightclubs and liquor brands — Ballbeats' Bachelors Night, and a run of themed weekend flyers for Mawenzi Night Club, each built to grab attention fast on a phone screen or a printed poster.",
    tools: ["Photoshop", "Illustrator"],
    images: [
      flyerBachelorsNight,
      flyerTakeoverFriday,
      flyerSundayFunday,
      flyerOldParty,
      flyerAfroSwag,
    ],
  },
  {
    title: "Professional Color Grading Projects",
    category: "Photo Editing",
    description:
      "Scene-by-scene color grading for the LEO Movie Series on YouTube — a story of love, sacrifice, and betrayal — shaping mood and continuity across dialogue-heavy indoor scenes and warmer outdoor moments.",
    tools: ["Premiere Pro", "After Effects"],
    images: [leoGrade1, leoGrade2, leoGrade3, leoGrade4, leoGrade5, leoGrade6],
  },
  {
    title: "Poster & Advertisement Design Highlights",
    category: "Poster & Advertisement Designs",
    description:
      "A collection of recent poster and advertisement work — from a PlayStation promo for RASH POWER and a product ad for FAYAFRICA, to a freight service poster for AM CARGO and a services poster for Lizer Studio.",
    tools: ["Photoshop", "Illustrator"],
    images: [rashPowerPoster, fayafricaPoster, amCargoPoster, lizerStudioPoster],
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Lightbox state: null when closed, otherwise { images, index, title }
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (images, index, title) => {
    setLightbox({ images, index, title });
  };

  const closeLightbox = () => setLightbox(null);

  const showNext = () =>
    setLightbox((prev) =>
      prev
        ? { ...prev, index: (prev.index + 1) % prev.images.length }
        : prev
    );

  const showPrev = () =>
    setLightbox((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.images.length) % prev.images.length,
          }
        : prev
    );

  // Keyboard support: Escape to close, arrow keys to navigate
  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Selected Works</p>
          <h2 className="section-heading">
            A look at recent design and color projects.
          </h2>
        </div>

        <div
          className="portfolio__filters"
          role="tablist"
          aria-label="Filter projects by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "All"}
            className={`portfolio__filter ${
              activeCategory === "All" ? "portfolio__filter--active" : ""
            }`}
            onClick={() => setActiveCategory("All")}
          >
            All
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`portfolio__filter ${
                activeCategory === category ? "portfolio__filter--active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio__grid">
          {filteredProjects.map((project) => {
            const clickableImages = project.images || (project.image ? [project.image] : null);

            return (
              <article className="portfolio__card" key={project.title}>
                <div className="portfolio__thumb">
                  {project.images ? (
                    <div
                      className="portfolio__thumb-mosaic"
                      style={{
                        gridTemplateColumns: `repeat(${
                          project.images.length <= 4 ? 2 : 3
                        }, 1fr)`,
                        gridTemplateRows: `repeat(${Math.ceil(
                          project.images.length /
                            (project.images.length <= 4 ? 2 : 3)
                        )}, 1fr)`,
                      }}
                    >
                      {project.images.map((img, i) => (
                        <button
                          key={i}
                          type="button"
                          className="portfolio__mosaic-btn"
                          onClick={() => openLightbox(clickableImages, i, project.title)}
                          aria-label={`View ${project.title} — image ${i + 1} full size`}
                        >
                          <img
                            src={img}
                            alt={`${project.title} — visual ${i + 1}`}
                            className="portfolio__mosaic-img"
                            loading="lazy"
                          />
                        </button>
                      ))}
                    </div>
                  ) : project.image ? (
                    <button
                      type="button"
                      className="portfolio__thumb-btn"
                      onClick={() => openLightbox(clickableImages, 0, project.title)}
                      aria-label={`View ${project.title} full size`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="portfolio__thumb-img"
                        loading="lazy"
                      />
                    </button>
                  ) : (
                    <InkMark className="portfolio__thumb-mark" tone="brand" />
                  )}
                </div>
                <div className="portfolio__body">
                  <span className="portfolio__category">
                    {project.category}
                  </span>
                  <h3 className="portfolio__title">{project.title}</h3>
                  <p className="portfolio__desc">{project.description}</p>
                  <ul className="portfolio__tools">
                    {project.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}

          {filteredProjects.length === 0 && (
            <p className="portfolio__empty">
              No projects in this category yet — check back soon.
            </p>
          )}
        </div>
      </div>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} — enlarged view`}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={closeLightbox}
            aria-label="Close enlarged view"
          >
            ✕
          </button>

          {lightbox.images.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
            >
              ‹
            </button>
          )}

          <figure
            className="lightbox__content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.images[lightbox.index]}
              alt={`${lightbox.title} — image ${lightbox.index + 1} of ${lightbox.images.length}`}
              className="lightbox__img"
            />
            <figcaption className="lightbox__caption">
              {lightbox.title}
              {lightbox.images.length > 1 &&
                ` — ${lightbox.index + 1} / ${lightbox.images.length}`}
            </figcaption>
          </figure>

          {lightbox.images.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              ›
            </button>
          )}
        </div>
      )}
    </section>
  );
}
