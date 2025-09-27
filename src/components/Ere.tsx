import Section from './Section'
import { content } from '../data/content'

export default function Ere() {
  const e = content.ere
  return (
    <Section id="ere" title={e.title}>
      <div className="grid cols-5" style={{display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0,1fr))', gap: '16px'}}>
        {e.phases.map((p, i) => (
          <article key={i} className="card" style={{padding:16, borderColor: p.now ? 'transparent' : undefined, background: p.now ? 'linear-gradient(135deg, var(--accent), var(--accent-2))' : 'var(--card)', color: p.now ? 'white' : 'inherit'}}>
            <h3 style={{marginBottom:6}}>{p.name} {p.now ? '— Oggi' : ''}</h3>
            <p style={{color: p.now ? 'rgba(255,255,255,.9)' : 'var(--muted)'}}>{p.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
