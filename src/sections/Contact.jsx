import Button from "../components/Button";
import InkMark from "../components/InkMark";
import "./Contact.css";

const CONTACT_DETAILS = [
  {
    label: "Studio",
    value: "JarryInk",
  },
  {
    label: "Location",
    value: "Dar es Salaam, Tanzania",
  },
  {
    label: "Email",
    value: "wazirijafary779@gmail.com",
    href: "mailto:wazirijafary779@gmail.com",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact__inner">
        <div className="section-head section-head--center">
          <p className="eyebrow">Contact</p>
          <h2 className="section-heading">
            Let&rsquo;s create something together.
          </h2>
          <p className="contact__lead">
            Have a brand, campaign, or footage that needs a considered visual
            direction? Reach out directly — JarryInk replies personally to
            every message.
          </p>
        </div>

        <div className="contact__card">
          <InkMark className="contact__card-mark" />

          <dl className="contact__details">
            {CONTACT_DETAILS.map((item) => (
              <div className="contact__detail" key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  {item.href ? (
                    <a href={item.href}>{item.value}</a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <Button href="mailto:wazirijafary779@gmail.com" variant="solid">
            Email JarryInk
          </Button>
        </div>
      </div>
    </section>
  );
}
