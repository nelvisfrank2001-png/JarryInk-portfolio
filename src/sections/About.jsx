import InkMark from "../components/InkMark";
import "./About.css";

const POINTS = [
  {
    title: "Background",
    text: "Years spent working across graphic design and color grading, building a practice rooted in both visual craft and technical color control.",
  },
  {
    title: "Creative approach",
    text: "Every project starts with the story a brand needs to tell — design decisions follow from that, not the other way around.",
  },
  {
    title: "Experience",
    text: "A track record of shaping unique identities, campaigns, and visuals for brands that wanted to look distinctly like themselves.",
  },
  {
    title: "Outcome",
    text: "Ideas translated into clear, powerful visual solutions — work that reads as considered, not decorative.",
  },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__inner">
        <div className="about__visual">
          <InkMark className="about__mark" />
        </div>

        <div className="about__content">
          <div className="section-head">
            <p className="eyebrow">About</p>
            <h2 className="section-heading">
              Designer and colorist, working at the intersection of
              structure and story.
            </h2>
          </div>

          <p className="about__lead">
            JarryInk is the practice of a graphic designer and colorist
            based in Dar es Salaam, Tanzania — built on a simple belief:
            design should communicate before it decorates. From brand
            identities to color-graded film work, every project is
            approached as a piece of visual storytelling, not just a
            deliverable.
          </p>

          <ul className="about__points">
            {POINTS.map((point) => (
              <li key={point.title}>
                <span className="about__point-title">{point.title}</span>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
