import Section from './Section'
import { content } from '../data/content'

export default function Archi() {
  const a = content.archi
  return (
    <Section id="archi" title={a.title}>
      <div className="grid cols-4">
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
