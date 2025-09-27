import { content } from '../data/content'

export default function Hero() {
  const c = content.brand
  return (
    <section id="hero" className="hero">
      <div className="container">
        <span className="badge">Era delle Fondamenta</span>
        <h1 style={{marginTop: 14}}>{c.heroTitle}</h1>
        <p className="lead" style={{maxWidth: 820}}>{c.heroSubtitle}</p>
        <div style={{display:'flex', gap:12, marginTop: 20, flexWrap:'wrap'}}>
          <a className="btn" href={c.ctas.primary.href}>{c.ctas.primary.label}</a>
          <a className="btn secondary" href={c.ctas.secondary.href}>{c.ctas.secondary.label}</a>
        </div>
        <div className="kpis" role="list" aria-label="Punti di forza">
          <div className="kpi">Marketing + Software + Processi</div>
          <div className="kpi">KPI chiari → Go/No‑Go</div>
          <div className="kpi">Asset productizzati</div>
        </div>
      </div>
    </section>
  )
}
