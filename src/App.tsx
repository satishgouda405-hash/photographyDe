import { useLenis } from './hooks/useLenis'
import CustomCursor from './components/CustomCursor'
import Navigation from './components/Navigation'
import Hero from './sections/Hero'
import Portfolio from './sections/Portfolio'
import Services from './sections/Services'
import FeaturedStories from './sections/FeaturedStories'
import Albums from './sections/Albums'
import About from './sections/About'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  useLenis()

  return (
    <>
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <FeaturedStories />
        <Albums />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
