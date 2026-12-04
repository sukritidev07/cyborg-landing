import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Evolution from './components/Evolution.jsx'
import Technology from './components/Technology.jsx'
import Showcase from './components/Showcase.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Evolution />
        <Technology />
        <Showcase />
      </main>
      <Footer />
    </>
  )
}

export default App
