import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import ContactHero from '@/components/contact/ContactHero'
import ContactIntro from '@/components/contact/ContactIntro'
import ContactInfoGrid from '@/components/contact/ContactInfoGrid'
import ContactForm from '@/components/contact/ContactForm'
import MapSection from '@/components/contact/MapSection'
import SocialConnect from '@/components/contact/SocialConnect'
import ContactCTA from '@/components/contact/ContactCTA'

export const metadata = {
  title: 'Contact Us – Nasir Group of Companies',
  description: 'Get in touch with Nasir Group of Companies. We\'re here to answer your questions and build lasting partnerships in the poultry industry.',
  keywords: 'contact nasir group, poultry contact, get in touch, business inquiries, partnership opportunities',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ContactHero />
      <ContactIntro />
      <ContactInfoGrid />
      <ContactForm />
      <MapSection />
      <SocialConnect />
      <ContactCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

