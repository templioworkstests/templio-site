import Header from './components/Header'
import Hero from './components/Hero'
import Gradini from './components/Gradini'
import Archi from './components/Archi'
import Atlanti from './components/Atlanti'
import Ere from './components/Ere'
import Patto from './components/Patto'
import Target from './components/Target'
import Manifesto from './components/Manifesto'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Gradini />
        <Archi />
        <Atlanti />
        <Ere />
        <Patto />
        <Target />
        <Manifesto />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
