const SERVICES = [
  {
    icon: "📊",
    title: "Power BI Dashboards & Reporting",
    text: "From raw data to an interactive dashboard your team actually opens: clean data models, reliable DAX measures and KPIs tied to real decisions.",
    points: ["Star schema data modeling", "DAX KPIs & time intelligence", "Executive and operational reports"],
  },
  {
    icon: "⚙️",
    title: "Data Workflow Automation",
    text: "Automate the repetitive side of reporting with n8n and Google Apps Script, so data flows from forms and sheets into your reports on its own.",
    points: ["Google Forms & Sheets workflows", "n8n automations and alerts", "Hands-off report refresh"],
  },
  {
    icon: "🗄️",
    title: "SQL & Data Preparation",
    text: "Turn messy spreadsheets and databases into clean, consistent data that is ready for analysis and easy to trust.",
    points: ["SQL queries & data warehouse design", "Power Query cleaning & transformation", "Data quality checks"],
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <p className="eyebrow">What I Can Do For You</p>
        <h2 className="section-title">Services</h2>
        <p className="section-sub">Freelance BI and data work for teams that want clearer numbers and less manual reporting.</p>
        <p className="section-sub section-sub--ar" dir="rtl" lang="ar">خدمات Power BI وتحليل البيانات وأتمتة التقارير في عمّان، الأردن، وعن بُعد.</p>
        <div className="grid grid--services">
          {SERVICES.map((s) => (
            <article key={s.title} className="service-card card">
              <span className="service-card__icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="services__cta">
          <a href="#contact" className="btn btn-primary">Discuss a project</a>
        </div>
      </div>
    </section>
  );
}
