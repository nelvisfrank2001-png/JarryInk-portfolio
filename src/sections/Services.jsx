import "./Services.css";

const SERVICE_GROUPS = [
  {
    title: "Graphic Design",
    items: [
      "Logo creation",
      "Brand identity development",
      "Marketing materials design",
      "Social media graphics",
    ],
  },
  {
    title: "Color Services",
    items: [
      "Photo color correction",
      "Video color grading",
      "Visual enhancement",
    ],
  },
  {
    title: "Creative Services",
    items: ["Content design", "Digital artwork", "Creative consultation"],
  },
];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Services</p>
          <h2 className="section-heading">
            How JarryInk can support your next project.
          </h2>
        </div>

        <div className="services__grid">
          {SERVICE_GROUPS.map((group, i) => (
            <div className="services__group" key={group.title}>
              <div className="services__group-head">
                <span className="services__number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{group.title}</h3>
              </div>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
