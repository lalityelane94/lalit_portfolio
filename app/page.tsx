import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skill'
import Contact from './components/Contact'
import AsciiFire from './components/AsciiFire'
import Footer from './components/Footer'

export default function Home() {
  return (
    <>
      {/* Fixed ASCII fire — renders behind all page content */}
      <AsciiFire
        intensity={90}
        windDirection="right"
        windForce={12}
        decay={14}
        turbulence={35}
        thickness={1}
        embers
        sparks
        backgroundColor="#000000"
        palette="custom"
        shades={['#1a0500','#411205','#7c2105','#b93608','#e85b0c','#ff8b18','#ffc247','#fff1aa']}
        sparkColor="#FF6030"
        charset="dense"
        style={{ position: 'fixed', zIndex: 0 }}
      />

      {/* Dark overlay across the whole page */}
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'linear-gradient(to right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 100%)',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      <Navbar />
      <main style={{ position: 'relative', zIndex: 2 }}>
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