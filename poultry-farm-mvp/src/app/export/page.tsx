import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import ExportHero from '@/components/export/ExportHero'
import GlobalPresence from '@/components/export/GlobalPresence'
import ExportProcess from '@/components/export/ExportProcess'
import ComplianceStandards from '@/components/export/ComplianceStandards'
import ExportGallery from '@/components/export/ExportGallery'

export const metadata = {
  title: 'Export & Import – Nasir Group of Companies',
  description: 'Discover our global poultry export and import operations. Trusted by partners worldwide for reliable logistics, quality assurance, and international compliance.',
}

export default function Export() {
  return (
    <main className="min-h-screen">
      <Header />
      <ExportHero />
      <GlobalPresence />
      <ExportProcess />
      <ComplianceStandards />
      <ExportGallery />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
