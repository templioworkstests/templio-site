import Logo from '../assets/logo.svg?url'

export default function Footer() {
  return (
    <footer role="contentinfo">
      <div className="container" style={{display:'flex', justifyContent:'space-between', gap:20, alignItems:'center', flexWrap:'wrap'}}>
        <div style={{display:'flex', alignItems:'center', gap:10}}>
          <img src={Logo} alt="Templio" width="120" height="24" />
          <span className="small">© {new Date().getFullYear()} Templio — All rights reserved.</span>
        </div>
        <div className="small" style={{display:'flex', gap:14}}>
          <a href="#patto">Il Patto</a>
          <a href="#manifesto">Manifesto</a>
          <a href="mailto:ciao@templio.com">Contatti</a>
        </div>
      </div>
    </footer>
  )
}
