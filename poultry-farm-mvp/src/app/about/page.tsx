import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import AboutHero from '@/components/about/AboutHero'
import CompanyStory from '@/components/about/CompanyStory'
import Chairman from '@/components/about/Chairman'
import DirectorOperations from '@/components/about/DirectorOperations'
import MissionVision from '@/components/about/MissionVision'
import CoreValues from '@/components/about/CoreValues'
import QualityAssurance from '@/components/about/QualityAssurance'
import FacilitiesShowcase from '@/components/about/FacilitiesShowcase'
import LeadershipTeam from '@/components/about/LeadershipTeam'
import AboutCTA from '@/components/about/AboutCTA'

export const metadata = {
  title: 'About – Nasir poultry Group of Company Poultry Farm',
  description: 'Learn about Nasir poultry Group of Company - Poultry Division. Discover our mission, values, quality assurance, and modern facilities.',
}

export default function About() {
  return (
    <main className="min-h-screen">
      <Header />
      <AboutHero />
      <Chairman />
      <CompanyStory />
      <DirectorOperations />
      <LeadershipTeam />
      <MissionVision />
      <CoreValues />
      <QualityAssurance />
      <FacilitiesShowcase />
      <AboutCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
