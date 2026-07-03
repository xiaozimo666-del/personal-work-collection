import { Link } from "react-router-dom";
import { Project, Locale } from "../types";

interface ProjectCardProps {
  project: Project;
  locale: Locale;
}

export function ProjectCard({ project, locale }: ProjectCardProps) {
  const actionText = project.detailAvailable
    ? locale === "zh"
      ? "查看详情"
      : "View details"
    : locale === "zh"
      ? "补充项目"
      : "Supplementary piece";

  return (
    <article className="project-card">
      <div className="project-card-media">
        <img src={project.coverImage} alt={project.title[locale]} loading="lazy" />
      </div>
      <div className="project-card-body">
        <div className="project-card-meta">
          <span>{project.category[locale]}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title[locale]}</h3>
        <p>{project.summary[locale]}</p>
        <div className="project-tags">
          {project.tools.slice(0, 4).map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
        {project.detailAvailable ? (
          <Link className="text-link" to={`/projects/${project.slug}`}>
            {actionText}
          </Link>
        ) : (
          <span className="text-link muted">{actionText}</span>
        )}
      </div>
    </article>
  );
}

