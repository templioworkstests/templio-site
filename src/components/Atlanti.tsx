import Section from './Section'
import { content } from '../data/content'

export default function Atlanti() {
  const a = content.atlanti
  return (
    <Section id="atlanti" title={a.title}>
      <div className="grid cols-3">
        {a.items.map((it, idx) => (
          <article key={idx} className="card" style={{padding:16}}>
            <h3 style={{marginBottom:6}}>{it.title}</h3>
            <p>{it.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
