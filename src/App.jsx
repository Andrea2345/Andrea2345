import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import OnTrack from './components/OnTrack.jsx'
import OffTrack from './components/OffTrack.jsx'
import Helmets from './components/Helmets.jsx'
import WorldChampion from './components/WorldChampion.jsx'
import Partners from './components/Partners.jsx'
import Socials from './components/Socials.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-white font-sans">
      <Header />
      <main>
        <Hero />
        <OnTrack />
        <OffTrack />
        <Helmets />
        <WorldChampion />
        <Partners />
        <Socials />
      </main>
      <Footer />
    </div>
  )
}
