import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Pourquoi } from './components/Pourquoi'
import { Domaines } from './components/Domaines'
import { Evenements } from './components/Evenements'
import { Communaute } from './components/Communaute'
import { Projets } from './components/Projets'
import { Vision } from './components/Vision'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-svh bg-void text-sand">
      <Navbar />
      <main>
        <Hero />
        <Pourquoi />
        <Domaines />
        <Evenements />
        <Communaute />
        <Projets />
        <Vision />
      </main>
      <Footer />
    </div>
  )
}

export default App
