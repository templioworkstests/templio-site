import { content } from '../data/content'
import Logo from '../assets/logo.svg?url'
import { useTheme } from '../hooks/useTheme'

export default function Header() {
  const { toggle } = useTheme()

  return (
    <header className="header">
      <div className="container nav-inner">
        <a href="#hero" aria-label="Vai alla home" style={{display:'flex', alignItems:'center', gap:12}}>
          <img src={Logo} width="140" height="28" alt="Templio logo" />
        </a>
        <nav className="nav-links" aria-label="Principale">
          {content.nav.map(item => (
            <a key={item.id} href={`#${item.id}`}>{item.label}</a>
          ))}
          <button className="btn small" onClick={toggle} aria-label="Toggle dark mode">Tema</button>
        </nav>
      </div>
    </header>
  )
}
