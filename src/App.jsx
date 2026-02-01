import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MapPlaceholder from './components/MapPlaceholder'
import FeaturedTours from './components/FeaturedTours'
import Testimonials from './components/Testimonials'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <main>
        <Hero />
        <MapPlaceholder />
        <FeaturedTours />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}

export default App