import { experience, education, certificates } from "../data";
import Skills from "./Skills";

function Timeline({ heading, items }) {
  return (
    <div>
      <h2>{heading}</h2>
      <ul className="timeline">
        {items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="about">
      <div className="journey">
        <Timeline heading="Experience" items={experience} />
        <Timeline heading="Education" items={education} />
      </div>

      <Skills />
<h2>Certificates</h2>
<ul className="timeline">
  {certificates.map((cert) => (
    <li key={cert.title}>
      <div className="cert">
        <a href={cert.image} target="_blank" rel="noreferrer">
        <a href={process.env.PUBLIC_URL + cert.image} target="_blank" rel="noreferrer">
  <img src={process.env.PUBLIC_URL + cert.image} alt={cert.title} />
</a>
        </a>
        <div>
          <h3>{cert.title}</h3>
          <p>{cert.issuer}</p>
        </div>
      </div>
    </li>
   ))}
</ul>
    </section>
  );
}