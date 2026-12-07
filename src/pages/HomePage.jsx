import { useEffect } from 'react'
import { useScrollExperience } from '../hooks/useScrollExperience'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Numbers from '../components/Numbers'
import Ribbon from '../components/Ribbon'
import Features from '../components/Features'
import Capabilities from '../components/Capabilities'
import HowItWorks from '../components/HowItWorks'
import Experience from '../components/Experience'
import FinalCTA from '../components/FinalCTA'

export default function HomePage() {
  useScrollExperience()

  useEffect(() => {
    document.title = 'NetworkWise — Every workplace device. One connected command center.'
  }, [])

  return (
    <>
      <Hero />
      <Marquee />
      <Ribbon />
      <Features />
      <Capabilities />
      <HowItWorks />
      <Experience />
      <div className="outro-merge">
        <Numbers />
        <FinalCTA />
      </div>
    </>
  )
}
