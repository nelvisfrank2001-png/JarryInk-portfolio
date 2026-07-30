import Button from "../components/Button";
import InkMark from "../components/InkMark";
import "./Hero.css";

const heroPortrait = "/assets/hero/portrait.jpg";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow">Graphic Designer &amp; Colorist</p>
          <h1 className="hero__title">
            Jarry<span className="hero__title-accent">Ink</span>
          </h1>
          <p className="hero__lead">
            A creative designer passionate about visual storytelling,
            branding, graphic design, and color creativity — turning ideas
            into work that looks intentional at every scale.
          </p>
          <div className="hero__actions">
            <Button href="#portfolio" variant="solid">
              View Portfolio
            </Button>
            <Button href="#contact" variant="outline">
              Contact Me
            </Button>
          </div>

          <dl className="hero__stats">
            <div>
              <dt>Based in</dt>
              <dd>Dar es Salaam, Tanzania</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Branding &amp; Color Grading</dd>
            </div>
          </dl>
        </div>

        <div className="hero__visual">
          <div className="hero__portrait-wrap">
            <span className="hero__glow hero__glow--purple" aria-hidden="true" />
            <span className="hero__glow hero__glow--cyan" aria-hidden="true" />

            <div className="hero__portrait-frame">
              <img
                src={heroPortrait}
                alt="Portrait of the JarryInk designer"
                className="hero__portrait-img"
              />
            </div>

            <div className="hero__badge">
              <InkMark className="hero__badge-mark" />
              <div>
                <span className="hero__badge-title">JarryInk</span>
                <span className="hero__badge-sub">Designer &amp; Colorist</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
