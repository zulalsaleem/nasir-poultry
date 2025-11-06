import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import QuoteHero from '@/components/quote/QuoteHero'
import IntroSection from '@/components/quote/IntroSection'
import InquiryForm from '@/components/quote/InquiryForm'
import WhyChooseUs from '@/components/quote/WhyChooseUs'
import ClientSupport from '@/components/quote/ClientSupport'
import QuoteCTA from '@/components/quote/QuoteCTA'

export const metadata = {
  title: 'Get a Quote – Nasir Group of Companies',
  description: 'Request a customized quote for premium poultry products and export services. Fast international delivery with 100% quality assurance.',
  keywords: 'poultry quote, export quote, broiler quote, poultry price, international export',
}

export default function QuotePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <QuoteHero />
      <IntroSection />
      <InquiryForm />
      <WhyChooseUs />
      <ClientSupport />
      <QuoteCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

