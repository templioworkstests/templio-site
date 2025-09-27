import Section from './Section'
import { content } from '../data/content'

export default function Gradini() {
  const g = content.gradini
  return (
    <Section id="gradini" title={g.title} lead={g.intro}>
      <ol className="grid cols-2" style={{counterReset: 'step'}}>
        {g.steps.map((s, i) => (
          <li key={i} className="card" style={{padding:16, listStyle:'none'}}>
            <div style={{display:'flex', alignItems:'center', gap:12}}>
              <div className="badge" aria-hidden>{String(i+1).padStart(2,'0')}</div>
              <strong style={{fontSize: '1rem'}}>{s.split('→')[0].trim()}</strong>
            </div>
            <p style={{marginTop:8}}>{s}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
