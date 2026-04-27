import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skill'
import Contact from './components/Contact'
import StarCanvas from './components/StarCanvas'
import Footer from './components/Footer'

export default function Home() {
  return (
    <>
      <StarCanvas />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}