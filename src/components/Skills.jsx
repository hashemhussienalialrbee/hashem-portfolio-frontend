export default function Skills({ skills }) {
  if (!skills.length) return null;
  const groups = {};
  skills.forEach((s) => {
    const cat = s.category || "Other";
    groups[cat] = groups[cat] || [];
    groups[cat].push(s);
  });

  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <p className="eyebrow">Technical Expertise</p>
        <h2 className="section-title">Skills</h2>
        <div className="grid grid--skills">
          {Object.entries(groups).map(([cat, items]) => (
            <div key={cat} className="skill-group card">
              <h4>{cat}</h4>
              <div className="skill-chips">
                {items.map((s) => (
                  <span key={s.id} className="skill-chip">{s.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
