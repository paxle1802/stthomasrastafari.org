import Navbar from './components/navbar'
import HeroSection from './components/hero-section'
import AboutSection from './components/about-section'
import ImpactSection from './components/impact-section'
import ContactSection from './components/contact-section'
import Footer from './components/footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ImpactSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
