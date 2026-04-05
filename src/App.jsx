import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VisualStory from './components/VisualStory'
import Services from './components/Services'
import BeforeAfter from './components/BeforeAfter'
import Trust from './components/Trust'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F14] text-white overflow-x-hidden">
      <Navbar />
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Visual Story — asymmetric editorial */}
        <VisualStory />

        {/* Divider gradient */}
        <div className="h-px max-w-7xl mx-auto bg-gradient-to-r from-transparent via-white/8 to-transparent" />

        {/* 3. Services — image cards */}
        <Services />

        {/* Divider */}
        <div className="h-px max-w-7xl mx-auto bg-gradient-to-r from-transparent via-white/8 to-transparent" />

        {/* 4. Before / After slider */}
        <BeforeAfter />

        {/* 5. Trust / Authority */}
        <Trust />

        {/* Divider */}
        <div className="h-px max-w-7xl mx-auto bg-gradient-to-r from-transparent via-white/8 to-transparent" />

        {/* 6. Process */}
        <section id="process">
          <Process />
        </section>

        {/* Divider */}
        <div className="h-px max-w-7xl mx-auto bg-gradient-to-r from-transparent via-white/8 to-transparent" />

        {/* 7. Testimonials */}
        <section id="testimonials">
          <Testimonials />
        </section>

        {/* 8. Contact */}
        <Contact />
      </main>

      <Footer />

      {/* Mobile bottom padding so sticky bar doesn't cover content */}
      <div className="h-20 md:hidden" />
    </div>
  )
}
