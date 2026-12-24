import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((project) => (
          <article className="card" key={project.name}>
         <img src={process.env.PUBLIC_URL + project.image} alt={project.name} />
            <div className="card-body">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <small>{project.tech}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}