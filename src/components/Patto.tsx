import Section from './Section'
import { content } from '../data/content'

export default function Patto() {
  const p = content.patto
  return (
    <Section id="patto" title={p.title}>
      <ul className="grid cols-2" style={{padding:0, margin:0}}>
        {p.points.map((pt, i) => (
          <li key={i} className="card" style={{padding:16, listStyle:'none'}}>
            <p style={{margin:0}}>{pt}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
