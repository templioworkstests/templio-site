import Section from './Section'
import { content } from '../data/content'

export default function Manifesto() {
  const m = content.manifesto
  return (
    <Section id="manifesto" title={m.title}>
      <blockquote className="card" style={{padding:20, fontSize:'1.1rem'}}>
        <p style={{margin:0}}>{m.quote}</p>
      </blockquote>
      <ul className="grid cols-2" style={{marginTop:16, padding:0}}>
        {m.bullets.map((b, i) => (
          <li key={i} className="card" style={{listStyle:'none', padding:16}}>
            <p style={{margin:0}}>{b}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
