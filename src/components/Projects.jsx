import { Link } from "react-router-dom";
import { resolveUrl } from "../api";
import { CASE_STUDY_BY_GITHUB } from "../data/caseStudies";

function ProjectCard({ p, featured }) {
  const tools = (p.tools || "").split(",").map((t) => t.trim()).filter(Boolean);
  const metrics = (p.metrics || "")
    .split(",")
    .map((m) => m.split(":"))
    .filter((m) => m.length === 2);
  return (
    <article className={`project-card card${featured ? " project-card--featured" : ""}`}>
      {p.image_url && (
        <div className="project-card__image">
          <img src={resolveUrl(p.image_url)} alt={`${p.title} dashboard screenshot`} loading="lazy" />
        </div>
      )}
      <div className="project-card__head">
        <span className="project-card__icon">{p.icon}</span>
        {p.category && <span className="pill">{p.category}</span>}
      </div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      {metrics.length > 0 && (
        <div className="project-card__metrics">
          {metrics.map(([k, v]) => (
            <div key={k}>
              <strong>{v}</strong>
              <span>{k}</span>
            </div>
          ))}
        </div>
      )}
      <div className="project-card__tools">
        {tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="project-card__actions">
        {CASE_STUDY_BY_GITHUB[p.github_url] && (
          <Link to={`/projects/${CASE_STUDY_BY_GITHUB[p.github_url]}/`} className="project-card__link project-card__link--case">
            Read case study →
          </Link>
        )}
        {p.github_url && (
          <a href={p.github_url} target="_blank" rel="noreferrer" className="project-card__link">
            View on GitHub ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects({ projects }) {
  const featured = projects.slice(0, 2);
  const rest = projects.slice(2);
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <p className="eyebrow">My Work</p>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-sub">Power BI dashboards, data warehousing, SQL and machine learning projects, with real screenshots and code on GitHub.</p>
        {featured.length > 0 && (
          <div className="grid grid--featured">
            {featured.map((p) => (
              <ProjectCard key={p.id} p={p} featured />
            ))}
          </div>
        )}
        {rest.length > 0 && (
          <div className="grid grid--projects">
            {rest.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
