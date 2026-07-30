import "./Skills.css";

const CATEGORIES = [
  {
    index: "01",
    title: "Graphic Design",
    items: [
      "Logo Design",
      "Brand Identity Design",
      "Poster Design",
      "Social Media Design",
      "Typography",
    ],
  },
  {
    index: "02",
    title: "Color & Visual Design",
    items: [
      "Color Grading",
      "Color Theory",
      "Photo Enhancement",
      "Visual Composition",
    ],
  },
  {
    index: "03",
    title: "Creative Tools",
    items: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "Canva",
    ],
  },
  {
    index: "04",
    title: "Digital Design",
    items: ["UI Design", "Creative Content Design", "Visual Storytelling"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">What I do</p>
          <h2 className="section-heading">
            A skill set spanning design, color, and craft.
          </h2>
        </div>

        <div className="skills__grid">
          {CATEGORIES.map((cat) => (
            <div className="skills__card" key={cat.title}>
              <span className="skills__index">{cat.index}</span>
              <h3 className="skills__title">{cat.title}</h3>
              <ul className="skills__list">
                {cat.items.map((item) => (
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
