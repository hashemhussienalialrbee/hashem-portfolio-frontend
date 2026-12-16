import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Nav from "../components/Nav";
import { CASE_STUDIES } from "../data/caseStudies";

const SITE = "https://hashem-portfol.netlify.app";

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export default function CaseStudy() {
  const { slug } = useParams();
  const cs = CASE_STUDIES.find((c) => c.slug === slug);

  useEffect(() => {
    if (!cs) return;
    const url = `${SITE}/projects/${cs.slug}/`;
    document.title = cs.seoTitle;
    setMeta('meta[name="description"]', "content", cs.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", cs.seoTitle);
    setMeta('meta[property="og:description"]', "content", cs.description);
    if (cs.images[0]) setMeta('meta[property="og:image"]', "content", cs.images[0].src);
    window.scrollTo(0, 0);
  }, [cs]);

  if (!cs) {
    return (
      <>
        <Nav base="/" />
        <main className="section">
          <div className="container">
            <h1 className="section-title">Case study not found</h1>
            <a href="/" className="btn btn-primary">Back to portfolio</a>
          </div>
        </main>
      </>
    );
  }

  const others = CASE_STUDIES.filter((c) => c.slug !== cs.slug);

  return (
    <>
      <Nav base="/" />
      <main className="case">
        <header className="case__hero">
          <div className="container case__narrow">
            <nav className="case__crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <a href="/#projects">Projects</a> <span>/</span> <span>{cs.category}</span>
            </nav>
            <p className="eyebrow">Case Study · {cs.category}</p>
            <h1 className="case__title">{cs.title}</h1>
            <p className="case__summary">{cs.summary}</p>
            <div className="case__stats">
              {cs.stats.map(([v, k]) => (
                <div key={k}>
                  <strong>{v}</strong>
                  <span>{k}</span>
                </div>
              ))}
            </div>
            <div className="case__tools">
              {cs.tools.map((t) => (
                <span key={t} className="skill-chip">{t}</span>
              ))}
            </div>
          </div>
        </header>

        {cs.images.length > 0 && (
          <div className="container case__images">
            {cs.images.map((img) => (
              <figure key={img.src}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        )}

        <article className="container case__narrow case__body">
          {cs.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {(sec.paragraphs || []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {sec.code && (
                <pre className="case__code"><code>{sec.code}</code></pre>
              )}
              {sec.table && (
                <div className="case__table-wrap">
                  <table className="case__table">
                    <thead>
                      <tr>{sec.table.head.map((h) => <th key={h}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((r) => (
                        <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                  {sec.table.note && <p className="case__note">{sec.table.note}</p>}
                </div>
              )}
              {sec.bullets && (
                <ul>
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
              {(sec.after || []).map((p, i) => (
                <p key={`a${i}`}>{p}</p>
              ))}
            </section>
          ))}

          <div className="case__links">
            <a href={cs.github} target="_blank" rel="noreferrer" className="btn btn-outline">View code on GitHub ↗</a>
          </div>

          <aside className="case__cta card">
            <h2>{cs.ctaTitle || "Need a dashboard like this?"}</h2>
            <p>I build Power BI dashboards, data models and automated reporting workflows for teams that want clearer numbers and less manual work.</p>
            <a href="/#contact" className="btn btn-primary">Let's talk about your data</a>
          </aside>

          <section className="case__more">
            <h2>More case studies</h2>
            <div className="case__more-grid">
              {others.map((o) => (
                <Link key={o.slug} to={`/projects/${o.slug}/`} className="card case__more-card">
                  <span className="pill">{o.category}</span>
                  <strong>{o.title}</strong>
                  <span>Read case study →</span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
      <footer className="footer case__footer">
        <div className="container">© {new Date().getFullYear()} — Hashem Al-Rabiee · Amman, Jordan</div>
      </footer>
    </>
  );
}
