import Section from './Section'
import { content } from '../data/content'

export default function Target() {
  const t = content.target
  return (
    <Section id="target" title={t.title}>
      <div className="grid cols-3">
        <article className="card" style={{padding:16}}>
          <h3>Principale</h3>
          <p>{t.main}</p>
        </article>
        <article className="card" style={{padding:16}}>
          <h3>Secondario strategico</h3>
          <p>{t.secondary}</p>
        </article>
        <article className="card" style={{padding:16}}>
          <h3>In comune</h3>
          <p>{t.common}</p>
        </article>
      </div>
    </Section>
  )
}
