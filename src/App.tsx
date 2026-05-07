import Hero from './components/Hero'
import MaiasHero from './components/MaiasHero'
import MaiasNavbar from './components/MaiasNavbar'
import DesignLingoScroll from './components/DesignLingoScroll'

function App() {
  return (
    <>
      {/* Screen 1: RIVR Hero (DeFi glassmorphism) */}
      <section className="min-h-screen bg-[#f0f0f0]">
        <Hero />
      </section>

      {/* Screen 2: MAIA Design Hero (parallax with fixed background) */}
      <section className="relative">
        <MaiasNavbar />
        <MaiasHero />
      </section>

      {/* Screen 3: Designlingo Scroll Animation */}
      <section className="relative z-10">
        <DesignLingoScroll />
      </section>
    </>
  )
}

export default App