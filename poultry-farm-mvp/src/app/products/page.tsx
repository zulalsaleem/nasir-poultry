import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import ProductsHero from '@/components/products/ProductsHero'
import ProductsGrid from '@/components/products/ProductsGrid'
import ServicesSection from '@/components/products/ServicesSection'
import QualityHighlight from '@/components/products/QualityHighlight'
import ProductGallery from '@/components/products/ProductGallery'
import ProductsTestimonials from '@/components/products/ProductsTestimonials'
import ProductsCTA from '@/components/products/ProductsCTA'

export const metadata = {
  title: 'Products – Nasir Group of Companies',
  description: 'Discover our premium poultry products and professional services. Quality broiler chickens, layer hens, organic eggs, and comprehensive farm solutions.',
}

export default function Products() {
  return (
    <main className="min-h-screen">
      <Header />
      <ProductsHero />
      <ProductsGrid />
      <ServicesSection />
      <QualityHighlight />
      <ProductGallery />
      <ProductsTestimonials />
      <ProductsCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
