import Section from './Section'
import { content } from '../data/content'

export default function CTA() {
  const c = content.cta
  return (
    <Section id="cta" title={c.title} lead={c.subtitle}>
      <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
        {c.buttons.map((b, i) => (
          <a key={i} className={b.primary ? 'btn' : 'btn secondary'} href={b.href}>{b.label}</a>
        ))}
      </div>
      <form id="gradino-form" className="card" style={{marginTop:20, padding:16}} onSubmit={(e)=>{e.preventDefault(); alert('Grazie! Ti ricontattiamo a breve.')}}>
        <h3>Raccontaci il tuo Gradino</h3>
        <div className="grid cols-2" style={{marginTop:12}}>
          <div>
            <label className="small" htmlFor="name">Nome</label><br/>
            <input id="name" name="name" required placeholder="Nome e Cognome" style={{padding:"12px", borderRadius:10, border:"1px solid var(--border)", width:"100%", background:"var(--bg)", color:"var(--text)"}} />
          </div>
          <div>
            <label className="small" htmlFor="email">Email</label><br/>
            <input id="email" name="email" type="email" required placeholder="tu@azienda.com" style={{padding:"12px", borderRadius:10, border:"1px solid var(--border)", width:"100%", background:"var(--bg)", color:"var(--text)"}} />
          </div>
        </div>
        <div style={{marginTop:12}}>
          <label className="small" htmlFor="challenge">La tua sfida</label><br/>
          <textarea id="challenge" name="challenge" required placeholder="Descrivi il Gradino: obiettivo, KPI, tempistiche." rows={5} style={{padding:"12px", borderRadius:10, border:"1px solid var(--border)", width:"100%", background:"var(--bg)", color:"var(--text)"}}></textarea>
        </div>
        <div style={{marginTop:14}}>
          <button className="btn" type="submit">Invia</button>
        </div>
      </form>
    </Section>
  )
}
