import { useScrollExperience } from './hooks/useScrollExperience'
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
import NetworkAtmosphere from './components/NetworkAtmosphere'
import './components/HexField.css'
import './components/NetworkAtmosphere.css'
import './App.css'

export default function App() {
  useScrollExperience()

  return (
    <div className="app">
      <NetworkAtmosphere />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Ribbon />
        <Capabilities />
        <HowItWorks />
        <Experience />
        <div className="outro-merge">
          <Numbers />
          <FinalCTA />
        </div>
      </main>
      <Footer />
    </div>
  )
}
