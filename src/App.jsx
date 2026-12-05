import { useReveal } from './hooks/useReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Numbers from './components/Numbers'
import Ribbon from './components/Ribbon'
import Capabilities from './components/Capabilities'
import HowItWorks from './components/HowItWorks'
import Experience from './components/Experience'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import './components/HexField.css'
import './App.css'

export default function App() {
  useReveal()

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Ribbon />
        <Capabilities />
        <HowItWorks />
        <Experience />
        <Numbers />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
