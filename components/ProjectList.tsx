
import ProjectCard from "./ProjectCard";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

interface ProjectListProps {
  projects: Project[];
}

export default function ProjectList({ projects }: ProjectListProps) {
  if (!projects.length) {
    return <p>No projects available.</p>;
  }

  return (
    <section
      aria-label="My projects"
      className="projects-marquee group"
    >
      <div className="projects-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="projects-group"
            aria-hidden={copy === 1}
            inert={copy === 1}
          >
            {projects.map((project) => (
              <div
                key={`${copy}-${project.title}`}
                className="project-item"
              >
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
